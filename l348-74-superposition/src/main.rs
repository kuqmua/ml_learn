//! Больше признаков, чем координат
fn main() {
    let directions = [[1., 0.], [0., 1.], [0.6, 0.8]];
    for signals in [[1., 0., 0.], [1., 1., 0.], [1., -1., 0.], [0., 0., 1.], [0.6, 0.8, 0.]] {
        let state: [f64; 2] = std::array::from_fn(|axis| directions.iter().zip(signals).map(|(direction, signal)| direction[axis] * signal).sum());
        let readings = directions.map(|direction| direction[0] * state[0] + direction[1] * state[1]);
        println!("Признаки {signals:?} → состояние {state:?} → чтение {readings:?}");
        assert!((readings[2] - (0.6 * signals[0] + 0.8 * signals[1] + signals[2])).abs() < 1e-10);
    }
    println!("Последние два набора дали одно состояние: по нему уже нельзя узнать, был ли включён третий признак.");
}
