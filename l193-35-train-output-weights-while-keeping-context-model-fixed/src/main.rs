// Урок 35.9. Обучение выходных весов при неизменной модели построения контекста.
// Зачем здесь эта тема: После проверки decoder можно отдельно убедиться, что его выходная голова
//   обучается.
// Почему код устроен так: Оставляем декодер без изменений и следим за снижением
//   ошибки при обучении выходного слоя.
// Представь: Если скрытые состояния уже фиксированы, можно обучить только последний слой, который
//   читает их.
// Подбираем выходные веса на обучающих примерах и проверяем качество на отдельных данных.

/// Сигмоида: 1 / (1 + e^(−score)); число от 0 до 1 — вероятность класса или доля пропускаемого сигнала.
use l191_35_calc_text_context_vecs_by_adding_position_and_weighted_past_context::text_context_vectors;

fn sigmoid(input_value: f64) -> f64 {
    1.0 / (1.0 + (-input_value).exp())
}
/// Бинарная перекрёстная энтропия: из последнего контекстного вектора получаем вероятность p и считаем −y·ln(p)−(1−y)·ln(1−p).
fn binary_prediction_loss(weight: &[f64; 2], sample: (&[usize], f64)) -> f64 {
    let final_hidden_state: [f64; 2] = *text_context_vectors(sample.0).last().unwrap();
    let raw_model_score: f64 = weight[0] * final_hidden_state[0] + weight[1] * final_hidden_state[1];
    let probability: f64 = sigmoid(raw_model_score).clamp(1e-12, 1.0 - 1e-12);
    -sample.1 * probability.ln() - (1.0 - sample.1) * (1.0 - probability).ln()
}
fn main() {
    let validation: [(&[usize], f64); 2] = [(&[0, 0][..], 1.0), (&[1, 1][..], 0.0)];
    let mut weight: [f64; 2] = [0.0; 2];
    let initial_validation_loss: f64 = validation.iter().map(|&sample| binary_prediction_loss(&weight, sample)).sum::<f64>() / validation.len() as f64;
    let training_data: [(&[usize], f64); 2] = [(&[0][..], 1.0), (&[1][..], 0.0)];
    for _ in 0..100 {
        let mut rate_of_change: [f64; 2] = [0.0; 2];
        for &(text_unit_identifiers, target) in &training_data {
            let final_hidden_state: [f64; 2] = *text_context_vectors(text_unit_identifiers).last().unwrap();
            let error: f64 = sigmoid(weight[0] * final_hidden_state[0] + weight[1] * final_hidden_state[1]) - target;
            rate_of_change[0] += error * final_hidden_state[0];
            rate_of_change[1] += error * final_hidden_state[1];
        }
        for step_index in 0..2 {
            weight[step_index] -= 0.2 * rate_of_change[step_index] / training_data.len() as f64;
        }
    }
    let held_out: f64 = validation.iter().map(|&sample| binary_prediction_loss(&weight, sample)).sum::<f64>() / validation.len() as f64;
    assert!(held_out < initial_validation_loss);
    println!("Потери на отложенных данных до обучения {initial_validation_loss:.4}, после {held_out:.4}");
}

// Чему учит этот урок:
// Учимся обучать только выходные веса поверх неизменного способа вычисления контекста.
// Проверяем уменьшение ошибки на отдельных примерах: готовые представления можно использовать для
// новой задачи.
