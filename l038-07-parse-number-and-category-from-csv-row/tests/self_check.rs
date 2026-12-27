// Самопроверка для урока 038. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Для признаков возраст, город и идентификатор пользователя укажи тип каждого.";
    let choices: [&str; 3] = [
        "Объясни, почему идентификатор нельзя автоматически считать количественным признаком.",
        "Проверка схемы должна отклонить строку с объяснением, какое поле нарушено.",
        "Проверь непересечение частей и сохранение общего числа объектов.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 1);
}
