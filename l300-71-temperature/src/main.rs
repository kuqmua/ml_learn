//! Управление случайностью
fn main() {
    for (temperature, expected) in [(1., 0.75), (0.5, 0.9), (2., 3_f64.sqrt() / (1. + 3_f64.sqrt()))] {
        let probabilities = l300_71_temperature::distribution(&[0., 3_f64.ln()], temperature);
        println!("Температура {temperature} → {probabilities:.3?}");
        assert!((probabilities[1] - expected).abs() < 1e-12);
    }
}
