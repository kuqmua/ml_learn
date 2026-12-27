// Самопроверка для урока 135. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "В каждом непересекающемся окне 2×2 возьми максимум изображения 4×4.";
    let choices: [&str; 3] = [
        "Получится массив 4×4; исходные четыре значения находятся в центре.",
        "Результат имеет форму 2×2; объясни, какие три значения в каждом окне отброшены.",
        "Покажи, какие отклики фильтра должны измениться, а какие остаться прежними.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 2);
}
