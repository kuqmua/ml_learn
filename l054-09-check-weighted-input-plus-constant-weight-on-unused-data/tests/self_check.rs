// Самопроверка для урока 054. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Подбери модель по train и оцени её на отдельно заданных test-точках.";
    let choices: [&str; 3] = [
        "Сравни величину коэффициентов и ошибку на отложенных данных.",
        "Покажи пример, где хорошее качество на train не гарантирует такое же на test.",
        "Запиши коэффициенты и ошибки train/test; проверь один прогноз вручную.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 2);
}
