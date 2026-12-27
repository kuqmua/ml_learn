//! Отношение двух распределений
fn main() {
    let policy = [0.75, 0.25];
    let reference = [0.5, 0.5];
    for (current, base) in [(policy, reference), (reference, policy)] {
        let terms: [f64; 2] = std::array::from_fn(|index| current[index] * f64::ln(current[index] / base[index]));
        let divergence = terms.iter().sum::<f64>();
        println!("Вклады {terms:.4?}, KL {divergence:.4}");
        assert!(terms.iter().any(|term| *term < 0.));
        assert!(divergence > 0.);
    }
}
