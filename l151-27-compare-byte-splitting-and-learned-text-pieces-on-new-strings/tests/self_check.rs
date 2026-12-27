// Самопроверка для урока 151. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Сравни число токенов для учебной и новой строки.";
    let choices: [&str; 3] = [
        "Покажи, почему маркеры должны отличаться от обычного текста пользователя.",
        "Декодирование восстанавливает исходные байты; укажи, как обработан незнакомый фрагмент.",
        "Объясни случай, когда новая строка разбивается на большее число частей.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 3);
}
