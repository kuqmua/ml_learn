// Урок 023. Считать производную ошибки по одному примеру и в среднем по всему набору.
// Это объясняет, почему обновления по отдельным примерам могут отличаться от обновления по всей
// выборке.

fn main() {
    let examples = [(1.0_f64, 2.0_f64), (2.0, 4.0)];
    let input_weight = 0.0;
    let slopes = examples.map(|(feature, expected_output)| 2.0 * (input_weight * feature - expected_output) * feature);
    let mean_slope = slopes.iter().sum::<f64>() / slopes.len() as f64;
    let batch_weight = input_weight - 0.1 * mean_slope;
    let single_weight = input_weight - 0.1 * slopes[0];
    let loss = |candidate_weight: f64| {
        examples
            .iter()
            .map(|(feature, expected_output)| (candidate_weight * feature - expected_output).powi(2))
            .sum::<f64>()
            / examples.len() as f64
    };
    println!("Производные отдельных примеров={slopes:?}; средняя={mean_slope}");
    println!("По первому примеру: вес={single_weight}, общая ошибка={}", loss(single_weight));
    println!("По всему набору: вес={batch_weight}, общая ошибка={}", loss(batch_weight));
    assert_ne!(single_weight, batch_weight);
    assert!(loss(single_weight) < loss(input_weight));
    assert!(loss(batch_weight) < loss(input_weight));
}

// Чему учит этот урок:
// Учимся считать производную ошибки по одному примеру и в среднем по всему набору.
// Это объясняет, почему обновления по отдельным примерам могут отличаться от обновления по всей
// выборке.
