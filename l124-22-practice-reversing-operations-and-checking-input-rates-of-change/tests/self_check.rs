// Самопроверка для урока 124. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Построй граф для функции двух переменных и получи обе производные автоматически.";
    let choices: [&str; 3] = [
        "Относительная ошибка мала при разумном шаге; внесённая ошибка в производную обнаруживается.",
        "Первый случай согласует размеры по столбцам, второй отклоняется или требует иного правила.",
        "Результаты совпадают с аналитическим расчётом и численной проверкой.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 3);
}
