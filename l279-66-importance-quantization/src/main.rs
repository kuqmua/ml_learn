type Pair = [f64; 2];
fn error(weights: Pair, candidate: Pair, importance: Pair) -> f64 {
    (0..2)
        .map(|feature| importance[feature] * (weights[feature] - candidate[feature]).powi(2))
        .sum()
}
fn main() {
    let calibration = [[3.0_f64, 1.], [-3., 1.]];
    let importance = std::array::from_fn(|feature| calibration.iter().map(|row| row[feature].powi(2)).sum::<f64>() / calibration.len() as f64);
    let weights = [0.4, 0.6];
    let codebook = [[0., 1.], [0.5, 0.]];
    for (factors, winner) in [([1., 1.], 0), (importance, 1)] {
        let losses = codebook.map(|candidate| error(weights, candidate, factors));
        let chosen = usize::from(losses[1] < losses[0]);
        println!("Важность {factors:?}, ошибки {losses:.2?}, выбран {:?}", codebook[chosen]);
        assert_eq!(chosen, winner);
    }
}
