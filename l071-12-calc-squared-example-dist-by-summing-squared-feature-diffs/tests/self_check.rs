// Самопроверка для урока 071. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Измени один признак запроса и пересчитай расстояния до трёх соседей.";
    let choices: [&str; 3] = [
        "Покажи, в какой момент ближайший объект меняется.",
        "Сравни ближайшего соседа до и после масштабирования и объясни результат.",
        "Покажи набор, где ответы при разных значениях k различаются.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 1);
}
