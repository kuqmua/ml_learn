// Самопроверка для урока 222. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Разбей предсказания на группы по вероятности и сравни с частотами исходов.";
    let choices: [&str; 3] = [
        "Покажи числовой признак сдвига и объясни, почему модель требует проверки качества.",
        "Покажи, как общая метрика может скрывать плохой результат для одной группы.",
        "Хорошо калиброванная группа с прогнозом около 0.7 содержит около 70% положительных объектов.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 3);
}
