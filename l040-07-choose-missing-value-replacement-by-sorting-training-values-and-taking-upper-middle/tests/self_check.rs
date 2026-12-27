// Самопроверка для урока 040. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Измени значения validation, оставив train прежним, и пересчитай заполнение пропусков.";
    let choices: [&str; 3] = [
        "Проверь непересечение частей и сохранение общего числа объектов.",
        "Новая категория получает заранее предусмотренный код, не меняя коды известных категорий.",
        "Подставляемое значение не должно измениться, потому что оно вычислено только по train.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 3);
}
