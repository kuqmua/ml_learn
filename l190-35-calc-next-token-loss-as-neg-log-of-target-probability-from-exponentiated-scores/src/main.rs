// Урок 35.6. На позиции t предсказываем токен t+1.
// Для конечных логитов считаем −ln softmax(target) сразу в логарифмах.
// Если сначала получить вероятность, exp(−2000) округлится до нуля.
#[cfg(test)]
use l186_35_calc_softmax_probability_weights_by_exponentiating_shifted_scores_then_dividing_by_sum::calc_softmax_probability_weights_by_exponentiating_shifted_scores_then_dividing_by_sum;

fn calc_next_token_loss_as_neg_log_of_target_probability_from_exponentiated_scores(raw_model_scores: &[f64], target: usize) -> f64 {
    let maximum = raw_model_scores.iter().copied().fold(f64::NEG_INFINITY, f64::max);
    let shifted_sum: f64 = raw_model_scores.iter().map(|score| (score - maximum).exp()).sum();
    (maximum - raw_model_scores[target]) + shifted_sum.ln()
}

fn main() {
    let text_unit_identifiers: [usize; 4] = [0, 1, 2, 3];
    let raw_model_scores: [[f64; 4]; 3] = [[0.2, 2.0, 0.1, 0.0], [0.1, 0.2, 2.0, 0.0], [0.0, 0.1, 0.2, 2.0]];
    let neg_log_correct_token_probabilities: [f64; 3] = std::array::from_fn(|token_index| {
        calc_next_token_loss_as_neg_log_of_target_probability_from_exponentiated_scores(&raw_model_scores[token_index], text_unit_identifiers[token_index + 1])
    });
    let mean_neg_log_correct_token_probability: f64 =
        neg_log_correct_token_probabilities.iter().sum::<f64>() / neg_log_correct_token_probabilities.len() as f64;

    assert!(
        mean_neg_log_correct_token_probability
            < calc_next_token_loss_as_neg_log_of_target_probability_from_exponentiated_scores(&[2.0, 0.2, 0.1, 0.0], text_unit_identifiers[1],)
    );

    println!(
        "Цели {:?}, потери по позициям {neg_log_correct_token_probabilities:.4?}, среднее {mean_neg_log_correct_token_probability:.4}",
        &text_unit_identifiers[1..]
    );
}

#[test]
fn large_gap_keeps_finite_loss() {
    assert_eq!(
        calc_next_token_loss_as_neg_log_of_target_probability_from_exponentiated_scores(&[1000.0, -1000.0], 1),
        2000.0
    );
    assert_eq!(
        calc_next_token_loss_as_neg_log_of_target_probability_from_exponentiated_scores(&[1e20, 1e20], 0),
        2.0_f64.ln()
    );
}

#[test]
fn agrees_with_negative_log_probability_for_small_scores() {
    let scores = [1.0, 3.0, -2.0];
    let probabilities = calc_softmax_probability_weights_by_exponentiating_shifted_scores_then_dividing_by_sum(&scores);
    for (target, probability) in probabilities.iter().enumerate() {
        assert!((calc_next_token_loss_as_neg_log_of_target_probability_from_exponentiated_scores(&scores, target) + probability.ln()).abs() < 1e-12);
    }
}
