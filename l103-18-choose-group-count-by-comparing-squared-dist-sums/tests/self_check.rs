// Самопроверка для урока 103. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Посчитай инерцию для одного, двух и трёх кластеров.";
    let choices: [&str; 3] = [
        "Каждая точка отнесена к ближайшему центру, квадраты расстояний суммированы.",
        "Сравни назначения и итоговую инерцию; проверь, что пустой кластер обработан явно.",
        "Инерция не растёт с увеличением числа центров; объясни, почему минимум не равен автоматически лучшему k.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 3);
}
