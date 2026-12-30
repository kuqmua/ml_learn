/// У каждой позиции свой логит правильного токена против одного конкурента с логитом 0.
/// Сдвиг целей уже выполнен. Градиент усредняется только по отмеченным целям.
pub fn supervised_step(logits: &mut [f64], training_token_mask: &[bool], learning_rate: f64) -> f64 {
    assert_eq!(logits.len(), training_token_mask.len());
    let count = training_token_mask.iter().filter(|&&included| included).count() as f64;
    assert!(count > 0.);
    let mut mean_loss = 0.;
    let mut seen = 0.;
    for (logit, &included) in logits.iter_mut().zip(training_token_mask) {
        if included {
            let tail = (-logit.abs()).exp();
            let loss = (-*logit).max(0.) + tail.ln_1p();
            // Сумма двух больших потерь может переполниться, даже если среднее представимо.
            seen += 1.;
            mean_loss += (loss - mean_loss) / seen;
            // Вычисляем 1 − σ(z) как σ(−z), не вычитая близкие числа.
            let miss = if *logit >= 0. { tail / (1. + tail) } else { 1. / (1. + tail) };
            *logit += learning_rate * miss / count;
        }
    }
    mean_loss
}
#[test]
fn finite_mean_and_small_gradient_survive_extreme_logits() {
    let loss = supervised_step(&mut [-1e308, -1e308], &[true, true], 0.);
    assert_eq!(loss, 1e308);
    let mut logits = [40.];
    let small_loss = supervised_step(&mut logits, &[true], 1e17);
    assert!(small_loss > 0.);
    assert!((logits[0] - 40.42483542552916).abs() < 1e-12);
}
#[test]
fn masked_position_has_no_direct_loss() {
    let mut logits = [-1000., 0.];
    let loss = supervised_step(&mut logits, &[false, true], 1.);
    assert_eq!(loss, 2_f64.ln());
    assert_eq!(logits, [-1000., 0.5]);
}
