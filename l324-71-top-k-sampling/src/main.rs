//! Оставляем фиксированное число токенов
fn main() {
    let (rank, weights) = l324_71_top_k_sampling::sample(&[0.6, 0.3, 0.1], 2, 0.75);
    println!("Новые веса {weights:.3?}, позиция {rank}");
    assert_eq!(rank, 1);
}
