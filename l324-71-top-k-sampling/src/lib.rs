/// Вход уже упорядочен по убыванию. Возвращаем ранг с нуля и условные вероятности.
pub fn sample(sorted_probabilities: &[f64], token_count: usize, random_number: f64) -> (usize, Vec<f64>) {
    assert!((1..=sorted_probabilities.len()).contains(&token_count) && (0.0..1.0).contains(&random_number));
    assert!(sorted_probabilities.iter().all(|value| (0.0..=1.0).contains(value)));
    assert!(sorted_probabilities.windows(2).all(|pair| pair[0] >= pair[1]) && sorted_probabilities[token_count - 1] > 0.);
    let retained_probabilities = &sorted_probabilities[..token_count];
    let retained_probability_sum = retained_probabilities.iter().sum::<f64>();
    let normalized_probabilities: Vec<_> = retained_probabilities.iter().map(|weight| weight / retained_probability_sum).collect();
    let mut cumulative_probability = 0.;
    let position_in_sorted_tokens = normalized_probabilities
        .iter()
        .position(|value| {
            cumulative_probability += value;
            random_number < cumulative_probability
        })
        .unwrap_or(token_count - 1);
    (position_in_sorted_tokens, normalized_probabilities)
}
#[test]
fn boundary_starts_next_interval() {
    assert_eq!(sample(&[0.5, 0.5], 2, 0.5).0, 1);
}
