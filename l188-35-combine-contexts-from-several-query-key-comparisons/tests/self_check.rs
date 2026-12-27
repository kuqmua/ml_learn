// Самопроверка для урока 188. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Сравни две головы внимания с разными проекциями одних входов.";
    let choices: [&str; 3] = [
        "Её выход остаётся прежним; изменение более раннего токена может повлиять.",
        "Запиши промежуточные значения; выключение остатка должно изменить выход.",
        "Покажи разные веса или выходы и объясни пользу нескольких голов.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 3);
}
