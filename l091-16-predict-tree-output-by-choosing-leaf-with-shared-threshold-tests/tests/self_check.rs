// Самопроверка для урока 091. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Проверь дерево, где один и тот же порог применяется ко всем узлам уровня.";
    let choices: [&str; 3] = [
        "Следующая модель должна уменьшать ошибку этих остатков, а не заново учить исходные цели.",
        "При перестановке порядка объясни, почему код строки меняется и почему её собственная цель не видна.",
        "Покажи, сколько листьев образуется при двух уровнях, и сравни с обычным деревом.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 3);
}
