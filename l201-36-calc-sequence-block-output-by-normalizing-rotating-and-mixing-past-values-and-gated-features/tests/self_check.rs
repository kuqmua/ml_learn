// Самопроверка для урока 201. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Проследи формы и значения одного входа через учебный блок по мотивам Qwen.";
    let choices: [&str; 3] = [
        "Только выбранные эксперты участвуют в смеси; веса их вкладов корректно нормированы.",
        "Ответы совпадают; перечисли, какие старые ключи и значения повторно не вычисляются.",
        "Проверь нормализацию, внимание, остаток и SwiGLU по отдельности.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 3);
}
