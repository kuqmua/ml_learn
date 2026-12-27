// Самопроверка для урока 018. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Сравни численную производную x³ при x=2 и шагах 1, 0.1, 0.001 и 1e-20.";
    let choices: [&str; 3] = [
        "В минимуме обе компоненты равны 0; рядом направление роста определяется знаками компонент.",
        "Покажи, когда результат близок к аналитическому, и почему очень маленький шаг тоже может мешать.",
        "Проверь обе компоненты в трёх точках и укажи допустимую погрешность.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 2);
}
