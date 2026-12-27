// Самопроверка для урока 153. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Проверь начало, конец и неизвестный токен на одной короткой последовательности.";
    let choices: [&str; 3] = [
        "Коды известных слов стабильны; неизвестное не выдаёт случайный существующий код.",
        "Каждый специальный код имеет отдельное значение и явно выполняет свою роль.",
        "Пересчитай расстояние или сходство и объясни изменение.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 2);
}
