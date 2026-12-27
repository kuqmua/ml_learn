//! Урок 187. Контекст без будущих данных: сложение текущих и прошлых значений с весами совпадений запроса и ключей.

use l186_35_calc_softmax_probability_weights_by_exponentiating_shifted_scores_then_dividing_by_sum::calc_softmax_probability_weights_by_exponentiating_shifted_scores_then_dividing_by_sum;

/// Одна голова причинного внимания. Для запроса в позиции position
/// берём только ключи и значения от начала до position включительно.
/// В учебном примере у Q, K и V одинаковое число координат.
pub fn calc_past_context_by_summing_current_and_past_values_weighted_by_query_key_matches<const DIMENSION: usize>(
    query_vec: &[[f64; DIMENSION]],
    key_vec: &[[f64; DIMENSION]],
    value_vecs: &[[f64; DIMENSION]],
) -> Result<Vec<[f64; DIMENSION]>, &'static str> {
    if DIMENSION == 0 {
        return Err("Размерность головы должна быть положительной");
    }
    let scale = (DIMENSION as f64).sqrt();
    if query_vec.len() != key_vec.len() || key_vec.len() != value_vecs.len() || query_vec.is_empty() {
        return Err("Q, K и V должны быть непустыми последовательностями одинаковой длины");
    }
    let mut output = Vec::with_capacity(query_vec.len());
    for (position, query) in query_vec.iter().enumerate() {
        let scores: Vec<f64> = key_vec[..=position]
            .iter()
            .map(|key| {
                let dot_product: f64 = query
                    .iter()
                    .zip(key)
                    .map(|(query_coordinate, key_coordinate)| query_coordinate * key_coordinate)
                    .sum();
                dot_product / scale
            })
            .collect();
        let weights = calc_softmax_probability_weights_by_exponentiating_shifted_scores_then_dividing_by_sum(&scores);
        let mut context = [0.0; DIMENSION];
        for (weight, value) in weights.iter().zip(&value_vecs[..=position]) {
            for (coordinate, value_coordinate) in context.iter_mut().zip(value) {
                *coordinate += weight * value_coordinate;
            }
        }
        output.push(context);
    }
    Ok(output)
}

#[cfg(test)]
mod tests {
    use super::calc_past_context_by_summing_current_and_past_values_weighted_by_query_key_matches as attention;

    #[test]
    fn rejects_empty_or_mismatched_shapes() {
        assert!(attention::<1>(&[], &[], &[]).is_err());
        assert!(attention(&[[]], &[[]], &[[]]).is_err());
        assert!(attention(&[[1.0]], &[], &[[1.0]]).is_err());
    }

    #[test]
    fn scale_depends_on_head_width() {
        // При четырёх координатах разность оценок 2 / √4 = 1.
        let queries = [[1.0; 4]; 2];
        let keys = [[0.0; 4], [0.5; 4]];
        let values = [[0.0; 4], [1.0; 4]];
        let output = attention(&queries, &keys, &values).unwrap();
        let expected = 1.0 / (1.0 + (-1.0_f64).exp());
        assert!((output[1][0] - expected).abs() < 1e-12);
    }

    #[test]
    fn first_output_ignores_future_values() {
        let query_vec: [[f64; 2]; 2] = [[1.0, 0.0], [0.0, 1.0]];
        let key_vec: [[f64; 2]; 2] = query_vec;
        let context_with_original_future: Vec<[f64; 2]> =
            super::calc_past_context_by_summing_current_and_past_values_weighted_by_query_key_matches(&query_vec, &key_vec, &[[2.0, 3.0], [4.0, 5.0]]).unwrap();

        assert_eq!(
            context_with_original_future[0],
            super::calc_past_context_by_summing_current_and_past_values_weighted_by_query_key_matches(&query_vec, &key_vec, &[[2.0, 3.0], [999.0, 999.0]],)
                .unwrap()[0]
        );
        assert_eq!(context_with_original_future[0], [2.0, 3.0]);
    }
}
