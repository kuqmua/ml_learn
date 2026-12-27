// Самопроверка для урока 144. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Зафиксируй основной сигнал и измени только значение ворот активации.";
    let choices: [&str; 3] = [
        "Для каждого варианта перечисли индексы входа, влияющие на последний выход.",
        "Покажи, как ворота ослабляют или пропускают сигнал.",
        "Покажи, какую часть исходного сигнала добавляла связь и где действует skip-путь.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 2);
}
