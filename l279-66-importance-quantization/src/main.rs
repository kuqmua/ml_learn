type Vector = [f64; 3];
fn error(weights: Vector, candidate: Vector, importance: Vector) -> f64 {
    (0..3)
        .map(|feature| importance[feature] * (weights[feature] - candidate[feature]).powi(2))
        .sum()
}
fn main() {
    let calibration = [[3.0_f64, 1., 1.], [-3., 1., 0.], [3., 1., -1.]];
    let importance = std::array::from_fn(|feature| calibration.iter().map(|row| row[feature].powi(2)).sum::<f64>() / calibration.len() as f64);
    let weights = [0.4, 0.6, 0.2];
    let codebook = [[0., 1., 0.2], [0.5, 0., 0.2], [1., 1., 1.]];
    for (factors, winner) in [([1.; 3], 0), (importance, 1)] {
        let losses = codebook.map(|candidate| error(weights, candidate, factors));
        let chosen = (0..losses.len()).min_by(|&i, &j| losses[i].total_cmp(&losses[j])).unwrap();
        println!("Важность {factors:?}, ошибки {losses:.2?}, выбран {:?}", codebook[chosen]);
        assert_eq!(chosen, winner);
    }
}
