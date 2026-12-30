use std::collections::BTreeMap;

// ID 0..255 — все возможные одиночные байты. Дальше добавляем куски.
fn vocabulary() -> BTreeMap<Vec<u8>, u32> {
    (0..=255u8).map(|byte| (vec![byte], u32::from(byte))).collect()
}

// Один учебный фрагмент: без разделения регулярными выражениями и специальных токенов.
// Выбираем минимальный ранг объединения, длина фрагмента не определяет порядок.
fn encode(text: &str, token_ranks: &BTreeMap<Vec<u8>, u32>, trace: bool) -> Vec<u32> {
    let mut parts: Vec<Vec<u8>> = text.bytes().map(|byte| vec![byte]).collect();
    loop {
        let best = parts
            .windows(2)
            .enumerate()
            .filter_map(|(position, pair)| {
                let joined = [pair[0].as_slice(), pair[1].as_slice()].concat();
                token_ranks.get(&joined).map(|&merge_rank| (merge_rank, position, joined))
            })
            .min_by_key(|(merge_rank, position, _)| (*merge_rank, *position));
        let Some((merge_rank, position, joined)) = best else { break };
        if trace {
            println!(
                "  ранг {merge_rank}, позиция {position}: {:?} + {:?} → {:?}",
                String::from_utf8_lossy(&parts[position]),
                String::from_utf8_lossy(&parts[position + 1]),
                String::from_utf8_lossy(&joined)
            );
        }
        parts.splice(position..position + 2, [joined]);
        if trace {
            let current: Vec<_> = parts.iter().map(|bytes| String::from_utf8_lossy(bytes)).collect();
            println!("  После слияния: {current:?}");
        }
    }
    parts.iter().map(|part| token_ranks[part]).collect()
}

// Обучение: считаем пары в корпусе; самый частый новый кусок получает следующий ID.
// При равенстве частот BTreeMap даёт воспроизводимый лексикографический выбор.
fn train(corpus: &[&str], merges: usize) -> BTreeMap<Vec<u8>, u32> {
    let mut token_ranks = vocabulary();
    let mut words: Vec<Vec<Vec<u8>>> = corpus.iter().map(|word| word.bytes().map(|byte| vec![byte]).collect()).collect();
    for _ in 0..merges {
        let mut counts = BTreeMap::new();
        for word in &words {
            for pair in word.windows(2) {
                *counts.entry([pair[0].as_slice(), pair[1].as_slice()].concat()).or_insert(0usize) += 1;
            }
        }
        let Some((piece, count)) = counts
            .into_iter()
            .filter(|(pair, _)| !token_ranks.contains_key(pair))
            .max_by(|left, right| left.1.cmp(&right.1).then_with(|| right.0.cmp(&left.0)))
        else {
            break;
        };
        let token_index = token_ranks.len() as u32;
        println!("Обучение: {:?}, частота {count}, ID {token_index}", String::from_utf8_lossy(&piece));
        token_ranks.insert(piece.clone(), token_index);
        for word in &mut words {
            let mut position = 0;
            while position + 1 < word.len() {
                if [word[position].as_slice(), word[position + 1].as_slice()].concat() == piece {
                    word.splice(position..position + 2, [piece.clone()]);
                }
                position += 1;
            }
        }
    }
    token_ranks
}

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let text = "banana";
    let chars: BTreeMap<_, _> = text
        .chars()
        .collect::<std::collections::BTreeSet<_>>()
        .into_iter()
        .enumerate()
        .map(|(token_index, character)| (character, token_index))
        .collect();
    println!("Знакомый словарь символов: {chars:?}");
    println!("Символьные ID: {:?}", text.chars().map(|character| chars[&character]).collect::<Vec<_>>());
    let token_ranks = train(&["banana", "banana", "bandana"], 4);
    println!("Применяем уже обученный словарь к {text:?}:");
    println!("ID: {:?}", encode(text, &token_ranks, true));
    // В abc фрагменты ab и bc претендуют на один байт b. Ранги заданы до кодирования.
    for (left_rank, right_rank, expected) in [(257, 256, [97, 256]), (256, 257, [256, 99])] {
        let mut ranks = vocabulary();
        ranks.insert(b"ab".to_vec(), left_rank);
        ranks.insert(b"bc".to_vec(), right_rank);
        let encoded = encode("abc", &ranks, true);
        println!("Ранги ab={left_rank}, bc={right_rank}: abc → {encoded:?}");
        assert_eq!(encoded, expected);
    }
    let byte_pair_tokenizer = tiktoken_rs::cl100k_base()?;
    for text in ["banana", " banana", "Привет, мир!", "🦀", "hello  world"] {
        let token_indices = byte_pair_tokenizer.encode_ordinary(text);
        println!("\nНастоящий cl100k_base: {text:?} -> {token_indices:?}");
        for &token_index in &token_indices {
            // Один токен может содержать только ЧАСТЬ UTF-8 символа.
            let bytes = byte_pair_tokenizer.decode_bytes(&[token_index])?;
            println!("  {token_index}: байты {bytes:?}, вид {:?}", String::from_utf8_lossy(&bytes));
        }
        assert_eq!(byte_pair_tokenizer.decode(&token_indices)?, text);
    }
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn training_learns_repeated_pieces() {
        let trained_ranks = train(&["banana", "banana", "bandana"], 4);
        assert_eq!(trained_ranks[b"an".as_slice()], 256);
        assert_eq!(encode("banana", &trained_ranks, false), vec![259]);
        assert_eq!(trained_ranks.len(), 260);
    }
    #[test]
    fn rank_beats_longest_match_and_unknown_unicode_roundtrips() {
        let mut trained_ranks = vocabulary();
        trained_ranks.insert(b"bc".to_vec(), 256);
        trained_ranks.insert(b"bcd".to_vec(), 257);
        trained_ranks.insert(b"ab".to_vec(), 258);
        trained_ranks.insert(b"abc".to_vec(), 259);
        // Самый длинный префикс дал бы abc + d, но ранги дают a + bcd.
        assert_eq!(encode("abcd", &trained_ranks, false), vec![97, 257]);
        let trained_ranks = vocabulary();
        let bytes: Vec<_> = encode("я🦀", &trained_ranks, false).into_iter().map(|token_index| token_index as u8).collect();
        assert_eq!(String::from_utf8(bytes).unwrap(), "я🦀");
        assert!(encode("", &trained_ranks, false).is_empty());
    }
}
