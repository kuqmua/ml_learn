// Самопроверка для урока 204. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Дай системе вопрос, ответ на который есть в коротком контексте, и вопрос без ответа.";
    let choices: [&str; 3] = [
        "Покажи, какой фрагмент отбрасывается и может ли измениться ответ.",
        "Каждая ссылка ведёт к фрагменту, который действительно поддерживает утверждение.",
        "Первый ответ опирается на контекст, второй явно признаёт нехватку сведений.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 3);
}
