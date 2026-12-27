// Самопроверка для урока 115. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Посчитай число весов и смещений у сети 2→3→1.";
    let choices: [&str; 3] = [
        "Форма входа, матрицы весов и выхода согласована.",
        "Получаются 0, 0 и 3; объясни поведение производной по обе стороны нуля.",
        "Объясни, какие параметры обновляются обучением и сколько их всего.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 3);
}
