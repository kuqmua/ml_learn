// Самопроверка для урока 240. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Соедини контроль распределения признаков, качества и задержки.";
    let choices: [&str; 3] = [
        "Алерт срабатывает только по заданному правилу; проверь отсутствие постоянных ложных тревог.",
        "Сравни среднее и высокий процентиль; объясни, какая величина показывает худший опыт пользователей.",
        "Для каждого искусственно созданного сбоя покажи, какой сигнал мониторинга его обнаруживает.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 3);
}
