// Самопроверка для урока 213. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Вставь сигнал сброса в середину последовательности.";
    let choices: [&str; 3] = [
        "Состояния после импульса равны 1, 0.5, 0.25 и далее убывают вдвое.",
        "Покажи, какие значения каждая модель сохраняет и какое правило помогает выделить событие.",
        "После сброса прежнее состояние не влияет на новые выходы.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 3);
}
