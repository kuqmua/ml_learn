// Урок 189. Собирать блок из нормализации, внимания к прошлому и добавочных преобразований.
// Меняем последнюю позицию и проверяем, что её выход меняется, а предшествующие выходы остаются
// прежними.

use l187_35_calc_past_context_by_summing_current_and_past_values_weighted_by_query_key_matches::causal_context;

fn normalize_coordinates(input_value: [f64; 2]) -> [f64; 2] {
    let coordinate_average: f64 = (input_value[0] + input_value[1]) / 2.0;
    let variance: f64 = ((input_value[0] - coordinate_average).powi(2) + (input_value[1] - coordinate_average).powi(2)) / 2.0;
    [
        (input_value[0] - coordinate_average) / (variance + 1e-5).sqrt(),
        (input_value[1] - coordinate_average) / (variance + 1e-5).sqrt(),
    ]
}
/// Учебный блок декодера: нормализуем вход, прибавляем причинный контекст, снова нормализуем и прибавляем 0.2·max(0, x).
fn decoder_block_output(input: &[[f64; 2]; 3]) -> [[f64; 2]; 3] {
    let normalized: [[f64; 2]; 3] = input.map(normalize_coordinates);
    let attention: [[f64; 2]; 3] = causal_context(&normalized, &normalized, &normalized)
        .unwrap()
        .try_into()
        .expect("ожидался один вектор внимания на каждую позицию");
    std::array::from_fn(|index| {
        let original = input[index];
        let context = attention[index];
        let input_plus_transformed_value: [f64; 2] = [original[0] + context[0], original[1] + context[1]];
        let scaled_values: [f64; 2] = normalize_coordinates(input_plus_transformed_value);
        [
            input_plus_transformed_value[0] + 0.2 * scaled_values[0].max(0.0),
            input_plus_transformed_value[1] + 0.2 * scaled_values[1].max(0.0),
        ]
    })
}
fn main() {
    let states: [[f64; 2]; 3] = [[1.0, 0.0], [0.0, 1.0], [1.0, 1.0]];

    assert!(decoder_block_output(&states,).iter().flatten().all(|value| value.is_finite()));

    let original = decoder_block_output(&states);
    let changed = decoder_block_output(&[states[0], states[1], [-10.0, 10.0]]);
    println!("Вход={states:?}; выход блока={original:?}");
    assert_eq!(original[..2], changed[..2]);
    assert_ne!(original[2], changed[2]);
}

// Чему учит этот урок:
// Учимся собирать блок из нормализации, внимания к прошлому и добавочных преобразований.
// Меняем последнюю позицию и проверяем, что её выход меняется, а предшествующие выходы остаются
// прежними.
