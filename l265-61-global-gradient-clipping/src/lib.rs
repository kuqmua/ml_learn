//! Общий множитель для всех обучаемых параметров одного шага.
pub fn clip_global(gradients: &mut [Vec<f64>], limit: f64) -> (f64, f64) {
    assert!(limit.is_finite() && limit > 0.);
    let norm = gradients.iter().flatten().copied().fold(0.0_f64, f64::hypot);
    assert!(norm.is_finite());
    let scale = if norm > limit { limit / norm } else { 1. };
    for value in gradients.iter_mut().flatten() {
        *value *= scale;
    }
    (norm, scale)
}
#[test]
fn no_amplification() {
    for value in [0., 1.] {
        let mut batch = vec![vec![value]];
        assert_eq!(clip_global(&mut batch, 2.), (value, 1.));
        assert_eq!(batch[0][0], value);
    }
}
