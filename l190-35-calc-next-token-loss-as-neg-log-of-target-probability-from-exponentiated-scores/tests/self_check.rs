// Самопроверка для урока 190. Практическое задание находится в SELF_CHECK.md.
// Сначала реши задачу, затем выбери верный критерий и замени None на Some(1), Some(2) или Some(3).
#[path = "../../lesson-structure/quiz.rs"]
mod quiz;

#[test]
#[ignore = "заполни ответ в tests/self_check.rs и запусти тест с --ignored --nocapture"]
fn choose_correct_check_for_lesson() {
    let question = "Целям на двух позициях присвоены вероятности 1 и 0,25. Какова средняя кросс-энтропия в натах?";
    let choices = [
        "−ln(0,625), логарифм средней вероятности.",
        "ln(2), среднее двух отрицательных логарифмов.",
        "ln(4), сумма двух отрицательных логарифмов.",
    ];

    let selected_choice: Option<usize> = None;
    quiz::check_choice(question, choices, selected_choice, 2);
}
