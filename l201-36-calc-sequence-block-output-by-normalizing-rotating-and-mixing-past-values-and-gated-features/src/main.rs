// Урок 36.8. Выход блока последовательности: масштабирование, повороты, общий контекст и управляемые ветви.
// Зачем здесь эта тема: После изучения частей современного decoder нужно увидеть их порядок и
//   совместимость форм.
// Почему код устроен так: Собираем RMSNorm, RoPE, GQA и SwiGLU в один маленький блок с причинным
//   вниманием.
// Представь: Знакомые части блока соединяются в одном порядке: нормировка, внимание и
//   преобразование токена.
// Собираем pre-RMSNorm, QK-Norm, RoPE, GQA, прибавление входа и SwiGLU без реальных весов Qwen.

// Во всех вызовах RMSNorm в блоке ε=10⁻⁶ защищает от нулевого среднего квадрата координат.
/// Учебный блок по мотивам Qwen: RMSNorm, поворот координат по позиции, два набора весов внимания с общими ключами и значениями, затем SwiGLU с прибавлением входа.
use l186_35_calc_softmax_probability_weights_by_exponentiating_shifted_scores_then_dividing_by_sum::softmax_probabilities;
use l194_36_normalize_vec_scale_by_dividing_coords_by_root_mean_square_then_applying_weights::root_mean_square_normalization;
use l195_36_rotate_vec_coord_pair_by_token_position::rotate_coordinate_pair;
use l198_36_calc_gated_layer_output_as_silu_gate_times_up_value::gated_layer_output;

// Для RoPE поворачиваем каждую пару координат, не смешивая соседние пары.
fn rotate(input: [f64; 4], position: usize) -> [f64; 4] {
    let fast = rotate_coordinate_pair([input[0], input[1]], position, 0.1);
    let slow = rotate_coordinate_pair([input[2], input[3]], position, 0.01);
    [fast[0], fast[1], slow[0], slow[1]]
}
fn sequence_block_output<const POSITIONS: usize>(states: &[[f64; 4]; POSITIONS]) -> [[f64; 4]; POSITIONS] {
    let normalize = |row: &[f64; 4]| root_mean_square_normalization(row, &[1.; 4], 1e-6).unwrap();
    let scaled_states = states.map(|row| normalize(&row));
    let keys: [[f64; 4]; POSITIONS] = std::array::from_fn(|position| rotate(normalize(&scaled_states[position]), position));
    std::array::from_fn(|index| {
        let mut context = [0.; 4];
        let first_query = scaled_states[index];
        // Вторая голова поворачивает каждую пару на четверть оборота по часовой стрелке.
        let second_query = [first_query[1], -first_query[0], first_query[3], -first_query[2]];
        for raw_query in [first_query, second_query] {
            let query = rotate(normalize(&raw_query), index);
            let scores: Vec<_> = keys[..=index]
                .iter()
                .map(|key| query.iter().zip(key).map(|(query_value, key_value)| query_value * key_value).sum::<f64>() / 4.0_f64.sqrt())
                .collect();
            for (past, weight) in softmax_probabilities(&scores).into_iter().enumerate() {
                for axis in 0..4 {
                    context[axis] += 0.5 * weight * scaled_states[past][axis];
                }
            }
        }
        let residual = std::array::from_fn(|axis| states[index][axis] + context[axis]);
        let input = normalize(&residual);
        // Смена младшего бита выбирает соседа в той же паре: 0 ↔ 1 и 2 ↔ 3.
        std::array::from_fn(|axis| residual[axis] + 0.1 * gated_layer_output(input[axis], input[axis ^ 1]))
    })
}
fn main() {
    let states = [[1., 0., 0., 1.], [0., 1., 1., 0.], [1., 1., 0., 1.]];
    let outputs = sequence_block_output(&states);
    println!("Контекстные представления всех позиций {outputs:.4?}");
    let first = sequence_block_output(&[states[0]]);
    let first_two = sequence_block_output(&[states[0], states[1]]);
    assert_eq!(first, outputs[..1]);
    assert_eq!(first_two, outputs[..2]);
}
