// Урок 060. Логистическая регрессия. Сначала учим оценку вероятности,
// затем сравниваем два порога решения при неизменных параметрах.

fn sigmoid(class_score: f64) -> f64 {
    // В обеих ветвях показатель экспоненты неположительный.
    if class_score >= 0.0 {
        1.0 / (1.0 + (-class_score).exp())
    } else {
        let exponential = class_score.exp();
        exponential / (1.0 + exponential)
    }
}

// Эквивалент −y ln(p) − (1−y) ln(1−p) при p = sigmoid(class_score).
// ln_1p вычисляет ln(1 + число) и сохраняет точность при малой добавке.
fn binary_loss(class_score: f64, expected_output: f64) -> f64 {
    class_score.max(0.0) - expected_output * class_score + (-class_score.abs()).exp().ln_1p()
}

fn mean_loss(examples: &[(f64, f64)], input_weight: f64, output_bias: f64) -> f64 {
    let total: f64 = examples
        .iter()
        .map(|&(feature, expected_output)| binary_loss(input_weight * feature + output_bias, expected_output))
        .sum();
    total / examples.len() as f64
}

fn main() {
    let training = [(-3.0, 0.0), (-2.0, 0.0), (-1.0, 0.0), (1.0, 1.0), (2.0, 1.0), (3.0, 1.0)];
    let validation = [(-1.5, 0.0), (-0.25, 0.0), (0.25, 1.0), (1.5, 1.0)];
    // При нулевых параметрах p = 0,5 для всех объектов. Это доля единиц в train.
    let mut input_weight = 0.0;
    let mut output_bias = 0.0;
    let initial_validation_loss = mean_loss(&validation, input_weight, output_bias);
    for _ in 0..300 {
        let mut weight_gradient = 0.0;
        let mut bias_gradient = 0.0;
        for (feature, expected_output) in training {
            // Производная бинарной кросс-энтропии по логиту равна p − y.
            let score_gradient = sigmoid(input_weight * feature + output_bias) - expected_output;
            weight_gradient += score_gradient * feature;
            bias_gradient += score_gradient;
        }
        input_weight -= 0.1 * weight_gradient / training.len() as f64;
        output_bias -= 0.1 * bias_gradient / training.len() as f64;
    }

    let trained = mean_loss(&validation, input_weight, output_bias);
    println!("Вес {input_weight:.4}, смещение {output_bias:.4}. Log-loss на validation до обучения {initial_validation_loss:.4}, после {trained:.4}");
    assert!(trained < initial_validation_loss);
    for (feature, expected_output) in validation {
        let probability = sigmoid(input_weight * feature + output_bias);
        println!(
            "Признак {feature}, цель {expected_output}, вероятность {probability:.4}, класс при пороге 0,5 → {}, при 0,8 → {}",
            u8::from(probability >= 0.5),
            u8::from(probability >= 0.8)
        );
    }
}

#[test]
fn confident_wrong_predictions_have_large_finite_loss() {
    assert_eq!(binary_loss(1000.0, 0.0), 1000.0);
    assert_eq!(binary_loss(-1000.0, 1.0), 1000.0);
}

#[test]
fn gradient_matches_finite_difference() {
    let step = 1e-5;
    for expected_output in [0.0, 1.0] {
        let numerical = (binary_loss(0.3 + step, expected_output) - binary_loss(0.3 - step, expected_output)) / (2.0 * step);
        assert!((numerical - (sigmoid(0.3) - expected_output)).abs() < 1e-9);
    }
}
