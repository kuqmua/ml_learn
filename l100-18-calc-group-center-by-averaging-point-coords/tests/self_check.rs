// Самопроверка для урока 100. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Вычисли центр точек [0,0], [2,0], [4,0].";
    let choices: [&str; 3] = [
        "Сравни итоговые группы и ошибки; объясни влияние инициализации.",
        "Каждая точка отнесена к ближайшему центру, квадраты расстояний суммированы.",
        "Получается [2,0]; после добавления [10,0] центр меняется предсказуемо.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 3);
}
