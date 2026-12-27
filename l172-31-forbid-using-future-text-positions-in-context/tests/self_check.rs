// Самопроверка для урока 172. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Измени будущий токен в последовательности с причинной маской.";
    let choices: [&str; 3] = [
        "Сумма вероятностей равна 1; увеличение второй оценки повышает её вероятность.",
        "Проверь, что каждый вес неотрицателен, суммы весов равны 1 и маска соблюдена.",
        "Вес внимания к будущему равен 0, прежний выход не меняется.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 3);
}
