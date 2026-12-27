// Самопроверка для урока 174. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Измени представление одной позиции в self-attention.";
    let choices: [&str; 3] = [
        "Результат равен входу; объясни, как остаточная связь помогает передавать сигнал.",
        "Объясни, какие запросы, ключи и значения меняются из-за общего входа.",
        "Среднее нормализованных координат близко к 0; объясни роль малого epsilon.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 2);
}
