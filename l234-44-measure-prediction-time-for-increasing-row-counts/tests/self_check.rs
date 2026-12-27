// Самопроверка для урока 234. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Измерь время обработки 100 и 1000 однотипных запросов.";
    let choices: [&str; 3] = [
        "Программа сообщает о входной ошибке без паники и не выдаёт фиктивный прогноз.",
        "Ответы воспроизводимы, ошибки ввода понятны, формат вывода подходит для автоматической обработки.",
        "Сравни время на запрос и объясни накладные расходы запуска и пакетной обработки.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 3);
}
