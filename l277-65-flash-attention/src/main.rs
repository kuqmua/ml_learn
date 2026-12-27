use l173_31_practice_query_key_matching_and_weighted_sums_of_values::attention_for_prefix;
/// Одна строка внимания с размерностью головы 1. Читаем только видимый префикс.
fn online(query: f64, keys: &[[f64; 1]], values: &[[f64; 1]], tile: usize) -> f64 {
    assert!(!keys.is_empty() && keys.len() == values.len() && tile > 0);
    let mut maximum = f64::NEG_INFINITY;
    let mut denominator = 0.;
    let mut numerator = 0.;
    for (key_block, value_block) in keys.chunks(tile).zip(values.chunks(tile)) {
        let attention_scores: Vec<_> = key_block.iter().map(|key| query * key[0]).collect();
        let next_max = attention_scores.iter().copied().fold(maximum, f64::max);
        let correction = (maximum - next_max).exp();
        denominator *= correction;
        numerator *= correction;
        for (attention_score, value) in attention_scores.iter().zip(value_block) {
            let factor = (attention_score - next_max).exp();
            denominator += factor;
            numerator += factor * value[0];
        }
        maximum = next_max;
        println!("Максимум {maximum:.3}, поправка {correction:.3}, сумма {denominator}, числитель {numerator}");
    }
    numerator / denominator
}
fn main() {
    let keys = [[0.], [0.], [2_f64.ln()]];
    let values = [[2.], [4.], [6.]];
    for length in 1..=keys.len() {
        let (visible_keys, visible_values) = (&keys[..length], &values[..length]);
        let (_, reference) = attention_for_prefix(&[1.], visible_keys, visible_values);
        let output = online(1., visible_keys, visible_values, 2);
        println!("Префикс {length} → {output}");
        assert!((output - reference[0]).abs() < 1e-12);
    }
}
#[test]
fn stable_across_blocks() {
    let keys = [[-1000.], [1000.], [999.]];
    let values = [[2.], [4.], [6.]];
    let (_, reference) = attention_for_prefix(&[1.], &keys, &values);
    for tile in 1..=4 {
        assert!((online(1., &keys, &values, tile) - reference[0]).abs() < 1e-12);
    }
}
