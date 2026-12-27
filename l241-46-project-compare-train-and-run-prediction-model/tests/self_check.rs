// Самопроверка для урока 241. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Проведи обучение, выбор параметра и итоговую оценку на отдельных частях данных.";
    let choices: [&str; 3] = [
        "Сравни модель с constant_model, сохрани конфигурацию и один раз отчитайся по test.",
        "Для каждого искусственно созданного сбоя покажи, какой сигнал мониторинга его обнаруживает.",
        "Два проверяемых вопроса получают обоснованные ответы, неизвестный вопрос — честный отказ.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 1);
}
