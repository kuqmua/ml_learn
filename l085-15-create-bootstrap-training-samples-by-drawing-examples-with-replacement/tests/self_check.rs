// Самопроверка для урока 085. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Создай две bootstrap-выборки из четырёх объектов с фиксированным seed.";
    let choices: [&str; 3] = [
        "Покажи, когда решение большинства меняется и когда остаётся тем же.",
        "Итоговый класс меняется; явно задай правило при равенстве голосов.",
        "Проверь их длину, повторы и отсутствие хотя бы одного исходного объекта при подходящей выборке.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 3);
}
