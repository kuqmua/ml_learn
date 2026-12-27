// Самопроверка для урока 079. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Классифицируй короткий текст вручную через априорные вероятности и частоты слов.";
    let choices: [&str; 3] = [
        "После сглаживания вероятность положительна; сумма вероятностей слов остаётся 1.",
        "Покажи, как априорная вероятность влияет на итоговый выбор класса.",
        "Сравни оба класса и проверь, что неизвестное слово не обнуляет весь расчёт.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 3);
}
