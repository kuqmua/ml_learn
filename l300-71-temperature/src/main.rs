//! Управление случайностью
fn main() {
    for temperature in [1., 0.5] {
        let probabilities = l300_71_temperature::distribution(&[0., 3_f64.ln()], temperature);
        println!("Температура {temperature} → {probabilities:.3?}");
        let expected = if temperature == 1. { 0.75 } else { 0.9 };
        assert!((probabilities[1] - expected).abs() < 1e-12);
    }
}
