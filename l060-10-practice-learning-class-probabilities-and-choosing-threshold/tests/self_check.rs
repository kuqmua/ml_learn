// Самопроверка для урока 060. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Обучи логистическую модель и сравни её с постоянной вероятностью.";
    let choices: [&str; 3] = [
        "Составь таблицу изменившихся решений и объясни, почему вероятности не меняются.",
        "Запиши ошибку до и после обучения и вручную проверь вероятность одного объекта.",
        "Проверь, как знак коэффициента меняет порядок вероятностей.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 2);
}
