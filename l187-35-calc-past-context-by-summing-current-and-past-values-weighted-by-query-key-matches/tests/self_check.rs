// Самопроверка для урока 187. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question = "У второй позиции изменили V. Что произойдёт с выходом первой позиции в причинном внимании?";
    let choices = [
        "Изменится, потому что softmax всегда берётся по всему тексту.",
        "Останется прежним, потому что первая позиция видит только себя.",
        "Станет нулевым из-за маски будущего.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 2);
}
