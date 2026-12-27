// Самопроверка для урока 118. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Сделай один шаг обучения по всей выборке и по мини-пакету.";
    let choices: [&str; 3] = [
        "Объясни, почему одинаковые нейроны трудно обучить разным признакам.",
        "Проверь ошибку до и после обучения и отдельные прогнозы для всех четырёх точек.",
        "Сравни вычисленные средние производные и объясни, почему ответы могут отличаться.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 3);
}
