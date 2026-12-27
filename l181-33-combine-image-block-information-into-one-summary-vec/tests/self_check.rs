// Самопроверка для урока 181. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Измени один патч и пересчитай представление CLS-позиции.";
    let choices: [&str; 3] = [
        "Первый патч может обратить внимание на последний; объясни отличие от причинной маски.",
        "Получается четыре патча; каждый исходный пиксель встречается ровно в одном.",
        "Представление для классификации меняется, хотя специальный начальный вектор прежний.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 3);
}
