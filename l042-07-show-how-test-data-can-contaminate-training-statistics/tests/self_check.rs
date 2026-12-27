// Самопроверка для урока 042. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Посчитай среднее признака сначала по train, затем по train вместе с test.";
    let choices: [&str; 3] = [
        "Новая категория получает заранее предусмотренный код, не меняя коды известных категорий.",
        "Покажи, как второй вариант меняет подготовку данных и почему это утечка.",
        "Все обучаемые параметры получены только из train; повтор с тем же seed даёт те же части.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 2);
}
