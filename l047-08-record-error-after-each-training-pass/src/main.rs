// Урок 047. Записывать ошибку после последовательных шагов настоящего обновления параметра.
// По журналу проверяем, что обучение на этом примере приближает вес к нужному значению.

fn main() {
    let mut input_weight: f64 = 0.0;
    let mut history = vec![(input_weight - 3.0).powi(2)];
    println!("До обучения: вес={input_weight:.4}, ошибка={:.6}", history[0]);
    for epoch_index in 1..=5 {
        input_weight -= 0.2 * 2.0 * (input_weight - 3.0);
        let prediction_loss = (input_weight - 3.0).powi(2);
        history.push(prediction_loss);
        println!("Проход {epoch_index}: вес={input_weight:.4}, ошибка={prediction_loss:.6}");
    }
    assert_eq!(history.len(), 6); // Начальное состояние и пять обновлений.
    assert!(history.windows(2).all(|pair| pair[1] < pair[0]));
    println!("Журнал позволяет проверить, что ошибка действительно уменьшается.");
}

// Чему учит этот урок:
// Учимся записывать ошибку после последовательных шагов настоящего обновления параметра.
// По журналу проверяем, что обучение на этом примере приближает вес к нужному значению.
