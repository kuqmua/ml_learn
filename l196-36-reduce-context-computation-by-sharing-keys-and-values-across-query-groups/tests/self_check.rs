// Самопроверка для урока 196. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question = "Есть 4 головы Q, 2 группы K/V, 2 позиции и 2 координаты. Сколько чисел хранит KV-cache одного слоя для одного текста?";
    let choices = [
        "16, учитываем ключи и значения обеих групп.",
        "8, достаточно хранить ключи.",
        "32, каждой голове Q нужны отдельные копии K и V.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 1);
}
