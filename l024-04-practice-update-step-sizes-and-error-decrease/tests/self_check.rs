// Самопроверка для урока 024. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Сохрани истории ошибки для трёх скоростей обучения на одной задаче.";
    let choices: [&str; 3] = [
        "Сравни первое обновление вручную и объясни разницу в шуме траектории.",
        "Для каждой истории укажи минимум, число шагов и признак успешной сходимости.",
        "Найди старты с разными конечными минимумами и объясни причину.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 2);
}
