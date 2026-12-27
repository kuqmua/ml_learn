// Самопроверка для урока 036. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Добавь в небольшой CSV пропуск и ошибочное число, затем построй статистический отчёт.";
    let choices: [&str; 3] = [
        "Убедись, что выборки имеют ту же длину, допускают повторы и дают воспроизводимый результат.",
        "Отчёт явно сообщает об ошибках либо обоснованно пропускает строки; среднее и медиана проверены вручную.",
        "Сравни ширину интервалов и объясни роль размера выборки.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 2);
}
