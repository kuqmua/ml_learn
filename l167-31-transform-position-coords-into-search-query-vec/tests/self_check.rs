// Самопроверка для урока 167. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Вычисли запросный вектор одной позиции умножением на матрицу весов.";
    let choices: [&str; 3] = [
        "Проверь обе координаты вручную и объясни, что позиция пытается найти.",
        "Умножаем соответствующие числа запроса и ключа и складываем результаты. Чем больше сумма, тем выше оценка соответствия позиции.",
        "Веса внимания остаются прежними, но итоговая смесь значений меняется.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 1);
}
