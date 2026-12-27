// Самопроверка для урока 064. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Добавь к прогнозам ложноположительный случай и пересчитай correct_pos_prediction_share.";
    let choices: [&str; 3] = [
        "Объясни, почему знаменатель увеличился, а число истинноположительных не изменилось.",
        "Сумма четырёх чисел равна размеру набора; поменяй порог и проследи изменение ячеек.",
        "Объясни, почему полнота снизилась даже при неизменном числе положительных прогнозов.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 1);
}
