// Самопроверка для урока 009. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "В таблице 4×3 с числами от 1 до 12 поменяй строки на столбцы. Повтори перестановку и сравни с исходной таблицей.";
    let choices: [&str; 3] = [
        "Покажи форму 3×3 и причину, по которой неровные строки нельзя использовать как обычную матрицу.",
        "После двух операций получи исходные элементы и форму 4×3.",
        "Сверь результат [21, 41, 22] с программой и проверь случай неверной длины вектора.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 2);
}
