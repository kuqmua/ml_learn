// Самопроверка для урока 189. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Проследи один вектор через нормализацию, внимание, остаток и feed-forward.";
    let choices: [&str; 3] = [
        "Запиши промежуточные значения; выключение остатка должно изменить выход.",
        "Покажи разные веса или выходы и объясни пользу нескольких голов.",
        "Цель каждой позиции — следующий, а не текущий токен; средняя ошибка проверена вручную.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 1);
}
