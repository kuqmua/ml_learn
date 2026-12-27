// Самопроверка для урока 149. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Закодируй и декодируй новую строку обученным BPE.";
    let choices: [&str; 3] = [
        "Декодирование восстанавливает исходные байты; укажи, как обработан незнакомый фрагмент.",
        "На каждом шаге укажи самую частую соседнюю пару и результат её слияния.",
        "Покажи, почему маркеры должны отличаться от обычного текста пользователя.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 1);
}
