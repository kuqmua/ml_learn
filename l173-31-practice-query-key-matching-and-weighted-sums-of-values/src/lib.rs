//! Одна строка причинного внимания. Вызывающий код передаёт только видимый префикс.
use l001_01_multiply_matching_coords_then_add_results::multiply_matching_coords_then_add_results;

/// Возвращает веса позиций и взвешенную сумму V для одного запроса.
/// В этом примере входы конечны, а размерности Q, K и V совпадают.
pub fn attention_for_prefix<const DIMENSION: usize>(
    query: &[f64; DIMENSION],
    keys: &[[f64; DIMENSION]],
    values: &[[f64; DIMENSION]],
) -> (Vec<f64>, [f64; DIMENSION]) {
    assert!(DIMENSION > 0 && !keys.is_empty(), "нужен хотя бы один непустой ключ");
    assert_eq!(keys.len(), values.len(), "для каждого ключа нужно значение");

    // Уроки 168–170. Одна оценка на каждый доступный ключ.
    let scale = (DIMENSION as f64).sqrt();
    let scores: Vec<_> = keys
        .iter()
        .map(|key| multiply_matching_coords_then_add_results(query, key).unwrap() / scale)
        .collect();

    // Урок 171. После сдвига максимальная экспонента равна единице.
    let maximum = scores.iter().copied().fold(f64::NEG_INFINITY, f64::max);
    let exponentials: Vec<_> = scores.iter().map(|score| (score - maximum).exp()).collect();
    let sum: f64 = exponentials.iter().sum();
    let weights: Vec<_> = exponentials.iter().map(|exponential| exponential / sum).collect();

    // Урок 169. Один и тот же вес применяется ко всем координатам значения.
    let context = std::array::from_fn(|coordinate| weights.iter().zip(values).map(|(weight, value)| weight * value[coordinate]).sum());
    (weights, context)
}

#[test]
fn equal_keys_average_distinct_values() {
    let (weights, context) = attention_for_prefix(&[1000.0], &[[1.0], [1.0]], &[[2.0], [6.0]]);
    assert_eq!(weights, [0.5, 0.5]);
    assert_eq!(context, [4.0]);
}
