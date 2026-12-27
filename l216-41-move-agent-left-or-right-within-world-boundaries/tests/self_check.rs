// Самопроверка для урока 216. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Примени два разных действия к одному состоянию.";
    let choices: [&str; 3] = [
        "Следующее состояние определяется только текущим состоянием и действием в этой среде.",
        "Посчитай общую награду двух маршрутов и объясни предпочтительный.",
        "Получаются два допустимых следующих состояния; проверь граничное условие среды.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 3);
}
