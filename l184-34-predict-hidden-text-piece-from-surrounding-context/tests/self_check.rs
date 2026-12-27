// Самопроверка для урока 184. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Скрой один токен и предскажи его из левого и правого контекста.";
    let choices: [&str; 3] = [
        "Выходы настоящих позиций не должны меняться при правильной маске.",
        "Выход более ранней позиции может измениться; сравни с причинным вниманием.",
        "Целевая позиция не содержит исходный ответ на входе, а ошибка считается по правильному токену.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 3);
}
