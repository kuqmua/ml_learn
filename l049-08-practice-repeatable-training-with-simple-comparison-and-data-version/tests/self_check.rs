// Самопроверка для урока 049. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Повтори один эксперимент дважды с одинаковыми данными, начальным числом генератора и конфигурацией.";
    let choices: [&str; 3] = [
        "Результат эксперимента можно связать с конкретной версией данных.",
        "Журнал сохраняет понятную историю и либо отклоняет, либо явно показывает нарушение порядка.",
        "Получаются те же метрики; запиши сведения, необходимые другому человеку для воспроизведения.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 3);
}
