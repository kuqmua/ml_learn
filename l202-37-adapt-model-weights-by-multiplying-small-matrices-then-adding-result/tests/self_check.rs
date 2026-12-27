// Самопроверка для урока 202. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Сравни число параметров полной матрицы 4×4 и низкорангового обновления ранга 1.";
    let choices: [&str; 3] = [
        "Покажи произведение двух малых матриц и проверь форму результата.",
        "Запиши масштаб и максимальную ошибку; нулевой вес остаётся нулевым.",
        "Проверь нормализацию, внимание, остаток и SwiGLU по отдельности.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 1);
}
