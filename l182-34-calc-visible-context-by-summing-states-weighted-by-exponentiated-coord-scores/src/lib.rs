//! Урок 182. Построение контекста текста по предыдущим и следующим позициям.

/// Полное self-attention: каждая позиция видит обе стороны последовательности.
/// Двунаправленное внимание: для каждого состояния считаем произведения координат с видимыми состояниями, делим на корень из ширины, применяем softmax и суммируем состояния с этими весами.

pub fn visible_context<const POSITION_COUNT: usize, const WIDTH: usize>(
    states: &[[f64; WIDTH]; POSITION_COUNT],
    visible: &[bool; POSITION_COUNT],
) -> Result<[[f64; WIDTH]; POSITION_COUNT], &'static str> {
    if WIDTH == 0 || POSITION_COUNT == 0 || !visible.iter().any(|&input_value| input_value) {
        return Err("нужна непустая последовательность хотя бы с одной видимой позицией");
    }
    Ok(std::array::from_fn(|query_index| {
        let query_vector = states[query_index];
        let attention_scores: Vec<f64> = states
            .iter()
            .enumerate()
            .filter(|(item_index, _)| visible[*item_index])
            .map(|(_, key_vector)| query_vector.iter().zip(key_vector).map(|(query, key)| query * key).sum::<f64>() / (WIDTH as f64).sqrt())
            .collect();
        let maximum: f64 = attention_scores.iter().copied().fold(f64::NEG_INFINITY, f64::max);
        let exponential_values: Vec<f64> = attention_scores.iter().map(|&input_value| (input_value - maximum).exp()).collect();
        let sum_of_exponential_values: f64 = exponential_values.iter().sum();
        let mut output: [f64; WIDTH] = [0.0; WIDTH];
        let mut index: usize = 0;
        for (position, value) in states.iter().enumerate() {
            if visible[position] {
                let weight: f64 = exponential_values[index] / sum_of_exponential_values;
                for coordinate in 0..WIDTH {
                    output[coordinate] += weight * value[coordinate];
                }
                index += 1;
            }
        }
        output
    }))
}
#[cfg(test)]
mod tests {

    #[test]
    fn masked_padding_does_not_change_real_output() {
        let states = [[1., 0., 0.], [0., 1., 0.], [0., 0., 1.]];
        let padded = [states[0], states[1], states[2], [999.; 3]];
        assert_eq!(
            super::visible_context(&states, &[true; 3]).unwrap(),
            super::visible_context(&padded, &[true, true, true, false]).unwrap()[..3]
        );
    }
}
