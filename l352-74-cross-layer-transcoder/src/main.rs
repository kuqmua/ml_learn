//! Один признак предсказывает два слоя
fn main() {
    let input = [2_f64, -1.];
    let code = input[0].max(0.);
    let outputs = [0.5, -1.].map(|decoder| decoder * code);
    let measured = [1., -1.5];
    let mse = outputs
        .iter()
        .zip(measured)
        .map(|(prediction, target)| (prediction - target).powi(2))
        .sum::<f64>()
        / 2.;
    println!("Код {code}, прогнозы {outputs:?}, измерено {measured:?}, MSE {mse}");
    assert_eq!(mse, 0.125);
}
