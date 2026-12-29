// Самопроверка для урока 011. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Перемножь две матрицы 3×3, затем замени одну из них единичной.";
    let choices: [&str; 3] = [
        "Покажи ручной расчёт одной ячейки; единичная матрица не меняет вторую.",
        "Сверь результат [21, 41, 22] с программой и проверь случай неверной длины вектора.",
        "Подстановка решения должна удовлетворять обоим исходным уравнениям.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 1);
}
