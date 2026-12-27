// Самопроверка для урока 228. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Проверь загрузку пустого файла, NaN и файла с лишним полем.";
    let choices: [&str; 3] = [
        "Известная версия читается, неизвестная получает понятное сообщение об ошибке.",
        "Загрузчик либо корректно переводит старую версию, либо объясняет отсутствие поддержки.",
        "Все три случая отклоняются до использования параметров модели.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 3);
}
