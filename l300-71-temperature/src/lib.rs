/// Нормируем конечные логиты с положительной температурой.
pub fn distribution(logits: &[f64], temperature: f64) -> Vec<f64> {
    assert!(temperature > 0. && temperature.is_finite() && !logits.is_empty());
    let maximum = logits.iter().copied().fold(f64::NEG_INFINITY, f64::max);
    let weights: Vec<_> = logits.iter().map(|score| ((score - maximum) / temperature).exp()).collect();
    let sum = weights.iter().sum::<f64>();
    weights.iter().map(|weight| weight / sum).collect()
}
#[test]
fn shift_does_not_change_choices() {
    assert_eq!(distribution(&[1000., 1000.], 1.), [0.5, 0.5]);
}
