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
    // Число документов с данным словом не зависит от запроса. Считаем его один раз на слово.
    let inverse_frequencies: Vec<_> = vocabulary
        .iter()
        .map(|word| {
            let count = documents
                .iter()
                .filter(|(_, document)| document.split_whitespace().any(|token| token == *word))
                .count();
            // В отличие от урока 163, прибавляем единицу и после логарифма.
            // Даже слово из всех документов тогда сохранит ненулевой множитель.
            ((documents.len() + 1) as f64 / (count + 1) as f64).ln() + 1.0
        })
        .collect();
    let encode = |text: &str| -> Vec<f64> {
        let words: Vec<_> = text.split_whitespace().collect();
        vocabulary
            .iter()
            .zip(&inverse_frequencies)
            .map(|(word, inverse_frequency)| {
                let term_frequency = words.iter().filter(|&&token| token == *word).count() as f64 / words.len().max(1) as f64;
                term_frequency * inverse_frequency
            })
            .collect()
    };
    let length = |vector: &[f64]| vector.iter().map(|coordinate| coordinate * coordinate).sum::<f64>().sqrt();
    let indexed = documents.map(|(identifier, text)| {
        let vector = encode(text);
        let norm = length(&vector);
        (identifier, vector, norm)
    });
    println!("Порядок слов: {vocabulary:?}");
    for query_text in [
        "модель данные",
        "cargo",
        "пирог",
        "матрица модель",
        "cargo cargo память",
        "модель данные cargo матрица числа строки",
    ] {
        let query_vector = encode(query_text);
        let query_length = length(&query_vector);
        println!("Запрос {query_text:?}: {query_vector:.3?}, длина {query_length:.3}");
        if query_length == 0.0 {
            println!("Косинус не определён: нет известных слов. Пропускаем сравнение с документами.");
        }
        let mut found = Vec::new();
        for &(document_index, ref document_vector, document_length) in &indexed {
            if query_length == 0.0 || document_length == 0.0 {
                continue;
            }
            let cosine_similarity = query_vector.iter().zip(document_vector).map(|(left, right)| left * right).sum::<f64>() / (query_length * document_length);
            if cosine_similarity > 0.0 {
                found.push((document_index, cosine_similarity));
            }
        }
        // Стабильная сортировка сохраняет исходный порядок документов при равных баллах.
        found.sort_by(|left, right| right.1.total_cmp(&left.1));
        println!("До ограничения: {found:.3?}");
        found.truncate(2);
        println!("После ограничения двумя результатами: {found:.3?}");
        // Оценка задаёт порядок. Сам текст берём из исходного документа по его ID.
        if found.is_empty() {
            println!("Нет совпадений. Не возвращаем фрагмент наугад.");
        }
        for &(id, _) in &found {
            let (_, text) = documents.iter().find(|(name, _)| *name == id).expect("ID взят из индекса документов");
            println!("  {id}: «{text}»");
        }
        if query_text == "модель данные" {
            assert_eq!(found[0].0, "ml");
            assert!((found[0].1 - 2.0 / 6.0_f64.sqrt()).abs() < 1e-12);
        }
        if query_text == "матрица модель" {
            assert_eq!(found.iter().map(|entry| entry.0).collect::<Vec<_>>(), ["ml", "math"]);
            assert_eq!(found[0].1, found[1].1);
        }
        if query_text.contains("строки") {
            assert_eq!(found.iter().map(|entry| entry.0).collect::<Vec<_>>(), ["math", "ml"]);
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
