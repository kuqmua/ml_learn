//! Как разделить бюджет
fn main() {
    let mut best = (0., f64::INFINITY);
    for parameters in [1_f64, 2., 4., 8., 16.] {
        let tokens = 16. / parameters;
        let loss = 1. / parameters.sqrt() + 1. / tokens.sqrt();
        println!("Размер {parameters}, токены {tokens}, потеря {loss:.3}");
        if loss < best.1 {
            best = (parameters, loss);
        }
    }
    assert_eq!(best, (4., 1.));
}
