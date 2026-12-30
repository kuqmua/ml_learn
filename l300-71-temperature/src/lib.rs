/// Нормируем конечные логиты с положительной температурой.
pub fn distribution(logits: &[f64], temperature: f64) -> Vec<f64> {
    assert!(temperature > 0. && temperature.is_finite() && !logits.is_empty());
    assert!(logits.iter().all(|score| score.is_finite()));
    let maximum = logits.iter().copied().fold(f64::NEG_INFINITY, f64::max);
    let scaled_gap = |score: f64| {
        let difference = score - maximum;
        if difference.is_finite() {
            difference / temperature
        } else {
            // При противоположных знаках разность может не поместиться в f64.
            // Большая температура уменьшит оба числа до вычитания.
            score / temperature - maximum / temperature
        }
    };
    let weights: Vec<_> = logits.iter().map(|&score| scaled_gap(score).exp()).collect();
    let sum = weights.iter().sum::<f64>();
    weights.iter().map(|weight| weight / sum).collect()
}
#[test]
fn shift_does_not_change_choices() {
    assert_eq!(distribution(&[1000., 1000.], 1.), [0.5, 0.5]);
    assert_eq!(distribution(&[1000., 1001.], 1.), distribution(&[0., 1.], 1.));
}
#[test]
fn extreme_scores_have_a_finite_scaled_gap() {
    assert_eq!(distribution(&[-1e308, 1e308], 1e308), distribution(&[-1., 1.], 1.));
    assert_eq!(distribution(&[1e308, 1e308], 1e-308), [0.5, 0.5]);
}
