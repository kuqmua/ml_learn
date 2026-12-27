// Самопроверка для урока 192. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question = "Как получить следующий ID при жадной генерации по префиксу из трёх токенов?";
    let choices = [
        "Усреднить логиты трёх позиций и взять максимум.",
        "Выбрать ID по логитам первой позиции.",
        "Взять индекс максимального логита последней позиции.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 3);
}
