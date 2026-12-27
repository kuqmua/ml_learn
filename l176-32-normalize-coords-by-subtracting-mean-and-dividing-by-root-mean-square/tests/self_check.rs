// Самопроверка для урока 176. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Нормализуй координаты одного токена [1, 3] по его среднему и разбросу.";
    let choices: [&str; 3] = [
        "Среднее нормализованных координат близко к 0; объясни роль малого epsilon.",
        "Результат равен входу; объясни, как остаточная связь помогает передавать сигнал.",
        "Одинаковые веса действуют на обе позиции отдельно; изменение одной позиции не меняет другую.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 1);
}
