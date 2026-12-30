//! Как измерить перекос маршрутов
fn main() {
    // В третьей группе меняем экспертов местами: перекос тот же, его направление другое.
    for probabilities in [[0.9, 0.8, 0.7, 0.2], [0.9, 0.7, 0.3, 0.1], [0.1, 0.2, 0.3, 0.8]] {
        let fraction = probabilities.iter().filter(|&&chance| chance > 0.5).count() as f64 / 4.;
        let mean = probabilities.iter().sum::<f64>() / 4.;
        let loss = 2. * (fraction * mean + (1. - fraction) * (1. - mean));
        println!("Доля {fraction}, среднее {mean}, штраф {loss}");
        assert!((loss - if fraction == 0.5 { 1. } else { 1.15 }).abs() < 1e-10);
    }
}
