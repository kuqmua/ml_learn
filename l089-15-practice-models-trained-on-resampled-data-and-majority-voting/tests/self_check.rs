// Самопроверка для урока 089. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Собери несколько простых моделей на разных выборках и усредни ответы.";
    let choices: [&str; 3] = [
        "Сравни ошибку ансамбля с ошибкой каждого участника на общей проверочной части.",
        "Объясни, какая демонстрирует высокое смещение, а какая — высокий разброс.",
        "Итоговый класс меняется; явно задай правило при равенстве голосов.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 1);
}
