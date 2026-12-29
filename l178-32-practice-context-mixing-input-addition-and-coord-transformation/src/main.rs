// Урок 32.5. Один блок Transformer с нормализацией после каждой остаточной связи.
// Упрощения для ручного счёта — одна голова, единичные матрицы в FFN, без смещений.
use l173_31_practice_query_key_matching_and_weighted_sums_of_values::attention_for_prefix;

fn layer_norm(input: [f64; 3]) -> [f64; 3] {
    let coordinate_average = input.iter().sum::<f64>() / 3.0;
    let centered = input.map(|coordinate| coordinate - coordinate_average);
    let variance = centered.iter().map(|coordinate| coordinate.powi(2)).sum::<f64>() / 3.0;
    centered.map(|coordinate| coordinate / (variance + 1e-5).sqrt())
}

fn transformer_block(sequence: &[[f64; 3]]) -> Vec<[f64; 3]> {
    let mut outputs = Vec::new();
    for (position, query_vector) in sequence.iter().enumerate() {
        let visible_sequence = &sequence[..=position];
        let (_, context) = attention_for_prefix(query_vector, visible_sequence, visible_sequence);
        let input_plus_attention_output = std::array::from_fn(|index| query_vector[index] + context[index]);
        let normalized = layer_norm(input_plus_attention_output);
        let feed_forward = normalized.map(|coordinate| coordinate.max(0.0));
        let output = layer_norm(std::array::from_fn(|index| normalized[index] + feed_forward[index]));
        println!("Позиция {position}, вход {query_vector:?}, внимание {context:.3?}, сумма {input_plus_attention_output:.3?}");
        println!("После LayerNorm {normalized:.3?}, FFN {feed_forward:.3?}, выход {output:.3?}");
        outputs.push(output);
    }
    outputs
}

fn main() {
    let sequence = [[1., 0., 0.5], [0., 1., 0.5], [1., 1., 0.5]];
    let output = transformer_block(&sequence);
    assert_eq!(output.len(), sequence.len());
    assert_ne!(output[0], sequence[0]);
}

#[test]
fn future_cannot_change_first_output() {
    let original = transformer_block(&[[1., 0., 0.5], [0., 1., 0.5], [1., 1., 0.5]]);
    let changed = transformer_block(&[[1., 0., 0.5], [-10., 10., 0.5], [1., 1., 0.5]]);
    assert_eq!(original[0], changed[0]);
    assert_eq!(layer_norm([4.; 3]), [0.; 3]);
}
