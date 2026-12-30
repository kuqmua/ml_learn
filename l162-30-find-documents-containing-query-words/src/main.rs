// Урок 162. Находить документы с точным словом запроса и сохранять их идентификаторы.
// Проверяем успешный поиск и пустой ответ, когда слово не встретилось ни в одном документе.

fn main() {
    use std::collections::{BTreeMap, BTreeSet};

    let documents = [("guide", "cargo build"), ("notes", "модель")];
    let mut index: BTreeMap<&str, Vec<&str>> = BTreeMap::new();
    for (identifier, text) in documents {
        // Документ нужен в выдаче только один раз, даже если слово повторилось.
        for word in text.split_whitespace().collect::<BTreeSet<_>>() {
            index.entry(word).or_default().push(identifier);
        }
    }
    println!("Слово → список документов: {index:?}");
    for query in ["cargo", "модель", "пирог", "car"] {
        let found = index.get(query).map(Vec::as_slice).unwrap_or_default();
        println!("Запрос={query:?}, найдено={found:?}");
        if query == "cargo" {
            assert_eq!(found, vec!["guide"]);
        }
        if query == "пирог" || query == "car" {
            assert!(found.is_empty());
        }
    }
}

// Чему учит этот урок:
// Учимся находить документы с точным словом запроса и сохранять их идентификаторы.
// Проверяем успешный поиск и пустой ответ, когда слово не встретилось ни в одном документе.
