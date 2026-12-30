//! Где нормализовать поток
fn main() {
    let normalize = |input: [f64; 2]| {
        let mean = input.iter().sum::<f64>() / 2.;
        let centered = input.map(|value| value - mean);
        let variance = (centered[0].powi(2) + centered[1].powi(2)) / 2.;
        centered.map(|value| value / (variance + 1e-5).sqrt())
    };
    let branch = |_state: [f64; 2]| [0.; 2];
    for (input, expected) in [([1., 3.], 0.999995), ([11., 13.], 0.999995), ([1., 1.002], 0.301511), ([3., 3.], 0.)] {
        let add = |update: [f64; 2]| [input[0] + update[0], input[1] + update[1]];
        let normalized_before = add(branch(normalize(input)));
        let normalized_after = normalize(add(branch(input)));
        println!("Вход {input:?}: pre-norm {normalized_before:?}, post-norm {normalized_after:.6?}");
        assert_eq!(normalized_before, input);
        assert!((normalized_after[0] + expected).abs() < 5e-7);
        assert!((normalized_after[1] - expected).abs() < 5e-7);
    }
}
