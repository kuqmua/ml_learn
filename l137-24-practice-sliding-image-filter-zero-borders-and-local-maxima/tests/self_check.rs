// Самопроверка для урока 137. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Сделай свёртку малого изображения, затем max pooling результата.";
    let choices: [&str; 3] = [
        "Проверь одну ячейку свёртки и одну ячейку pooling вручную; формы обоих выходов согласованы.",
        "Покажи, какие отклики фильтра должны измениться, а какие остаться прежними.",
        "Результат имеет форму 3×3; объясни, какие восемь значений в каждом окне отброшены.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 1);
}
