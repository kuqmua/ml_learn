// Самопроверка для урока 138. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Измени одно раннее значение последовательности и вычисли скрытые состояния заново.";
    let choices: [&str; 3] = [
        "Запиши произведение производных по шагам и сравни с численной оценкой.",
        "Покажи, какие последующие состояния изменились и почему.",
        "Покажи, когда прежнее состояние сохраняется и когда новые данные доминируют.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 2);
}
