// Самопроверка для урока 155. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Найди косинусное сходство двух одинаковых, ортогональных и противоположных представлений.";
    let choices: [&str; 3] = [
        "Результаты равны 1, 0 и -1 для ненулевых векторов.",
        "Пересчитай расстояние или сходство и объясни изменение.",
        "Проверь соответствие кодов строкам таблицы и поведение для неизвестного слова.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 1);
}
