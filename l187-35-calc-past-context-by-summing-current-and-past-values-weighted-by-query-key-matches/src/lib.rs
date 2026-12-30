//! Урок 187. Контекст без будущих данных: сложение текущих и прошлых значений с весами совпадений запроса и ключей.

use l186_35_calc_softmax_probability_weights_by_exponentiating_shifted_scores_then_dividing_by_sum::softmax_probabilities;

/// Одна голова причинного внимания. Для запроса в позиции position
/// берём только ключи и значения от начала до position включительно.
/// В учебном примере у Q, K и V одинаковое число координат.
pub fn causal_context<const DIMENSION: usize>(
    query_vector: &[[f64; DIMENSION]],
    key_vector: &[[f64; DIMENSION]],
    value_vectors: &[[f64; DIMENSION]],
) -> Result<Vec<[f64; DIMENSION]>, &'static str> {
    if DIMENSION == 0 {
        return Err("Размерность головы должна быть положительной");
    }
    let attention_score_divisor = (DIMENSION as f64).sqrt();
    if query_vector.len() != key_vector.len() || key_vector.len() != value_vectors.len() || query_vector.is_empty() {
        return Err("Q, K и V должны быть непустыми последовательностями одинаковой длины");
    }
    let rows = query_vector.iter().chain(key_vector).chain(value_vectors);
    if !rows.flatten().all(|coordinate| coordinate.is_finite()) {
        return Err("Все координаты Q, K и V должны быть конечными");
    }
    let mut output = Vec::with_capacity(query_vector.len());
    for (position, query) in query_vector.iter().enumerate() {
        let attention_scores: Vec<f64> = key_vector[..=position]
            .iter()
            .map(|key| {
                let dot_product: f64 = query
                    .iter()
                    .zip(key)
                    .map(|(query_coordinate, key_coordinate)| query_coordinate * key_coordinate)
                    .sum();
                dot_product / attention_score_divisor
            })
            .collect();
        if !attention_scores.iter().all(|score| score.is_finite()) {
            return Err("Переполнение при вычислении оценок внимания");
        }
        let weights = softmax_probabilities(&attention_scores);
        let mut context = [0.0; DIMENSION];
        for (attention_weight, value_vector) in weights.iter().zip(&value_vectors[..=position]) {
            for (coordinate, value_coordinate) in context.iter_mut().zip(value_vector) {
                *coordinate += attention_weight * value_coordinate;
            }
        }
        if !context.iter().all(|value| value.is_finite()) {
            return Err("Переполнение при суммировании значений");
        }
        output.push(context);
    }
    Ok(output)
}

#[cfg(test)]
mod tests {
    use super::causal_context as attention;

    #[test]
    fn rejects_empty_or_mismatched_shapes() {
        assert!(attention::<1>(&[], &[], &[]).is_err());
        assert!(attention(&[[]], &[[]], &[[]]).is_err());
        assert!(attention(&[[1.0]], &[], &[[1.0]]).is_err());
    }

    #[test]
    fn invalid_numbers_do_not_reach_softmax_or_context() {
        assert!(attention(&[[1.]], &[[1.]], &[[f64::NAN]]).is_err());
        assert!(attention(&[[1e308]], &[[2.]], &[[1.]]).is_err());
    }

    #[test]
    fn scale_depends_on_head_width() {
        // При четырёх координатах разность оценок 2 / √4 = 1.
        let queries = [[1.0; 4]; 3];
        let keys = [[0.0; 4], [0.5; 4], [1.; 4]];
        let values = [[0.0; 4], [1.0; 4], [2.; 4]];
        let output = attention(&queries, &keys, &values).unwrap();
        let expected = 1.0 / (1.0 + (-1.0_f64).exp());
        assert!((output[1][0] - expected).abs() < 1e-12);
    }

    #[test]
    fn first_output_ignores_future_values() {
        let query_vector: [[f64; 3]; 3] = [[1.0, 0.0, 0.0], [0.0, 1.0, 0.0], [0.0, 0.0, 1.0]];
        let key_vector: [[f64; 3]; 3] = query_vector;
        let context_with_original_future: Vec<[f64; 3]> =
            super::causal_context(&query_vector, &key_vector, &[[1.0, 2.0, 2.0], [3.0, 4.0, 1.0], [2.0, 1.0, 3.0]]).unwrap();

        assert_eq!(
            context_with_original_future[0],
            super::causal_context(&query_vector, &key_vector, &[[1., 2., 2.], [999.; 3], [999.; 3]],).unwrap()[0]
        );
        assert_eq!(context_with_original_future[0], [1., 2., 2.]);
    }
}
