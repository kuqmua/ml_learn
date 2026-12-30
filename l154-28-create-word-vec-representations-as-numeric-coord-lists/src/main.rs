// Урок 154. Находить вектор слова в таблице по его идентификатору.
// Различаем номер слова и список его числовых признаков; таблица в этом примере задана заранее.

fn main() {
    let table = [[0., 0., 0.], [0.8, 0.2, 0.1], [0.7, 0.3, 0.4]];
    let identifiers = [1, 2, 1];
    let vectors = identifiers.map(|token_index| table[token_index]);
    println!("Идентификаторы={identifiers:?}; найденные векторы={vectors:?}");
    assert_eq!(vectors[0], vectors[2]);
    assert_ne!(vectors[0], vectors[1]);
    let renamed = [2, 1, 2];
    let mut reordered = table;
    reordered.swap(1, 2);
    assert_ne!(renamed.map(|index| table[index]), vectors);
    assert_eq!(renamed.map(|index| reordered[index]), vectors);
    println!("После обмена ID 1 и 2 и соответствующих строк: {:?}", renamed.map(|index| reordered[index]));
    println!("Номер выбирает строку таблицы, но сам не является мерой сходства слов.");
}

// Чему учит этот урок:
// Учимся находить вектор слова в таблице по его идентификатору.
// Различаем номер слова и список его числовых признаков; таблица в этом примере задана заранее.
