// Самопроверка для урока 226. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Запиши два веса модели в текст и восстанови их обратно.";
    let choices: [&str; 3] = [
        "Числа после чтения совпадают с исходными в выбранной точности; неверная строка отклоняется.",
        "Известная версия читается, неизвестная получает понятное сообщение об ошибке.",
        "Все три случая отклоняются до использования параметров модели.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 1);
}
