// Самопроверка для урока 225. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Объедини проверки сдвига, калибровки, подгрупп и отказа при недостатке данных.";
    let choices: [&str; 3] = [
        "Для каждого укажи ожидаемое ограничение и подходящую реакцию системы.",
        "Покажи, как общая метрика может скрывать плохой результат для одной группы.",
        "Приведи хотя бы один случай, который общая accuracy пропускает, а дополнительная проверка обнаруживает.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 3);
}
