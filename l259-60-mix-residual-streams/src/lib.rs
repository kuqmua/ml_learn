//! Один признак трёх остаточных потоков mHC. Строка матрицы задаёт
//! доли старого потока для трёх новых потоков.
pub fn mix_streams(previous: [f64; 3], mixing: [[f64; 3]; 3], update: f64, gates: [f64; 3]) -> [f64; 3] {
    std::array::from_fn(|destination| {
        let residual: f64 = previous.iter().zip(mixing).map(|(value, row)| value * row[destination]).sum();
        residual + update * gates[destination]
    })
}
#[test]
fn mixing_preserves_sum_without_update() {
    let mixed = mix_streams([2., 6., 4.], [[0.5, 0.25, 0.25], [0.25, 0.5, 0.25], [0.25, 0.25, 0.5]], 0., [1.; 3]);
    assert_eq!(mixed, [3.5, 4.5, 4.]);
    assert_eq!(mixed.iter().sum::<f64>(), 12.);
}
