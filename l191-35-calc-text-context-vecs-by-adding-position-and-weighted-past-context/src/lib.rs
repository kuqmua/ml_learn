//! Урок 191. Контекстные векторы текста: сложение вектора токена, позиции и прошлого контекста.

/// Возвращает состояния после причинного внимания и прибавление входа.
// Единицу текста, которую модель обрабатывает как одно целое, называют token.
/// Скрытые состояния учебного декодера: берём векторы по номерам токенов, добавляем позицию и взвешенный контекст без будущих позиций.
/// Возвращает по одному состоянию на каждый идентификатор текста; длина текста переменна.
use l187_35_calc_past_context_by_summing_current_and_past_values_weighted_by_query_key_matches::causal_context;

pub fn text_context_vectors(text_unit_identifiers: &[usize]) -> Vec<[f64; 3]> {
    let dense_numeric_representation: [[f64; 3]; 3] = [[1., 0., 0.], [0., 1., 0.], [0.5, 0.5, 1.]];
    let states: Vec<[f64; 3]> = text_unit_identifiers
        .iter()
        .enumerate()
        .map(|(position, &item_identifier)| {
            [
                dense_numeric_representation[item_identifier][0] + position as f64 * 0.1,
                dense_numeric_representation[item_identifier][1],
                dense_numeric_representation[item_identifier][2],
            ]
        })
        .collect();
    if states.is_empty() {
        return Vec::new();
    }

    states
        .iter()
        .zip(&causal_context(&states, &states, &states).unwrap())
        .map(|(&state, &attended)| std::array::from_fn(|axis| state[axis] + attended[axis]))
        .collect()
}
