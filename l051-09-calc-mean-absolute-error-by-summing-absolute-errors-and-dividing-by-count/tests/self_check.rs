// Самопроверка для урока 051. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Для тех же целей [2, 4] и прогнозов [3, 1] вычисли среднюю абсолютную ошибку.";
    let choices: [&str; 3] = [
        "Квадраты ошибок равны 1 и 9, среднее равно 5.",
        "Абсолютные ошибки равны 1 и 3, среднее равно 2; сравни с предыдущей метрикой.",
        "По трём точкам объясни, какое изменение сдвигает прямую, а какое поворачивает её.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 2);
}
