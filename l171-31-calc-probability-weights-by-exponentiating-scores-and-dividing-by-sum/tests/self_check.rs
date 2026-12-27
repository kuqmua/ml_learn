// Самопроверка для урока 171. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Примени softmax к [0, 0] и [0, 2].";
    let choices: [&str; 3] = [
        "Объясни, почему масштабирование помогает избежать слишком резких вероятностей.",
        "Сумма вероятностей равна 1; увеличение второй оценки повышает её вероятность.",
        "Вес внимания к будущему равен 0, прежний выход не меняется.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 2);
}
