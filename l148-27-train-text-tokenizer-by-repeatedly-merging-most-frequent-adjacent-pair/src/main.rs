// Урок 148. Строить набор частей текста повторным объединением самых частых соседних пар.
// Получаем правила разбиения, позволяющие представлять частые фрагменты меньшим числом
// идентификаторов.

use l148_27_train_text_tokenizer_by_repeatedly_merging_most_frequent_adjacent_pair::BytePairEncoding;

fn main() {
    let corpus: [&str; 3] = ["мама мыла", "мама дома", "мама мыла"];
    let model: BytePairEncoding = BytePairEncoding::train_tokenizer(&corpus, 16);
    assert!(!model.merges.is_empty());
    println!("Слияний: {}, размер словаря: {}", model.merges.len(), model.pieces.len());
    for (offset, pair) in model.merges.iter().enumerate() {
        let identifier = 256 + offset;
        let piece = &model.pieces[identifier];
        let label = std::str::from_utf8(piece).unwrap_or("фрагмент UTF-8");
        println!("Пара {pair:?} → ID {identifier}, байты {piece:?}, текст {label:?}");
    }
    for (text, expected) in [("abab", vec![256, 256]), ("aaa", vec![256, 97])] {
        let one_merge = BytePairEncoding::train_tokenizer(&[text], 1);
        let encoded = one_merge.encode_text(text);
        println!("{text}: пара {:?} → {encoded:?}", one_merge.merges[0]);
        assert_eq!(encoded, expected);
    }
}

// Чему учит этот урок:
// Учимся строить набор частей текста повторным объединением самых частых соседних пар.
// Получаем правила разбиения, позволяющие представлять частые фрагменты меньшим числом
// идентификаторов.
