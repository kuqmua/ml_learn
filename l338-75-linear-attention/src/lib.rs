/// Одна строка состояния, скалярная цель и единичный ключ.
pub fn write(state: [f64; 2], key: [f64; 2], target: f64, write_rate: f64) -> [f64; 2] {
    let prediction = state[0] * key[0] + state[1] * key[1];
    std::array::from_fn(|axis| state[axis] + write_rate * (target - prediction) * key[axis])
}
#[test]
fn separate_key() {
    assert_eq!(write([4., 0.], [0., 1.], 6., 1.), [4., 6.]);
}
