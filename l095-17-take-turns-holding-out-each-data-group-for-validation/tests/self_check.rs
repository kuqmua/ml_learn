// Самопроверка для урока 095. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Разбей шесть объектов на три фолда и последовательно назначь каждый проверочным.";
    let choices: [&str; 3] = [
        "Каждый объект попадает в проверку ровно один раз; средняя метрика посчитана по трём запускам.",
        "Сравни число положительных объектов в каждом фолде с обычным случайным разбиением.",
        "Внешний фолд ни разу не использован для выбора параметра.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 1);
}
