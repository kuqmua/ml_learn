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
        let chosen = (0..losses.len()).min_by(|&left, &right| losses[left].total_cmp(&losses[right])).unwrap();
        println!("Важность {factors:?}, ошибки {losses:.2?}, выбран {:?}", codebook[chosen]);
        // На другом наборе сравниваем уже выходы. Противоположные знаки гасят перекрёстный член.
        let evaluation = [[3., -1., 0.], [-3., -1., 0.]];
        let output_errors = evaluation.map(|input| {
            let difference = (0..3).map(|axis| (weights[axis] - codebook[chosen][axis]) * input[axis]).sum::<f64>();
            difference.powi(2)
        });
        let output_mse = output_errors.iter().sum::<f64>() / evaluation.len() as f64;
        println!("Квадраты ошибок выхода {output_errors:.3?}, среднее {output_mse:.3}");
        assert!((output_mse - if chosen == 0 { 1.6 } else { 0.45 }).abs() < 1e-12);
        assert_eq!(chosen, winner);
    }
}
