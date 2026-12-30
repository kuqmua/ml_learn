//! Преимущество внутри группы
fn main() {
    for rewards in [[1., 0., 1., 0.], [1., 0., 0., 0.], [1.; 4], [0.; 4]] {
        let mean = rewards.iter().sum::<f64>() / rewards.len() as f64;
        let centered = rewards.map(|reward| reward - mean);
        let deviation = (centered.iter().map(|value| value * value).sum::<f64>() / 4.).sqrt();
        let advantages = centered.map(|value| if deviation == 0. { 0. } else { value / deviation });
        println!("Награды {rewards:?}, среднее {mean}, σ {deviation:.4}, преимущества {advantages:.4?}");
        assert!(advantages.iter().sum::<f64>().abs() < 1e-12);
        if deviation == 0. {
            assert_eq!(advantages, [0.; 4]);
        } else {
            let mean_square = advantages.iter().map(|value| value * value).sum::<f64>() / 4.;
            assert!((mean_square - 1.).abs() < 1e-12);
        }
    }
}
