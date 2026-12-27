// Самопроверка для урока 232. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Передай CLI несколько строк за один запуск, включая пустую.";
    let choices: [&str; 3] = [
        "Ответы соответствуют входам по порядку; поведение для пустой строки явно задано.",
        "Приведи корректный и некорректный ввод и проверь стабильность формата ответа.",
        "Программа сообщает о входной ошибке без паники и не выдаёт фиктивный прогноз.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 1);
}
