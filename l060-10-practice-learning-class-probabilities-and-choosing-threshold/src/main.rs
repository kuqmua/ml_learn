// Урок 060. Логистическая регрессия. Сначала учим оценку вероятности,
// затем сравниваем два порога решения при неизменных параметрах.

fn sigmoid(score: f64) -> f64 {
    // В обеих ветвях показатель экспоненты неположительный.
    if score >= 0.0 {
        1.0 / (1.0 + (-score).exp())
    } else {
        let exponential = score.exp();
        exponential / (1.0 + exponential)
    }
}

// Эквивалент −y ln(p) − (1−y) ln(1−p) при p = sigmoid(score).
// ln_1p вычисляет ln(1 + число) и сохраняет точность при малой добавке.
fn binary_loss(score: f64, target: f64) -> f64 {
    score.max(0.0) - target * score + (-score.abs()).exp().ln_1p()
}

fn mean_loss(examples: &[(f64, f64)], weight: f64, bias: f64) -> f64 {
    let total: f64 = examples.iter().map(|&(feature, target)| binary_loss(weight * feature + bias, target)).sum();
    total / examples.len() as f64
}

fn main() {
    let training = [(-3.0, 0.0), (-2.0, 0.0), (-1.0, 0.0), (1.0, 1.0), (2.0, 1.0), (3.0, 1.0)];
    let validation = [(-1.5, 0.0), (-0.25, 0.0), (0.25, 1.0), (1.5, 1.0)];
    // При нулевых параметрах p = 0,5 для всех объектов. Это доля единиц в train.
    let mut weight = 0.0;
    let mut bias = 0.0;
    let baseline = mean_loss(&validation, weight, bias);
    for _ in 0..300 {
        let mut weight_gradient = 0.0;
        let mut bias_gradient = 0.0;
        for (feature, target) in training {
            // Производная бинарной кросс-энтропии по логиту равна p − y.
            let score_gradient = sigmoid(weight * feature + bias) - target;
            weight_gradient += score_gradient * feature;
            bias_gradient += score_gradient;
        }
        weight -= 0.1 * weight_gradient / training.len() as f64;
        bias -= 0.1 * bias_gradient / training.len() as f64;
    }

    let trained = mean_loss(&validation, weight, bias);
    println!("Вес {weight:.4}, смещение {bias:.4}. Log-loss на validation до обучения {baseline:.4}, после {trained:.4}");
    assert!(trained < baseline);
    for (feature, target) in validation {
        let probability = sigmoid(weight * feature + bias);
        println!(
            "Признак {feature}, цель {target}, вероятность {probability:.4}, класс при пороге 0,5 → {}, при 0,8 → {}",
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
    for target in [0.0, 1.0] {
        let numerical = (binary_loss(0.3 + step, target) - binary_loss(0.3 - step, target)) / (2.0 * step);
        assert!((numerical - (sigmoid(0.3) - target)).abs() < 1e-9);
    }
}
