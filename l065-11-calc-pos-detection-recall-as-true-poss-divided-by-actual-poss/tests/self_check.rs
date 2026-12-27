// Самопроверка для урока 065. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Добавь к данным ложноотрицательный случай и пересчитай actual_pos_detection_share.";
    let choices: [&str; 3] = [
        "Объясни, почему знаменатель увеличился, а число истинноположительных не изменилось.",
        "Объясни, почему полнота снизилась даже при неизменном числе положительных прогнозов.",
        "Получается примерно 0.667; объясни, почему это не обычное среднее 0.75.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 2);
}
