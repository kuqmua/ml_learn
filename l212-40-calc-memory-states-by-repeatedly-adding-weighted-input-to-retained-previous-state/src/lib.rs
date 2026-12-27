//! Урок 212. Последовательность состояний памяти: прибавление взвешенного входа к сохранённой доле прошлого состояния.

/// Линейная рекуррентная модель состояния h_t = a*h_(t-1) + b*x_t.
// Долю (fraction) предыдущего состояния, сохраняемую на следующем шаге, называют retention.
/// Линейная рекуррентная модель: h = доля_памяти·h_previous + вес_входа·x; начальное состояние нулевое.

pub fn memory_with_decay<const STEP_COUNT: usize>(input_sequence: &[f64; STEP_COUNT], previous_state_share_kept: f64, input_weight: f64) -> [f64; STEP_COUNT] {
    let mut state: f64 = 0.0;
    std::array::from_fn(|index| {
        let value = input_sequence[index];
        state = previous_state_share_kept * state + input_weight * value;
        state
    })
}
