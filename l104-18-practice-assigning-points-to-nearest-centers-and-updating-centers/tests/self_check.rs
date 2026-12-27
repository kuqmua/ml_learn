// Самопроверка для урока 104. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Кластеризуй небольшой набор двумя начальными конфигурациями центров.";
    let choices: [&str; 3] = [
        "Сравни назначения и итоговую инерцию; проверь, что пустой кластер обработан явно.",
        "Инерция не растёт с увеличением числа центров; объясни, почему минимум не равен автоматически лучшему k.",
        "Каждая точка отнесена к ближайшему центру, квадраты расстояний суммированы.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 1);
}
