// Самопроверка для урока 165. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Отсортируй четыре документа по оценке и верни два лучших.";
    let choices: [&str; 3] = [
        "Объясни, почему нормировка влияет на сравнение длинного и короткого документа.",
        "Проверь порядок, размер ответа и правило при равных оценках.",
        "Ответ содержит только сведения найденного текста; при отсутствии совпадения система воздерживается.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 2);
}
