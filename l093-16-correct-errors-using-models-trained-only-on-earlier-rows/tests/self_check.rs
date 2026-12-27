// Самопроверка для урока 093. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Для трёх строк поочерёдно вычисли предсказания модели, обученной на предыдущих строках.";
    let choices: [&str; 3] = [
        "При перестановке порядка объясни, почему код строки меняется и почему её собственная цель не видна.",
        "Проверь, что ни одна строка не участвует в собственном обучающем прогнозе.",
        "Запиши промежуточные коды, остатки и итоговую ошибку; проверь отсутствие утечки цели.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 2);
}
