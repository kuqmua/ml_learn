// Урок 152. Присваивать каждому уникальному слову постоянный числовой идентификатор.
// Повторное слово использует прежний номер, что позволяет перейти от текста к числовой обработке.

fn main() {
    let mut vocabulary = std::collections::BTreeMap::new();
    let words = ["кот", "спит", "кот"];
    let mut word_indices = Vec::new();
    for word in words {
        let next = vocabulary.len() + 1;
        let word_index = *vocabulary.entry(word).or_insert(next);
        word_indices.push(word_index);
    }
    println!("Слова={words:?}; словарь={vocabulary:?}; номера={word_indices:?}");
    assert_eq!(word_indices[0], word_indices[2]);
    assert_ne!(word_indices[0], word_indices[1]);
}

// Чему учит этот урок:
// Учимся присваивать каждому уникальному слову постоянный числовой идентификатор.
// Повторное слово использует прежний номер, что позволяет перейти от текста к числовой обработке.
