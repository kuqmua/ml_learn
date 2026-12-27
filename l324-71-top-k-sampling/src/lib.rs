/// Вход уже упорядочен по убыванию. Возвращаем ранг с нуля и условные вероятности.
pub fn sample(sorted: &[f64], count: usize, draw: f64) -> (usize, Vec<f64>) {
    assert!((1..=sorted.len()).contains(&count) && (0.0..1.0).contains(&draw));
    assert!(sorted.windows(2).all(|pair| pair[0] >= pair[1]) && sorted[count - 1] > 0.);
    let kept = &sorted[..count];
    let mass = kept.iter().sum::<f64>();
    let weights: Vec<_> = kept.iter().map(|weight| weight / mass).collect();
    let mut end = 0.;
    let rank = weights
        .iter()
        .position(|value| {
            end += value;
            draw < end
        })
        .unwrap_or(count - 1);
    (rank, weights)
}
#[test]
fn boundary_starts_next_interval() {
    assert_eq!(sample(&[0.5, 0.5], 2, 0.5).0, 1);
}
