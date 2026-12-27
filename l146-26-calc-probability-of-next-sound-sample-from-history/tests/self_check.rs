// Самопроверка для урока 146. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Сгенерируй два последовательных значения авторегрессионной модели.";
    let choices: [&str; 3] = [
        "Каждый следующий выход использует только уже доступные значения; изменение будущего входа не влияет на прошлое.",
        "Покажи, какую часть исходного сигнала добавляла связь и где действует skip-путь.",
        "Покажи, как ворота ослабляют или пропускают сигнал.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 1);
}
