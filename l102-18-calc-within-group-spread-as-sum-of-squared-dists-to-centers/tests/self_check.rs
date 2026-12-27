// Самопроверка для урока 102. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Для точек 0, 1, 5, 6 и центров 0.5, 5.5 вычисли инерцию вручную.";
    let choices: [&str; 3] = [
        "Сравни итоговые группы и ошибки; объясни влияние инициализации.",
        "Каждая точка отнесена к ближайшему центру, квадраты расстояний суммированы.",
        "Инерция не растёт с увеличением числа центров; объясни, почему минимум не равен автоматически лучшему k.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 2);
}
