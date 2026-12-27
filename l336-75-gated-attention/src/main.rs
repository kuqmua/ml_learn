//! Вентиль после внимания
fn main() {
    let attention = 0.5 * 6. + 0.5 * 10.;
    for logit in [-3_f64.ln(), 0.] {
        let gate = 1. / (1. + (-logit).exp());
        let output = attention * gate;
        println!("Смесь {attention}, вентиль {gate:.3}, выход {output:.3}");
        assert!((output - if logit == 0. { 4. } else { 2. }).abs() < 1e-10);
    }
}
