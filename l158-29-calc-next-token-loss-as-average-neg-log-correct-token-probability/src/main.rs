// Урок 29.2. Ошибка прогноза следующей части текста: среднее отрицательных логарифмов правильных вероятностей.
// Зачем здесь эта тема: Чтобы обучать вероятности следующего токена, нужна ошибка по правильному
//   продолжению.
// Почему код устроен так: Берём отрицательный логарифм назначенной ему вероятности и усредняем по
//   позициям.
// Представь: Если правильному слову дали вероятность 0,9, ошибка меньше, чем при вероятности 0,1.
//
// Чем выше вероятность правильных токенов, тем меньше ошибка. Для вероятности 1
// вклад равен нулю; вероятность 0 запрещена, потому что её логарифм не определён.

fn mean_negative_log_probability(probabilities: &[f64]) -> Option<f64> {
    if probabilities.is_empty() || !probabilities.iter().all(|&probability| probability > 0.0 && probability <= 1.0) {
        return None;
    }
    let loss_sum: f64 = probabilities.iter().map(|probability| -probability.ln()).sum();
    Some(loss_sum / probabilities.len() as f64)
}

fn main() {
    let cases: [(&str, &[f64]); 3] = [
        ("идеальная уверенность", &[1.0, 1.0]),
        ("правильные токены вероятны", &[0.8, 0.5]),
        ("правильные токены маловероятны", &[0.2, 0.1]),
    ];
    let mut previous_loss = 0.0;
    for (description, probabilities) in cases {
        let prediction_loss = mean_negative_log_probability(probabilities).unwrap();
        println!("{description}, вероятности целей {probabilities:?} → средняя ошибка {prediction_loss:.4}");
        assert!(prediction_loss >= previous_loss);
        previous_loss = prediction_loss;
    }
    assert_eq!(mean_negative_log_probability(&[0.0, 0.5]), None);
}

#[test]
fn rare_token_and_invalid_inputs() {
    let prediction_loss = mean_negative_log_probability(&[1e-100, 1.0]).unwrap();
    assert!((prediction_loss - 50.0 * 10_f64.ln()).abs() < 1e-12);
    for invalid in [&[][..], &[0.0], &[-0.1], &[1.1], &[f64::NAN]] {
        assert_eq!(mean_negative_log_probability(invalid), None);
    }
}
