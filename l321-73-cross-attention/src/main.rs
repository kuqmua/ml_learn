//! Запрос из другой последовательности
fn main() {
    let keys = [0., 3_f64.ln()];
    let values = [2., 6.];
    for (query, expected) in [(1., 5.), (-1., 3.), (0., 4.), (2., 5.6)] {
        let attention_scores = keys.map(|key| key * query);
        let weights = l300_71_temperature::distribution(&attention_scores, 1.);
        let output = weights.iter().zip(values).map(|(weight, value)| weight * value).sum::<f64>();
        println!("Запрос {query}, оценки {attention_scores:.4?}, веса {weights:.2?}, контекст {output:.2}");
        assert!((output - expected).abs() < 1e-12);
    }
}
