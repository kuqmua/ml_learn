// Самопроверка для урока 130. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Создай историю validation-ошибки, которая сначала падает, затем растёт.";
    let choices: [&str; 3] = [
        "Получаются -1, 0.5 и 1 при покоординатном ограничении; поясни другое правило для нормы вектора.",
        "Зафиксируй, какая мера предотвратила нестабильность, и сравни качество с baseline.",
        "Определи шаг остановки по заданному allowed_non_improving_epochs_before_stopping; test не используется для остановки.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 3);
}
