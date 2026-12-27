// Самопроверка для урока 219. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Сравни поведение агента при вероятности исследования 0 и 1.";
    let choices: [&str; 3] = [
        "Политика выбирает действие с большей оценкой; при равенстве правило выбора явно задано.",
        "Покажи таблицу до и после обучения и проверь выбор действия из начального состояния.",
        "При 0 он использует известный выбор, при 1 действует исследовательски.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 3);
}
