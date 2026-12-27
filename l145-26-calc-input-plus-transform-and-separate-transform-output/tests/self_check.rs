// Самопроверка для урока 145. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Отключи остаточную связь и сравни выход блока.";
    let choices: [&str; 3] = [
        "Покажи, как ворота ослабляют или пропускают сигнал.",
        "Каждый следующий выход использует только уже доступные значения; изменение будущего входа не влияет на прошлое.",
        "Покажи, какую часть исходного сигнала добавляла связь и где действует transformed_signal_passed_to_output_without_adding_input-путь.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 3);
}
