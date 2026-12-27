// Самопроверка для урока 120. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Выполни обратный проход для функции с двумя входами и одним выходом.";
    let choices: [&str; 3] = [
        "Предскажи форму результата либо обоснованную ошибку до запуска программы.",
        "Частные производные по обоим входам совпадают с ручным расчётом.",
        "Первый случай согласует размеры по столбцам, второй отклоняется или требует иного правила.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 2);
}
