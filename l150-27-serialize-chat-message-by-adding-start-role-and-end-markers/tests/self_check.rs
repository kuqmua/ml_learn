// Самопроверка для урока 150. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Добавь к двум сообщениям разные служебные маркеры ролей.";
    let choices: [&str; 3] = [
        "Декодирование восстанавливает исходные байты; укажи, как обработан незнакомый фрагмент.",
        "Покажи, почему маркеры должны отличаться от обычного текста пользователя.",
        "Объясни случай, когда новая строка разбивается на большее число частей.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 2);
}
