// Самопроверка для урока 073. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Посчитай прогноз для одного и трёх ближайших соседей на небольшом наборе.";
    let choices: [&str; 3] = [
        "Сравни ближайшего соседа до и после масштабирования и объясни результат.",
        "Посчитай, сколько расстояний нужно вычислить для одного запроса до и после изменения.",
        "Покажи набор, где ответы при разных значениях k различаются.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 3);
}
