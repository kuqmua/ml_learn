// Самопроверка для урока 229. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question: &str = "Подготовь файлы старой и новой версий схемы.";
    let choices: [&str; 3] = [
        "Загрузчик либо корректно переводит старую версию, либо объясняет отсутствие поддержки.",
        "Все три случая отклоняются до использования параметров модели.",
        "До и после загрузки параметры и ответы совпадают; повреждённый файл отклоняется.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 1);
}
