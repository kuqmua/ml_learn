// Самопроверка для урока 238. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Измерь задержки нескольких запросов с одним медленным выбросом.";
    let choices: [&str; 3] = [
        "Сравни среднее и высокий процентиль; объясни, какая величина показывает худший опыт пользователей.",
        "Сравни её с исходной на одинаковом определении метрики и учти задержку появления меток.",
        "Алерт срабатывает только по заданному правилу; проверь отсутствие постоянных ложных тревог.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 1);
}
