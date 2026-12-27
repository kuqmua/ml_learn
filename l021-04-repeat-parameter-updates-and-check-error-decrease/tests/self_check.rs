// Самопроверка для урока 021. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Измени начальную точку и правило остановки градиентного спуска.";
    let choices: [&str; 3] = [
        "Объясни по истории значений, где движение медленное, где сходится, а где колеблется или расходится.",
        "Покажи, что остановка определяется изменением функции или градиента, а не только числом шагов.",
        "Найди старты с разными конечными минимумами и объясни причину.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 2);
}
