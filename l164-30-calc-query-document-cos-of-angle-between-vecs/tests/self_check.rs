// Самопроверка для урока 164. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Посчитай косинусное сходство запроса с двумя документами разной длины.";
    let choices: [&str; 3] = [
        "Объясни, почему нормировка влияет на сравнение длинного и короткого документа.",
        "Редкое слово получает больший вклад при сопоставимой частоте в документе.",
        "Проверь порядок, размер ответа и правило при равных оценках.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 1);
}
