// Самопроверка для урока 132. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Примени фильтр [[1,0],[0,-1]] к участку [[1,2],[3,4]].";
    let choices: [&str; 3] = [
        "Перечисли все положения фильтра и проверь число выходных значений.",
        "Отклик равен -3; покажи четыре произведения до суммирования.",
        "Получится массив 4×4; исходные четыре значения находятся в центре.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 2);
}
