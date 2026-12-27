// Самопроверка для урока 029. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Смоделируй редкое событие при двух размерах выборки.";
    let choices: [&str; 3] = [
        "Сравни наблюдаемую частоту с теоретической и объясни, почему маленькая выборка может сильно отклоняться.",
        "Взвешенная сумма равна 1.6; объясни, почему ожидание не обязано быть возможным исходом.",
        "Пересчитай вероятность болезни после положительного результата и объясни направление изменения.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 1);
}
