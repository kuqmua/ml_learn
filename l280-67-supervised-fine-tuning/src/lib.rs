/// У каждой позиции свой логит правильного токена против одного конкурента с логитом 0.
/// Сдвиг целей уже выполнен. Градиент усредняется только по отмеченным целям.
pub fn supervised_step(logits: &mut [f64], training_token_mask: &[bool], learning_rate: f64) -> f64 {
    assert_eq!(logits.len(), training_token_mask.len());
    let count = training_token_mask.iter().filter(|&&included| included).count() as f64;
    assert!(count > 0.);
    let mut loss = 0.;
    for (logit, &included) in logits.iter_mut().zip(training_token_mask) {
        if included {
            loss += (-*logit).max(0.) + (-logit.abs()).exp().ln_1p();
            let probability = 1. / (1. + (-*logit).exp());
            *logit += learning_rate * (1. - probability) / count;
        }
    }
    loss / count
}
#[test]
fn masked_position_has_no_direct_loss() {
    let mut logits = [-1000., 0.];
    let loss = supervised_step(&mut logits, &[false, true], 1.);
    assert_eq!(loss, 2_f64.ln());
    assert_eq!(logits, [-1000., 0.5]);
}
