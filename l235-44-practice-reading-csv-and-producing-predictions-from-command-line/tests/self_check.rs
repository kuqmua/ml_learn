// Самопроверка для урока 235. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Запусти полный путь от чтения входа до печати прогноза на двух примерах.";
    let choices: [&str; 3] = [
        "Ответы воспроизводимы, ошибки ввода понятны, формат вывода подходит для автоматической обработки.",
        "Сравни время на запрос и объясни накладные расходы запуска и пакетной обработки.",
        "Программа сообщает о входной ошибке без паники и не выдаёт фиктивный прогноз.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 1);
}
