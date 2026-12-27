// Самопроверка для урока 195. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Поверни запрос и ключ на один угол. Проверь, что сумма произведений соответствующих координат сохранилась.";
    let choices: [&str; 3] = [
        "При нулевом либо малом epsilon направление нормированного вектора сохраняется; проверь влияние gamma.",
        "Покажи, какие запросы разделяют одни ключи и значения.",
        "Длина вектора сохраняется; зависимость от относительных позиций объяснена.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 3);
}
