// Самопроверка для урока 035. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Несколько раз выбери по три числа из [1, 2, 3] с возвращением и посчитай среднее каждой выборки. Повтори опыт с тем же seed.";
    let choices: [&str; 3] = [
        "Убедись, что выборки имеют ту же длину, допускают повторы и дают воспроизводимый результат.",
        "Сравни ширину интервалов и объясни роль размера выборки.",
        "Отчёт явно сообщает об ошибках либо обоснованно пропускает строки; среднее и медиана проверены вручную.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 1);
}
