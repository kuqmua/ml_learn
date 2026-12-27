// Урок 125. Обновлять вес сразу после каждого обучающего примера.
// Сохраняем историю, чтобы проследить, как последовательные ошибки меняют параметр.

fn main() {
    let mut input_weight: f64 = 0.0;
    let mut weight_history: [(f64, f64); 3] = [(0.0, input_weight); 3];
    let examples: [(f64, f64); 2] = [(1.0, 2.0), (2.0, 4.0)];
    for (examples_index, (feature, target)) in examples.into_iter().enumerate() {
        let loss_slope: f64 = 2.0 * (input_weight * feature - target) * feature;
        input_weight -= 0.1 * loss_slope;

        weight_history[examples_index + 1] = ((examples_index + 1) as f64, input_weight);
    }

    println!("Последовательные обновления (шаг, вес): {weight_history:?}");
    assert_ne!(weight_history[0].1, weight_history[1].1);
    assert_ne!(weight_history[1].1, weight_history[2].1);
    assert!((weight_history[2].1 - 2.0).abs() < (weight_history[0].1 - 2.0).abs());
}

// Чему учит этот урок:
// Учимся обновлять вес сразу после каждого обучающего примера.
// Сохраняем историю, чтобы проследить, как последовательные ошибки меняют параметр.
