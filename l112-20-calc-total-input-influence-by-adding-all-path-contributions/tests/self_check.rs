// Самопроверка для урока 112. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Проведи два пути графа от одного входа к выходу.";
    let choices: [&str; 3] = [
        "Покажи производные на каждом ребре графа и проверь их произведение аналитически.",
        "Прямой проход сохраняет нужные значения, обратный проход суммирует вклады в общий узел.",
        "Вклад каждого пути найден отдельно; итоговая производная равна сумме вкладов.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 3);
}
