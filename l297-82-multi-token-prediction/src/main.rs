//! Несколько горизонтов прогноза
fn main() {
    let tokens = ['А', 'Б', 'В', 'Г'];
    for horizon in 1..=3 {
        let pairs: Vec<_> = tokens.iter().zip(tokens.iter().skip(horizon)).collect();
        println!("Горизонт {horizon}, пары {pairs:?}");
        assert_eq!(pairs.len(), tokens.len() - horizon);
    }
    let near = [0.1, 0.2, 0.3];
    let far = [0.4, 0.6];
    let mean = |losses: &[f64]| losses.iter().sum::<f64>() / losses.len() as f64;
    println!("Ближняя потеря {}, дальняя {}", mean(&near), mean(&far));
}
