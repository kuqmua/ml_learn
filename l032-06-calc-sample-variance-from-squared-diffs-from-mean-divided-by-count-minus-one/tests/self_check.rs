// Самопроверка для урока 032. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Вычисли выборочную дисперсию [1, 2, 3] вручную.";
    let choices: [&str; 3] = [
        "Среднее равно 2, сумма квадратов отклонений равна 2, дисперсия равна 1.",
        "Получаются 2 и 2.5; поясни, почему сортировка обязательна.",
        "Объясни используемое правило индексации и проверь граничные доли 0 и 1.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 1);
}
