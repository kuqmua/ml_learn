// Самопроверка для урока 069. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Построй точки correct_pos_prediction_share-actual_pos_detection_share для четырёх объектов при последовательном снижении порога.";
    let choices: [&str; 3] = [
        "Проверь, что идеальное ранжирование даёт ROC-AUC 1, а обратное — 0.",
        "Укажи, в каких шагах добавление ложноположительного объекта уменьшает correct_pos_prediction_share.",
        "Сравни их с accuracy модели, всегда выдающей отрицательный класс.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 2);
}
