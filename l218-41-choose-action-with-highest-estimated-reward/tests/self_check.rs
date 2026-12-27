// Самопроверка для урока 218. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Задай оценки двух действий и поменяй их местами.";
    let choices: [&str; 3] = [
        "Посчитай общую награду двух маршрутов и объясни предпочтительный.",
        "Политика выбирает действие с большей оценкой; при равенстве правило выбора явно задано.",
        "При 0 он использует известный выбор, при 1 действует исследовательски.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 2);
}
