//! Запрос из другой последовательности
fn main() {
    let keys = [0., 3_f64.ln()];
    let values = [2., 6.];
    for query in [1., -1.] {
        let attention_scores = keys.map(|key| key * query);
        let weights = l300_71_temperature::distribution(&attention_scores, 1.);
        let output = weights.iter().zip(values).map(|(weight, value)| weight * value).sum::<f64>();
        println!("Запрос {query}, веса {weights:.2?}, контекст {output}");
        assert!((output - (4. + query)).abs() < 1e-12);
    }
}
