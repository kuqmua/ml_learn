//! Оставляем фиксированное число токенов
fn main() {
    let (position_in_sorted_tokens, normalized_probabilities) = l324_71_top_k_sampling::sample(&[0.6, 0.3, 0.1], 2, 0.75);
    println!("Новые веса {normalized_probabilities:.3?}, позиция {position_in_sorted_tokens}");
    assert_eq!(position_in_sorted_tokens, 1);
}
