// Самопроверка для урока 106. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Вычисли ковариацию двух признаков, которые растут вместе, затем поменяй знак одного.";
    let choices: [&str; 3] = [
        "Среднее новых значений близко к нулю, а разности между объектами не меняются.",
        "Главным выбрано направление с большим разбросом проекций.",
        "Знак ковариации меняется; объясни расчёт через произведения отклонений.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 3);
}
