/// Одна строка состояния, скалярная цель и единичный ключ.
pub fn write<const WIDTH: usize>(state: [f64; WIDTH], key: [f64; WIDTH], target: f64, write_rate: f64) -> [f64; WIDTH] {
    let prediction = state.iter().zip(key).map(|(stored, key_value)| stored * key_value).sum::<f64>();
    std::array::from_fn(|axis| state[axis] + write_rate * (target - prediction) * key[axis])
}
#[test]
fn separate_key() {
    assert_eq!(write([4., 0.], [0., 1.], 6., 1.), [4., 6.]);
}
