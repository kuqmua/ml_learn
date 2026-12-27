//! Один признак предсказывает два слоя
fn main() {
    let input = [2_f64, -1.];
    let code = input[0].max(0.);
    let outputs = [0.5, -1.].map(|decoder| decoder * code);
    let measured = [1., -1.5];
    let mean_squared_error = outputs
        .iter()
        .zip(measured)
        .map(|(prediction, target)| (prediction - target).powi(2))
        .sum::<f64>()
        / 2.;
    println!("Код {code}, прогнозы {outputs:?}, измерено {measured:?}, MSE {mean_squared_error}");
    assert_eq!(mean_squared_error, 0.125);
}
