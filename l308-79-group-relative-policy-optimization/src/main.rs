//! Преимущество внутри группы
fn main() {
    for rewards in [[1., 0., 1., 0.], [1.; 4]] {
        let mean = rewards.iter().sum::<f64>() / rewards.len() as f64;
        let centered = rewards.map(|reward| reward - mean);
        let deviation = (centered.iter().map(|value| value * value).sum::<f64>() / 4.).sqrt();
        let advantages = centered.map(|value| if deviation == 0. { 0. } else { value / deviation });
        println!("Награды {rewards:?}, среднее {mean}, σ {deviation}, преимущества {advantages:?}");
        assert_eq!(advantages.iter().sum::<f64>(), 0.);
        assert_eq!(advantages[0], if deviation == 0. { 0. } else { 1. });
    }
}
