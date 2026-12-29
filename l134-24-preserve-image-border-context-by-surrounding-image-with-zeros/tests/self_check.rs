// Самопроверка для урока 134. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Добавь к изображению 3×3 нулевую рамку толщиной один элемент.";
    let choices: [&str; 3] = [
        "Получится массив 5×5; исходные девять значений находятся в центре.",
        "Перечисли все положения фильтра и проверь число выходных значений.",
        "Результат имеет форму 3×3; объясни, какие восемь значений в каждом окне отброшены.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 1);
}
