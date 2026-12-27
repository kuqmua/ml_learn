// Самопроверка для урока 157. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Для короткого текста посчитай частоты следующих слов после одного выбранного слова.";
    let choices: [&str; 3] = [
        "Меньшая вероятность правильного ответа даёт большую cross-entropy.",
        "При нулевой ошибке ответ 1; при увеличении ошибки perplexity растёт.",
        "Прогнозируемое распределение суммируется в 1; назови наиболее вероятное продолжение.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 3);
}
