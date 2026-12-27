// Общий интерфейс для tests/self_check.rs. Интерактивный ввод включается явно,
// чтобы запуск всех тестов с --ignored не ждал ввода в фоновом процессе.
pub fn check_choice(question: &str, choices: [&str; 3], saved_answer: Option<usize>, correct: usize) {
    let answer = if std::env::var("ML_LEARN_QUIZ").as_deref() == Ok("1") {
        println!("{question}");
        for (index, choice) in choices.iter().enumerate() {
            println!("{}. {choice}", index + 1);
        }
        println!("Введи номер ответа от 1 до 3");
        let mut input = String::new();
        std::io::stdin().read_line(&mut input).expect("не удалось прочитать ответ");
        input.trim().parse().expect("ожидался номер ответа")
    } else {
        saved_answer.expect("впиши Some(1), Some(2) или Some(3) либо запусти scripts/lesson.py с --quiz")
    };
    assert!((1..=choices.len()).contains(&answer), "номер варианта должен быть от 1 до 3");
    assert!(answer == correct, "Проверь свой прогноз на примере из main и попробуй ещё раз.");
    println!("Верно. Объясни своими словами, почему два других варианта не подходят.");
}
