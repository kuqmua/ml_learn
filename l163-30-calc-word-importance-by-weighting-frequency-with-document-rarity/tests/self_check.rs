// Самопроверка для урока 163. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Вычисли вес редкого и частого слова в двух документах через TF-IDF.";
    let choices: [&str; 3] = [
        "Объясни, почему порядок результатов меняется при повторении редкого слова.",
        "Объясни, почему нормировка влияет на сравнение длинного и короткого документа.",
        "Редкое слово получает больший вклад при сопоставимой частоте в документе.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 3);
}
