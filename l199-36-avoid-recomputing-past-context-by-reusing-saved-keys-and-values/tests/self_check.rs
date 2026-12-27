// Самопроверка для урока 199. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question = "В кэше две позиции. Что происходит с ними при обработке третьей позиции в той же голове без сдвига окна?";
    let choices = [
        "Добавляем третью пару K/V, сравниваем новый Q со всеми тремя K.",
        "Вычисляем заново три пары K/V, сохраняем только новый Q.",
        "Добавляем третью пару K/V, сравниваем новый Q только с третьим K.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 1);
}
