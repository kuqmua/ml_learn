// Самопроверка для урока 126. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Посчитай два обновления параметра с импульсом при одинаковом знаке производной.";
    let choices: [&str; 3] = [
        "Покажи, почему промежуточные и конечные параметры могут различаться.",
        "Второй шаг учитывает предыдущую скорость; сравни с обновлением без импульса.",
        "Покажи скользящие оценки первого и второго моментов и поправку на начальный сдвиг.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 2);
}
