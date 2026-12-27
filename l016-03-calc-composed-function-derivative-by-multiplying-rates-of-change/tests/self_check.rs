// Самопроверка для урока 016. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Для f(x)=(2x+1)² вычисли производную в двух точках двумя способами.";
    let choices: [&str; 3] = [
        "Полученные изменения соответствуют разным частным производным.",
        "В минимуме обе компоненты равны 0; рядом направление роста определяется знаками компонент.",
        "Раскрытие скобок и правило цепочки дают одинаковые ответы.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 3);
}
