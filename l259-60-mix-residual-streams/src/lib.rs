//! Один признак двух остаточных потоков mHC. Строка матрицы задаёт
//! доли старого потока для двух новых потоков.
pub fn mix_streams(previous: [f64; 2], mixing: [[f64; 2]; 2], update: f64, gates: [f64; 2]) -> [f64; 2] {
    std::array::from_fn(|destination| {
        let residual: f64 = previous.iter().zip(mixing).map(|(value, row)| value * row[destination]).sum();
        residual + update * gates[destination]
    })
}
#[test]
fn mixing_preserves_sum_without_update() {
    let mixed = mix_streams([2., 6.], [[0.75, 0.25], [0.25, 0.75]], 0., [1., 1.]);
    assert_eq!(mixed, [3., 5.]);
    assert_eq!(mixed.iter().sum::<f64>(), 8.);
}
