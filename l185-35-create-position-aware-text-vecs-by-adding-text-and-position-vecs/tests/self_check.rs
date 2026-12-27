// Самопроверка для урока 185. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Помести одинаковый токен в две разные позиции.";
    let choices: [&str; 3] = [
        "Покажи, как позиционные добавки различают их итоговые представления.",
        "Её выход остаётся прежним; изменение более раннего токена может повлиять.",
        "Покажи разные веса или выходы и объясни пользу нескольких голов.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 1);
}
