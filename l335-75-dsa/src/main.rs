//! Откуда берутся оценки индексатора
fn main() {
    let queries = [1_f64, -1.];
    let weights = [0.75, 0.25];
    let attention_scores = [-1., 1., 2.].map(|key| queries.iter().zip(weights).map(|(query, weight)| weight * (query * key).max(0.)).sum::<f64>());
    let selected = l257_60_compress_and_select_memory::select_positions(&attention_scores, 2);
    println!("Оценки {attention_scores:?}, выбраны {selected:?}");
    assert_eq!(attention_scores, [0.25, 0.75, 1.5]);
    assert_eq!(selected, [2, 1]);
}
