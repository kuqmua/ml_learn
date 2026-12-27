// Самопроверка для урока 206. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Составь ответ по двум фрагментам и укажи источник каждого утверждения.";
    let choices: [&str; 3] = [
        "Покажи, какой фрагмент отбрасывается и может ли измениться ответ.",
        "Каждая ссылка ведёт к фрагменту, который действительно поддерживает утверждение.",
        "Проверка должна обнаружить несоответствие или заставить систему воздержаться.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 2);
}
