// Самопроверка для урока 075. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Добавь новый объект и проверь прогноз kNN при нескольких k.";
    let choices: [&str; 3] = [
        "Посчитай, сколько расстояний нужно вычислить для одного запроса до и после изменения.",
        "Убедись, что расстояния считаются одинаково, а правило разрешения равенства голосов явно задано.",
        "Покажи набор, где ответы при разных значениях k различаются.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 2);
}
