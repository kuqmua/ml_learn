// Самопроверка для урока 122. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Сложи матрицу 2×3 с вектором длины 3 и попробуй длину 2.";
    let choices: [&str; 3] = [
        "Первый случай согласует размеры по столбцам, второй отклоняется или требует иного правила.",
        "Предскажи форму результата либо обоснованную ошибку до запуска программы.",
        "Относительная ошибка мала при разумном шаге; внесённая ошибка в производную обнаруживается.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 1);
}
