// Урок 166. Строить векторы текстов из частоты и редкости слов, сравнивать их направления и
// сортировать результаты поиска.
// Проверяем подходящий документ и запрос без известных слов; нулевые векторы не приводят к делению
// на ноль.

fn main() {
    let documents = [
        ("rust", "rust cargo память"),
        ("ml", "модель данные обучение"),
        ("math", "матрица числа строки"),
    ];
    let vocabulary: std::collections::BTreeSet<_> = documents.iter().flat_map(|(_, text)| text.split_whitespace()).collect();
    let encode = |text: &str| -> Vec<f64> {
        let words: Vec<_> = text.split_whitespace().collect();
        vocabulary
            .iter()
            .map(|word| {
                let term_frequency = words.iter().filter(|&&token| token == *word).count() as f64 / words.len().max(1) as f64;
                let count = documents
                    .iter()
                    .filter(|(_, document)| document.split_whitespace().any(|token| token == *word))
                    .count();
                term_frequency * (((documents.len() + 1) as f64 / (count + 1) as f64).ln() + 1.0)
            })
            .collect()
    };
    for query_text in ["модель данные", "cargo", "пирог"] {
        let query_vector = encode(query_text);
        let query_length = query_vector.iter().map(|coordinate| coordinate * coordinate).sum::<f64>().sqrt();
        let mut found = Vec::new();
        for (document_index, text) in documents {
            let document_vector = encode(text);
            let document_length = document_vector.iter().map(|coordinate| coordinate * coordinate).sum::<f64>().sqrt();
            let cosine_similarity = if query_length == 0.0 || document_length == 0.0 {
                0.0
            } else {
                query_vector.iter().zip(document_vector).map(|(left, right)| left * right).sum::<f64>() / (query_length * document_length)
            };
            if cosine_similarity > 0.0 {
                found.push((document_index, cosine_similarity));
            }
        }
        found.sort_by(|left, right| right.1.total_cmp(&left.1));
        found.truncate(2);
        println!("Запрос={query_text:?}, найденные документы с оценками={found:?}");
        if query_text == "модель данные" {
            assert_eq!(found[0].0, "ml");
        }
        if query_text == "пирог" {
            assert!(found.is_empty());
        }
    }
}

// Чему учит этот урок:
// Учимся строить векторы текстов из частоты и редкости слов, сравнивать их направления и
// сортировать результаты поиска.
// Проверяем подходящий документ и запрос без известных слов; нулевые векторы не приводят к делению
// на ноль.
