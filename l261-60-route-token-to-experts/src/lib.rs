//! Маршрутизатор DeepSeek. Входы — уже вычисленные логиты, включая температуру.
//! Поправка bias меняет отбор, веса берём из исходных положительных оценок.
pub fn route(logits: &[f64], bias: &[f64], count: usize) -> Vec<(usize, f64)> {
    assert_eq!(logits.len(), bias.len());
    assert!((1..=logits.len()).contains(&count));
    let scores: Vec<_> = logits
        .iter()
        .map(|&logit| {
            let softplus = logit.max(0.) + (-logit.abs()).exp().ln_1p();
            softplus.sqrt()
        })
        .collect();
    let mut ranked: Vec<_> = (0..scores.len()).collect();
    let priority = |index: usize| scores[index] + bias[index];
    ranked.sort_by(|&left, &right| priority(right).total_cmp(&priority(left)));
    ranked.truncate(count);
    let sum: f64 = ranked.iter().map(|&index| scores[index]).sum();
    let normalizer = if count > 1 { sum + 1e-20 } else { 1. };
    ranked.into_iter().map(|index| (index, 1.5 * scores[index] / normalizer)).collect()
}
#[test]
fn bias_changes_selection_but_not_equal_weights() {
    assert_eq!(route(&[0.; 3], &[0., 2., 1.], 2), [(1, 0.75), (2, 0.75)]);
}
