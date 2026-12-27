// Самопроверка для урока 099. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Сравни два параметра модели через кросс-валидацию, затем один раз проверь победителя на test.";
    let choices: [&str; 3] = [
        "Сравни оценки и укажи, где данные проверки попали в подготовку.",
        "Test не влияет на выбор параметра; средние оценки по фолдам сохранены.",
        "Внешний фолд ни разу не использован для выбора параметра.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 2);
}
