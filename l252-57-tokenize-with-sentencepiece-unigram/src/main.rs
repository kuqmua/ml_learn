// Маленький Unigram: каждая запись имеет ID и вероятность.
// Выбираем весь путь с максимальной суммой ln(p), а не длиннейший первый кусок.
fn segment<'vocabulary>(text: &str, vocabulary: &[(&'vocabulary str, f64)], trace: bool) -> Option<(f64, Vec<&'vocabulary str>)> {
    // Храним по одному предшественнику на границу, не копируем весь путь при каждом переходе.
    let mut best = vec![f64::NEG_INFINITY; text.len() + 1];
    let mut previous = vec![None; text.len() + 1];
    best[0] = 0.0;
    for start in 0..text.len() {
        if !text.is_char_boundary(start) {
            continue;
        }
        let score = best[start];
        if score == f64::NEG_INFINITY {
            continue;
        }
        for &(piece, probability) in vocabulary {
            assert!(!piece.is_empty() && probability > 0.0 && probability <= 1.0);
            if !text[start..].starts_with(piece) {
                continue;
            }
            let end = start + piece.len();
            let candidate = score + probability.ln();
            let improves = candidate > best[end];
            if trace {
                let decision = if improves {
                    "сохраняем"
                } else {
                    "оставляем прежний путь"
                };
                println!("  {start} → {end}: {piece:?}, сумма ln(p) = {candidate:.3}, {decision}");
            }
            if improves {
                best[end] = candidate;
                previous[end] = Some((start, piece));
            }
        }
    }
    let mut end = text.len();
    let mut path = Vec::new();
    while end > 0 {
        let (start, piece) = previous[end]?;
        if trace {
            println!("  Назад по байтовым границам: {end} → {start}, фрагмент {piece:?}");
        }
        path.push(piece);
        end = start;
    }
    path.reverse();
    Some((best[text.len()], path))
}

fn main() -> Result<(), Box<dyn std::error::Error>> {
    // Вероятности суммируются в 1. ID — просто индекс в этом массиве.
    let vocabulary = [("▁", 0.10), ("a", 0.35), ("b", 0.35), ("ab", 0.05), ("▁ab", 0.15)];
    println!("Учебный словарь (ID, кусок, p):");
    for (token_index, entry) in vocabulary.iter().enumerate() {
        println!("  {token_index}: {entry:?}");
    }
    let (_, pieces) = segment("▁ab", &vocabulary, true).unwrap();
    println!("Лучший путь: {pieces:?}");
    assert_eq!(pieces, ["▁ab"]);
    assert_eq!(segment("", &vocabulary, false), Some((0.0, vec![])));
    assert_eq!(segment("▁ac", &vocabulary, false), None);
    // ▁ab: 0.15; ▁ + ab: 0.005; ▁ + a + b: 0.01225.
    // Меняем вероятности: даже существующий длинный токен может проиграть.
    let changed = [("▁", 0.10), ("a", 0.44), ("b", 0.44), ("ab", 0.01), ("▁ab", 0.01)];
    println!("Меняем веса словаря. Проследи, какой переход заменит прямой путь 0 → 5.");
    let (score, pieces) = segment("▁ab", &changed, true).unwrap();
    println!("После изменения p: {pieces:?}, произведение вероятностей {:.5}", score.exp());
    assert_eq!(pieces, ["▁", "a", "b"]);
    assert!((score.exp() - 0.01936).abs() < 1e-12);
    let sentencepiece_tokenizer = sentencepiece_rs::SentencePieceProcessor::from_serialized_model(include_bytes!("../data/toy.model"))?;
    for text in ["banana", "Привет мир", "  banana   banana  ", "ＢＡＮＡＮＡ", "🦀", ""] {
        println!("\nSentencePiece: {text:?}");
        println!("  нормализация: {:?}", sentencepiece_tokenizer.normalize(text)?);
        println!("  куски: {:?}", sentencepiece_tokenizer.encode(text)?);
        let token_indices = sentencepiece_tokenizer.encode_to_ids(text)?;
        println!(
            "  Номера токенов: {token_indices:?}, восстановленный текст: {:?}",
            sentencepiece_tokenizer.decode_ids(&token_indices)?
        );
    }
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn global_path_beats_longest_piece_and_handles_unicode() {
        let vocabulary = [("я", 0.45), ("м", 0.45), ("ям", 0.10)];
        assert_eq!(segment("ям", &vocabulary, false).unwrap().1, vec!["я", "м"]);
        assert!(segment("x", &vocabulary, false).is_none());
        assert_eq!(segment("", &vocabulary, false).unwrap().1, Vec::<&str>::new());
    }
    #[test]
    fn matches_official_sentencepiece_021_fixture() {
        let sentencepiece_tokenizer = sentencepiece_rs::SentencePieceProcessor::from_serialized_model(include_bytes!("../data/toy.model")).unwrap();
        for line in include_str!("../data/reference.tsv").lines() {
            let columns: Vec<_> = line.split('\t').collect();
            let expected: Vec<usize> = columns[1]
                .split(',')
                .filter(|field| !field.is_empty())
                .map(|field| field.parse().unwrap())
                .collect();
            let token_indices = sentencepiece_tokenizer.encode_to_ids(columns[0]).unwrap();
            assert_eq!(token_indices, expected, "{:?}", columns[0]);
            assert_eq!(sentencepiece_tokenizer.decode_ids(&token_indices).unwrap(), columns[2]);
        }
    }
}
