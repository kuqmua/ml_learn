// Самопроверка для урока 236. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Сравни гистограммы одного признака до и после изменения входных данных.";
    let choices: [&str; 3] = [
        "Сравни её с исходной на одинаковом определении метрики и учти задержку появления меток.",
        "Укажи, какой интервал изменился сильнее и почему одного среднего недостаточно.",
        "Сравни среднее и высокий процентиль; объясни, какая величина показывает худший опыт пользователей.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 2);
}
