// Самопроверка для урока 022. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Запусти оптимизацию функции с двумя локальными минимумами из разных стартовых точек.";
    let choices: [&str; 3] = [
        "Покажи, что остановка определяется изменением функции или градиента, а не только числом шагов.",
        "Сравни первое обновление вручную и объясни разницу в шуме траектории.",
        "Найди старты с разными конечными минимумами и объясни причину.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 3);
}
