// Самопроверка для урока 143. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Примени один фильтр с расстояниями между точками 1, 2 и 4.";
    let choices: [&str; 3] = [
        "Для каждого варианта перечисли индексы входа, влияющие на последний выход.",
        "Проверь, что изменение будущего входа не меняет более ранние выходы.",
        "Покажи, как ворота ослабляют или пропускают сигнал.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 1);
}
