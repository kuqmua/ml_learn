//! Вентиль после внимания
fn main() {
    let attention_output = 0.5 * 6. + 0.5 * 10.;
    for gate_input in [-3_f64.ln(), 0.] {
        let attention_output_multiplier = 1. / (1. + (-gate_input).exp());
        let output = attention_output * attention_output_multiplier;
        println!("Смесь {attention_output}, вентиль {attention_output_multiplier:.3}, выход {output:.3}");
        assert!((output - if gate_input == 0. { 4. } else { 2. }).abs() < 1e-10);
    }
}
