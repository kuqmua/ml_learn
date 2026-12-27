//! Куда уходит вес внимания
fn main() {
    let values = [0., 10.];
    for first in [0.9, 0.95] {
        let weights = [first, 1. - first];
        let contributions = [weights[0] * values[0], weights[1] * values[1]];
        let context = contributions.iter().sum::<f64>();
        println!("Веса {weights:.2?}, вклады {contributions:.2?}, сумма {context:.2}, без первой {}", values[1]);
        assert_eq!(contributions[0], 0.);
        assert!(context < values[1]);
    }
}
