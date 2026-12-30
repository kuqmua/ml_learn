// Урок 184. Скрывать токен, вычислять окружающий контекст и оценивать вероятность исходного токена.
// Получаем ошибку восстановления скрытого элемента — основу задачи обучения по пропускам в тексте.

use l182_34_calc_visible_context_by_summing_states_weighted_by_exponentiated_coord_scores::visible_context;

fn main() {
    let original: [usize; 3] = [0, 1, 2];
    let dense_numeric_representations: [[f64; 3]; 4] = [[1.0, 0.0, 0.5], [0.0, 1.0, 0.5], [1.0, 1.0, 0.5], [0.0, 0.0, 0.0]];
    let visible: [[f64; 3]; 3] = [
        dense_numeric_representations[original[0]],
        dense_numeric_representations[3],
        dense_numeric_representations[original[2]],
    ];
    let context: [[f64; 3]; 3] = visible_context(&visible, &[true; 3]).unwrap();
    let hidden_text_unit_identifier: usize = original[1];
    let raw_model_scores: [f64; 3] = std::array::from_fn(|index| {
        let candidate = dense_numeric_representations[index];
        context[1][0] * candidate[0] + context[1][1] * candidate[1] + context[1][2] * candidate[2]
    });
    let maximum_value: f64 = raw_model_scores.iter().copied().fold(f64::NEG_INFINITY, f64::max);
    let shifted_sum: f64 = raw_model_scores.iter().map(|value| (value - maximum_value).exp()).sum();
    // Потеря относится только к скрытой позиции. Сначала сокращаем общую часть оценок.
    let negative_log_hidden_token_probability = (maximum_value - raw_model_scores[hidden_text_unit_identifier]) + shifted_sum.ln();
    assert!(negative_log_hidden_token_probability.is_finite());

    let probability = (-negative_log_hidden_token_probability).exp();
    println!(
        "Скрытый токен={hidden_text_unit_identifier}; контекст={:?}; оценки={raw_model_scores:?}; вероятность правильного={probability:.4}; ошибка={negative_log_hidden_token_probability:.4}",
        context[1]
    );
    assert!(probability > 0.0 && probability < 1.0);
}

// Чему учит этот урок:
// Учимся скрывать токен, вычислять окружающий контекст и оценивать вероятность исходного токена.
// Получаем ошибку восстановления скрытого элемента — основу задачи обучения по пропускам в тексте.
