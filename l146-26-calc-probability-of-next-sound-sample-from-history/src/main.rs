// Урок 146. Последовательно дополнять двоичный сигнал по истории, используя причинные фильтры и
// управление долями сигнала.
// Сравниваем вероятности после разных историй; это упрощённый двоичный пример, а не синтез
// полноценного звука.

use l142_26_calc_causal_filter_output_by_summing_weighted_current_and_spaced_past_values::apply_causal_filter;

fn sigmoid(input_value: f64) -> f64 {
    1.0 / (1.0 + (-input_value).exp())
}

// Текущий вход содержит только уже известные отсчёты.
fn next_sample_probability(history: &[u8]) -> f64 {
    assert!(!history.is_empty() && history.iter().all(|&sample| sample <= 1));
    let input: Vec<f64> = history.iter().map(|&sample| f64::from(sample) * 2.0 - 1.0).collect();

    let layer1_bounded_signals_after_gating: Vec<f64> = apply_causal_filter(&input, 0.8, 0.4, 1)
        .unwrap()
        .iter()
        .zip(&apply_causal_filter(&input, 0.2, -0.3, 1).unwrap())
        .map(|(&filter_value, &gate_score_controlling_signal_share)| calculate_tanh(filter_value) * sigmoid(gate_score_controlling_signal_share))
        .collect();

    let last: usize = history.len() - 1;
    let layer2_bounded_signal_after_gating: f64 = calculate_tanh(apply_causal_filter(&layer1_bounded_signals_after_gating, 1.0, 0.5, 2).unwrap()[last])
        * sigmoid(apply_causal_filter(&layer1_bounded_signals_after_gating, 0.1, 0.6, 2).unwrap()[last]);
    sigmoid(2.0 * layer2_bounded_signal_after_gating)
}
fn main() {
    let mut samples: Vec<u8> = vec![1, 0, 1, 1];
    for _ in 0..4 {
        let probability = next_sample_probability(&samples);
        let next = u8::from(probability >= 0.5);
        println!(
            "История {samples:?}: для индекса {} вероятность единицы {probability:.4}, по порогу выбрали {next}",
            samples.len()
        );
        samples.push(next);
    }
    assert_eq!(samples.len(), 8);
    // Два слоя с отступами 1 и 2 читают не более четырёх последних входов.
    assert_eq!(next_sample_probability(&samples), next_sample_probability(&samples[4..]));

    let low = next_sample_probability(&[0, 0, 0, 0]);
    let high = next_sample_probability(&[1, 1, 1, 1]);
    println!("История из нулей: P(1)={low:.4}; из единиц: P(1)={high:.4}; дополненная последовательность={samples:?}");
    assert!(high > low);
    assert!(low < 0.5 && high > 0.5);
}

/// tanh сохраняет знак, равен 0 при нулевом входе и насыщается к −1 или 1.
fn calculate_tanh(input: f64) -> f64 {
    input.tanh()
}

// Чему учит этот урок:
// Учимся последовательно дополнять двоичный сигнал по истории, используя причинные фильтры и
// управление долями сигнала.
// Сравниваем вероятности после разных историй; это упрощённый двоичный пример, а не синтез
// полноценного звука.
