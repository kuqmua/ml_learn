// Самопроверка для урока 209. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Посчитай смесь сигнала и шума при сохранении исходной дисперсии 1 и 0.";
    let choices: [&str; 3] = [
        "Ошибка на отложенных примерах меньше baseline либо ясно объяснено, почему улучшения нет.",
        "При 1 выход равен чистому сигналу, при 0 — выбранному шуму.",
        "Первый результат совпадает с исходным, второй отклоняется; объясни чувствительность восстановления.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 2);
}
