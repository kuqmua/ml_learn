// Урок 35.9. Обучение выходных весов при неизменной модели построения контекста.
// Зачем здесь эта тема: После проверки decoder можно отдельно убедиться, что его выходная голова
//   обучается.
// Почему код устроен так: Оставляем декодер без изменений и следим за снижением
//   ошибки при обучении выходного слоя.
// Представь: Если скрытые состояния уже фиксированы, можно обучить только последний слой, который
//   читает их.
// Подбираем выходные веса на обучающих примерах и проверяем качество на отдельных данных.

use l191_35_calc_text_context_vecs_by_adding_position_and_weighted_past_context::text_context_vectors;

/// Сигмоида переводит оценку в вероятность положительного класса.
fn sigmoid(input_value: f64) -> f64 {
    1.0 / (1.0 + (-input_value).exp())
}
/// Берём последнее состояние замороженного декодера и сохраняем цель отдельно.
fn encode((tokens, target): (&[usize], f64)) -> ([f64; 3], f64) {
    (*text_context_vectors(tokens).last().unwrap(), target)
}
fn score(weight: &[f64; 3], state: [f64; 3]) -> f64 {
    weight.iter().zip(state).map(|(coefficient, activation)| coefficient * activation).sum()
}
/// Бинарная перекрёстная энтропия: −y·ln(p)−(1−y)·ln(1−p).
fn binary_prediction_loss(weight: &[f64; 3], (state, target): ([f64; 3], f64)) -> f64 {
    // Для цели 1 считаем ln(1 + exp(−score)), для цели 0 — ln(1 + exp(score)).
    // Выносим положительную часть, чтобы экспонента не переполнилась.
    let signed_score = if target == 1.0 { -score(weight, state) } else { score(weight, state) };
    signed_score.max(0.0) + (-signed_score.abs()).exp().ln_1p()
}
fn main() {
    // Декодер заморожен. Получаем каждый вектор один раз до начала обучения.
    let validation = [(&[0, 0][..], 1.0), (&[1, 1][..], 0.0)].map(encode);
    let training_data = [(&[0][..], 1.0), (&[1][..], 0.0)].map(encode);
    println!("Фиксированные признаки с целями: {training_data:?}");
    let mut weight: [f64; 3] = [0.0; 3];
    let validation_loss = |weights: &[f64; 3]| validation.iter().map(|&sample| binary_prediction_loss(weights, sample)).sum::<f64>() / validation.len() as f64;
    let initial_validation_loss = validation_loss(&weight);
    for step in 1..=100 {
        let mut rate_of_change: [f64; 3] = [0.0; 3];
        for &(final_hidden_state, target) in &training_data {
            let error = sigmoid(score(&weight, final_hidden_state)) - target;
            for axis in 0..3 {
                rate_of_change[axis] += error * final_hidden_state[axis];
            }
        }
        for step_index in 0..3 {
            weight[step_index] -= 0.2 * rate_of_change[step_index] / training_data.len() as f64;
        }
        if matches!(step, 1 | 10 | 100) {
            println!("Шаг {step}, обучаемые веса {weight:.4?}, потеря на проверке {:.4}", validation_loss(&weight));
        }
    }
    let held_out = validation_loss(&weight);
    assert!(held_out < initial_validation_loss);
    assert_eq!(weight[2], 0.0);
    println!("Потери на отложенных данных до обучения {initial_validation_loss:.4}, после {held_out:.4}");
}

// Чему учит этот урок:
// Учимся обучать только выходные веса поверх неизменного способа вычисления контекста.
// Проверяем уменьшение ошибки на отдельных примерах: готовые представления можно использовать для
// новой задачи.
