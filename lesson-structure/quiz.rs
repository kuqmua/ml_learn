// Общий интерфейс для tests/self_check.rs. Интерактивный ввод включается явно,
// чтобы запуск всех тестов с --ignored не ждал ввода в фоновом процессе.
pub fn check_choice(question: &str, choices: [&str; 3], saved_answer: Option<usize>, correct: usize) {
    let answer = if std::env::var("ML_LEARN_QUIZ").as_deref() == Ok("1") {
        println!("{question}");
        for (index, choice) in choices.iter().enumerate() {
            println!("{}. {choice}", index + 1);
        }
        if !question.ends_with('?') {
            println!("Какой критерий проверяет именно это задание?");
        }
        loop {
            println!("Введи номер ответа от 1 до 3.");
            let mut input = String::new();
            let bytes = std::io::stdin().read_line(&mut input).expect("не удалось прочитать ответ");
            assert_ne!(bytes, 0, "ввод завершён до правильного ответа");
            let Ok(choice @ 1..=3) = input.trim().parse::<usize>() else {
                println!("Нужна одна цифра: 1, 2 или 3.");
                continue;
            };
            if choice == correct {
                break choice;
            }
            if let Some(topic) = criterion_topic(choices[choice - 1]) {
                println!("Этот критерий относится к уроку {topic}. Сравни, что измеряется в двух задачах.");
            } else if let Some((_, hint)) = include_str!("quiz-feedback.txt")
                .lines()
                .filter_map(|line| line.split_once('|'))
                .find(|(answer, _)| *answer == choices[choice - 1])
            {
                println!("{hint}");
            }
            println!("Попробуй ещё раз.");
        }
    } else {
        saved_answer.expect("впиши Some(1), Some(2) или Some(3) либо выполни cargo lesson НОМЕР --quiz")
    };
    assert!((1..=choices.len()).contains(&answer), "номер варианта должен быть от 1 до 3");
    assert!(answer == correct, "Проверь свой прогноз на примере из main и попробуй ещё раз.");
    println!("Верно. Объясни своими словами, почему два других варианта не подходят.");
}

fn criterion_topic(criterion: &str) -> Option<&str> {
    include_str!("../SELF_CHECK.md").lines().find_map(|line| {
        let row = line.strip_prefix("| [")?;
        let (topic, _) = row.split_once("](l")?;
        (row.split(" | ").nth(2)?.replace('`', "") == criterion).then_some(topic)
    })
}
