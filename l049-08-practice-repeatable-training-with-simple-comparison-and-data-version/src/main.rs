// Урок 049. Повторяем обучение с одним начальным числом генератора и сравниваем результаты.
// Seed задаёт начальный вес; данные и настройки вместе определяют эксперимент.
// На отдельных точках сравниваем обученную модель с постоянным прогнозом.

fn main() {
    const DATA: &str = "1,2\n2,4\n3,6\n";
    let training: Vec<(f64, f64)> = DATA
        .lines()
        .map(|row| {
            let (feature, expected_output) = row.split_once(',').unwrap();
            (feature.parse().unwrap(), expected_output.parse().unwrap())
        })
        .collect();
    let random_seed: u64 = std::env::args()
        .nth(1)
        .map(|seed_text| seed_text.parse().expect("random_seed должен быть целым неотрицательным числом"))
        .unwrap_or(42);
    let train = |random_seed: u64| {
        let random_generator_state = random_seed.wrapping_mul(6364136223846793005).wrapping_add(1);
        let mut input_weight = (random_generator_state >> 11) as f64 / ((1_u64 << 53) as f64);
        let loss = |input_weight: f64| {
            training
                .iter()
                .map(|&(feature, expected_output)| (input_weight * feature - expected_output).powi(2))
                .sum::<f64>()
                / training.len() as f64
        };
        let mut history = vec![loss(input_weight)];
        for _ in 0..50 {
            let derivative = training
                .iter()
                .map(|&(feature, expected_output)| 2.0 * (input_weight * feature - expected_output) * feature)
                .sum::<f64>()
                / training.len() as f64;
            input_weight -= 0.05 * derivative;
            history.push(loss(input_weight));
        }
        (input_weight, history)
    };
    let run1_result = train(random_seed);
    let run2_result = train(random_seed);
    let other = train(random_seed.wrapping_add(1));
    assert_eq!(run1_result, run2_result); // Повторяемость и параметра, и каждого значения ошибки.
    assert_ne!(run1_result.1[0], other.1[0]);
    assert!(run1_result.1.last().unwrap() < &run1_result.1[0]);
    println!(
        "Начальное число генератора={random_seed}: вес={}, ошибка {} -> {}; повторный запуск совпал",
        run1_result.0,
        run1_result.1[0],
        run1_result.1.last().unwrap()
    );
    println!("Другое начальное число генератора меняет начальную ошибку: {}", other.1[0]);
    let average_training_target = training.iter().map(|&(_, expected_output)| expected_output).sum::<f64>() / training.len() as f64;
    let test = [(4.0, 8.0), (5.0, 10.0)];
    let model_error = test
        .iter()
        .map(|&(feature, expected_output)| (run1_result.0 * feature - expected_output).powi(2))
        .sum::<f64>()
        / test.len() as f64;
    let baseline_error = test
        .iter()
        .map(|&(_, expected_output)| (average_training_target - expected_output).powi(2))
        .sum::<f64>()
        / test.len() as f64;
    assert!(model_error < baseline_error);
    println!("Отдельный тест: ошибка модели={model_error}, постоянного ответа={baseline_error}");
    let fingerprint = |data: &str| {
        let mut hasher = std::collections::hash_map::DefaultHasher::new();
        std::hash::Hash::hash(data, &mut hasher);
        std::hash::Hasher::finish(&hasher)
    };
    assert_ne!(fingerprint(DATA), fingerprint("1,3\n2,4\n3,6\n"));
    println!("Отпечаток данных={}, скорость=0.05, шагов=50", fingerprint(DATA));
    // DefaultHasher здесь лишь демонстрация отпечатка, не стабильный формат версии данных.
}

// Чему учит этот урок:
// Повторяем настоящее обучение с одинаковыми данными, настройками и начальным числом генератора.
// Проверяем совпадение истории и веса, а затем сравниваем модель с постоянным прогнозом на тестовых данных.
// Отпечаток помогает заметить изменение содержимого данных в этом запуске.
