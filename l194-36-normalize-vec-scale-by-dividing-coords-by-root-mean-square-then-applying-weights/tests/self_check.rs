// Самопроверка для урока 194. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Умножь вход на константу и сравни результат RMSNorm до и после.";
    let choices: [&str; 3] = [
        "Длина вектора сохраняется; зависимость от относительных позиций объяснена.",
        "При нулевом либо малом pos_stabilizer_preventing_division_by_zero_for_zero_vec направление нормированного вектора сохраняется; проверь влияние gamma.",
        "Покажи, какие запросы разделяют одни ключи и значения.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 2);
}
