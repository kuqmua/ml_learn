//! Где нормализовать поток
fn main() {
    let normalize = |input: [f64; 2]| {
        let mean = input.iter().sum::<f64>() / 2.;
        let centered = input.map(|value| value - mean);
        let deviation = ((centered[0].powi(2) + centered[1].powi(2)) / 2.).sqrt();
        centered.map(|value| value / deviation.max(1e-8))
    };
    let input = [1., 3.];
    let branch = |_state: [f64; 2]| [0.; 2];
    let add = |update: [f64; 2]| [input[0] + update[0], input[1] + update[1]];
    let pre = add(branch(normalize(input)));
    let post = normalize(add(branch(input)));
    println!("До {pre:?}, после {post:?}");
    assert_eq!(pre, input);
    assert_eq!(post, [-1., 1.]);
}
