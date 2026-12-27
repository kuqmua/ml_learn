// Самопроверка для урока 193. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Обучи только выходные веса GPT и сохрани остальные фиксированными.";
    let choices: [&str; 3] = [
        "Сравни ошибку до и после, затем отдельно проверь качество на отложенной последовательности.",
        "Ранние скрытые состояния сохраняются из-за причинной маски.",
        "Цель каждой позиции — следующий, а не текущий токен; средняя ошибка проверена вручную.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 1);
}
