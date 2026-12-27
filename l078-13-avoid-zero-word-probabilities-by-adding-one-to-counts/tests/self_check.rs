// Самопроверка для урока 078. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Посчитай вероятность слова, которое не встретилось в классе, до и после сглаживания.";
    let choices: [&str; 3] = [
        "Покажи, как априорная вероятность влияет на итоговый выбор класса.",
        "После сглаживания вероятность положительна; сумма вероятностей слов остаётся 1.",
        "Сравни оба класса и проверь, что неизвестное слово не обнуляет весь расчёт.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 2);
}
