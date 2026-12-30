// Урок 208. Искать совпадения запроса в локальных документах и возвращать текст вместе с источником.
// Если совпадений нет, выдаём отказ; это простой поиск по словам, а не проверка всех утверждений
// документа.

fn main() {
    const DOCUMENTS: [(&str, &str); 3] = [
        ("rust.md", "Rust использует владение для управления памятью."),
        ("ml.md", "Модель обучают на примерах и проверяют на отложенных данных."),
        ("math.md", "Градиент указывает направление роста функции."),
    ];
    // Одинаковая обработка вопроса и документа. Считаем буквы, а не байты UTF-8.
    fn terms(text: &str) -> std::collections::BTreeSet<String> {
        text.split(|character: char| !character.is_alphabetic())
            .filter(|word| word.chars().count() > 3)
            .map(str::to_lowercase)
            .collect()
    }
    fn answer_from_matching_document_or_abstain(question: &str) -> String {
        let query_terms = terms(question);
        let best_match = DOCUMENTS
            .iter()
            .map(|&(source_identifier, document)| {
                let overlap = query_terms.intersection(&terms(document)).count();
                (overlap, source_identifier, document)
            })
            .max_by_key(|candidate| candidate.0)
            .unwrap();
        let document_terms = terms(best_match.2);
        let missing: Vec<_> = query_terms.difference(&document_terms).collect();
        println!(
            "Вопрос {question:?}: учитываем {query_terms:?}. Совпало {} из {} разных слов",
            best_match.0,
            query_terms.len()
        );
        if query_terms.is_empty() {
            println!("После фильтрации не осталось слов для поиска.");
        } else if !missing.is_empty() {
            println!("Не найдены в лучшем фрагменте: {missing:?}");
        }
        // Консервативное учебное правило: возвращаем цитату только при полном покрытии слов.
        // Оно не распознаёт перефразирование, отрицание и другие смысловые различия.
        if query_terms.is_empty() || best_match.0 < query_terms.len() {
            "Нет подтверждения в локальных документах.".into()
        } else {
            format!("{} [источник: {}]", best_match.2, best_match.1)
        }
    }

    let supported = answer_from_matching_document_or_abstain("Как проверяют модель на данных?");
    let missing = answer_from_matching_document_or_abstain("Где рецепт пирога?");
    let incomplete = answer_from_matching_document_or_abstain("Как проверяют модель на данных зимой?");
    println!("С совпадением: {supported}");
    println!("Без совпадения: {missing}");
    println!("При частичном совпадении: {incomplete}");
    assert!(supported.contains("ml.md"));
    assert_eq!(missing, "Нет подтверждения в локальных документах.");
    assert_eq!(incomplete, missing);
    assert_eq!(answer_from_matching_document_or_abstain("На чём?"), missing);
    // Контрпример: короткое «не» меняет смысл, но фильтр по длине его удаляет.
    let negated = answer_from_matching_document_or_abstain("Модель не проверяют на данных?");
    assert_eq!(negated, supported);
    println!("Нашлась та же цитата: {negated}");
    println!("Совпадение слов не подтверждает отрицание. Сверь смысл вопроса с текстом цитаты.");
}

// Чему учит этот урок:
// Учимся искать совпадения запроса в локальных документах и возвращать текст вместе с источником.
// Если совпадений нет, выдаём отказ; это простой поиск по словам, а не проверка всех утверждений
// документа.
