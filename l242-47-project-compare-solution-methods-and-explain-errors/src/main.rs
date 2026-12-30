// Урок 242. Сравнивать постоянный класс и поиск по словам на одном и том же тестовом наборе.
// На отдельных сложных текстах разбираем конкретную ошибку: без знакомых слов выбор при ничьей
// может дать неверную тему.

fn main() {
    const TRAINING_EXAMPLES: [(&str, &str); 6] = [
        ("ошибка компиляции rust", "code"),
        ("cargo не собирает проект", "code"),
        ("заимствование и владение", "code"),
        ("градиент модели", "ml"),
        ("обучение нейросети", "ml"),
        ("признаки и метрики", "ml"),
    ];

    assert!(!TRAINING_EXAMPLES.is_empty(), "для простого прогноза нужны обучающие примеры");
    const TEST_EXAMPLES: [(&str, &str); 2] = [("ошибка cargo", "code"), ("метрики модели", "ml")];
    assert!(!TEST_EXAMPLES.is_empty(), "для оценки нужны тестовые примеры");

    fn collect_unique_words_from_text(sample_text: &str) -> std::collections::BTreeSet<&str> {
        sample_text.split_whitespace().collect()
    }
    fn choose_topic_and_count_matching_training_words(query_text: &str, training_examples: &[(&str, &str)]) -> (&'static str, usize) {
        let query_text_units: std::collections::BTreeSet<&str> = collect_unique_words_from_text(query_text);
        let mut scores: std::collections::BTreeMap<&str, usize> = std::collections::BTreeMap::from([("code", 0usize), ("ml", 0)]);
        for &(sample_text, target) in training_examples {
            *scores.get_mut(target).unwrap() += query_text_units.intersection(&collect_unique_words_from_text(sample_text)).count();
        }
        let code_score: usize = scores["code"];
        let machine_learning_score: usize = scores["ml"];
        (
            if machine_learning_score > code_score { "ml" } else { "code" },
            code_score.max(machine_learning_score),
        )
    }

    let correct: usize = TEST_EXAMPLES
        .iter()
        .filter(|&&(query_text, expected_topic)| choose_topic_and_count_matching_training_words(query_text, &TRAINING_EXAMPLES).0 == expected_topic)
        .count();
    let majority = if TRAINING_EXAMPLES.iter().filter(|example| example.1 == "ml").count() * 2 > TRAINING_EXAMPLES.len() {
        "ml"
    } else {
        "code"
    };
    let baseline_correct = TEST_EXAMPLES.iter().filter(|example| example.1 == majority).count();
    println!(
        "На одном тесте из {} текстов: постоянный класс верно={baseline_correct}, поиск по словам верно={correct}",
        TEST_EXAMPLES.len()
    );
    assert!(correct > baseline_correct);
    // Отдельный сложный набор показывает ограничение буквального совпадения.
    for (text, target) in [("сбой сборки", "code"), ("нейросетевая оптимизация", "ml")] {
        let (prediction, matches) = choose_topic_and_count_matching_training_words(text, &TRAINING_EXAMPLES);
        println!("Текст={text:?}, ожидаем={target}, получено={prediction}, совпадений={matches}");
        if prediction != target {
            println!("Ошибка: знакомого слова нет; при ничьей правило выбрало code.");
        }
    }
    assert_ne!(
        choose_topic_and_count_matching_training_words("нейросетевая оптимизация", &TRAINING_EXAMPLES).0,
        "ml"
    );
    // При ничьей приоритет code задан явно: перестановка обучающих строк не поможет.
    let mut reversed = TRAINING_EXAMPLES;
    reversed.reverse();
    assert_eq!(
        choose_topic_and_count_matching_training_words("нейросетевая оптимизация", &reversed),
        ("code", 0)
    );

    // После разбора ошибки добавляем пример. Сравниваем правила на других запросах.
    let mut extended = TRAINING_EXAMPLES.to_vec();
    extended.push(("нейросетевая оптимизация", "ml"));
    let fresh = [("cargo проект", "code"), ("нейросетевая сеть", "ml"), ("сбой сборщика", "code")];
    for (name, examples, abstain) in [
        ("исходное правило", TRAINING_EXAMPLES.as_slice(), false),
        ("отказ при нуле", TRAINING_EXAMPLES.as_slice(), true),
        ("новый словарь и отказ", extended.as_slice(), true),
    ] {
        let mut answered = 0;
        let mut hits = 0;
        for (text, target) in fresh {
            let (prediction, matches) = choose_topic_and_count_matching_training_words(text, examples);
            if abstain && matches == 0 {
                continue;
            }
            answered += 1;
            hits += usize::from(prediction == target);
        }
        println!("{name}: ответов {answered}/{}, верных среди ответов {hits}/{answered}", fresh.len());
    }
}

// Чему учит этот урок:
// Учимся сравнивать постоянный класс и поиск по словам на одном и том же тестовом наборе.
// На отдельных сложных текстах разбираем конкретную ошибку: без знакомых слов выбор при ничьей
// может дать неверную тему.
