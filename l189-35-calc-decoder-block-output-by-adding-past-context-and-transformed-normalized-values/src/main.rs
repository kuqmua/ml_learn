// Урок 189. Собирать блок из нормализации, внимания к прошлому и добавочных преобразований.
// Меняем последнюю позицию и проверяем, что её выход меняется, а предшествующие выходы остаются
// прежними.

use l187_35_calc_past_context_by_summing_current_and_past_values_weighted_by_query_key_matches::causal_context;

fn normalize_coordinates(input_value: [f64; 3]) -> [f64; 3] {
    let mean = input_value.iter().sum::<f64>() / 3.;
    let variance = input_value.iter().map(|x| (x - mean).powi(2)).sum::<f64>() / 3.;
    input_value.map(|x| (x - mean) / (variance + 1e-5).sqrt())
}
/// Учебный блок декодера: нормализуем вход, прибавляем причинный контекст, снова нормализуем и прибавляем 0.2·max(0, x).
fn decoder_block_output(input: &[[f64; 3]; 3]) -> [[f64; 3]; 3] {
    let normalized: [[f64; 3]; 3] = input.map(normalize_coordinates);
    let attention: [[f64; 3]; 3] = causal_context(&normalized, &normalized, &normalized)
        .unwrap()
        .try_into()
        .expect("ожидался один вектор внимания на каждую позицию");
    std::array::from_fn(|index| {
        let original = input[index];
        let context = attention[index];
        let input_plus_transformed_value: [f64; 3] = std::array::from_fn(|j| original[j] + context[j]);
        let scaled_values: [f64; 3] = normalize_coordinates(input_plus_transformed_value);
        std::array::from_fn(|j| input_plus_transformed_value[j] + 0.2 * scaled_values[j].max(0.))
    })
}
fn main() {
    let states: [[f64; 3]; 3] = [[1.0, 0.0, 0.5], [0.0, 1.0, 0.5], [1.0, 1.0, 0.5]];

    assert!(decoder_block_output(&states,).iter().flatten().all(|value| value.is_finite()));

    let original = decoder_block_output(&states);
    let changed = decoder_block_output(&[states[0], states[1], [-10.0, 10.0, 0.5]]);
    println!("Вход={states:?}; выход блока={original:?}");
    assert_eq!(original[..2], changed[..2]);
    assert_ne!(original[2], changed[2]);
}

// Чему учит этот урок:
// Учимся собирать блок из нормализации, внимания к прошлому и добавочных преобразований.
// Меняем последнюю позицию и проверяем, что её выход меняется, а предшествующие выходы остаются
// прежними.
