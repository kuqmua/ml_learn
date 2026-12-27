// Самопроверка для урока 039. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Сделай разбиение маленького набора на train, validation и test.";
    let choices: [&str; 3] = [
        "Объясни, почему идентификатор нельзя автоматически считать количественным признаком.",
        "Проверь непересечение частей и сохранение общего числа объектов.",
        "Подставляемое значение не должно измениться, потому что оно вычислено только по train.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 2);
}
