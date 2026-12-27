// Самопроверка для урока 159. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Вычисли perplexity для средней ошибки 0 и для положительной ошибки.";
    let choices: [&str; 3] = [
        "Меньшая вероятность правильного ответа даёт большую cross-entropy.",
        "При нулевой ошибке ответ 1; при увеличении ошибки perplexity растёт.",
        "Покажи накопленные вероятности и интервал, в который попало каждое число.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 2);
}
