//! Одна строка причинного внимания. Вызывающий код передаёт только видимый префикс.
use l001_01_multiply_matching_coords_then_add_results::dot_product;

/// Возвращает веса позиций и взвешенную сумму V для одного запроса.
/// Q и K сравниваются покоординатно, а ширину результата задают строки V.
pub fn attention_for_prefix<const KEY_WIDTH: usize, const VALUE_WIDTH: usize>(
    query_vector: &[f64; KEY_WIDTH],
    keys: &[[f64; KEY_WIDTH]],
    values: &[[f64; VALUE_WIDTH]],
) -> (Vec<f64>, [f64; VALUE_WIDTH]) {
    assert!(KEY_WIDTH > 0 && !keys.is_empty(), "нужен хотя бы один непустой ключ");
    assert!(VALUE_WIDTH > 0, "значения должны иметь хотя бы одну координату");
    assert_eq!(keys.len(), values.len(), "для каждого ключа нужно значение");

    // Уроки 168–170. Одна оценка на каждый доступный ключ.
    let attention_score_divisor = (KEY_WIDTH as f64).sqrt();
    let attention_scores: Vec<_> = keys
        .iter()
        .map(|key_vector| dot_product(query_vector, key_vector).unwrap() / attention_score_divisor)
        .collect();

    // Урок 171. После сдвига максимальная экспонента равна единице.
    let maximum = attention_scores.iter().copied().fold(f64::NEG_INFINITY, f64::max);
    let exponentials: Vec<_> = attention_scores.iter().map(|attention_score| (attention_score - maximum).exp()).collect();
    let sum: f64 = exponentials.iter().sum();
    let weights: Vec<_> = exponentials.iter().map(|exponential| exponential / sum).collect();

    // Урок 169. Один и тот же вес применяется ко всем координатам значения.
    let context = std::array::from_fn(|coordinate| {
        weights
            .iter()
            .zip(values)
            .map(|(attention_weight, value_vector)| attention_weight * value_vector[coordinate])
            .sum()
    });
    (weights, context)
}

#[test]
fn equal_keys_average_distinct_values() {
    let (weights, context) = attention_for_prefix(&[1000.; 3], &[[1.; 3]; 3], &[[0., 3., 6.], [3., 6., 0.], [6., 0., 3.]]);
    assert_eq!(weights, [1. / 3.; 3]);
    assert_eq!(context, [3.; 3]);
}
