// Самопроверка для урока 046. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Измени один параметр конфигурации между двумя запусками.";
    let choices: [&str; 3] = [
        "Обе ошибки посчитаны одинаковой метрикой; сделай вывод, даёт ли обучение выигрыш.",
        "Журнал сохраняет понятную историю и либо отклоняет, либо явно показывает нарушение порядка.",
        "Сохрани оба значения параметра рядом с результатами, чтобы объяснить разницу запусков.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 3);
}
