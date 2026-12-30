//! Оставляем фиксированное число токенов
fn main() {
    for (probabilities, expected) in [([0.6, 0.3, 0.1], 1), ([0.85, 0.1, 0.05], 0)] {
        let (position, normalized) = l324_71_top_k_sampling::sample(&probabilities, 2, 0.75);
        println!("Доли {probabilities:?}, top-k=2 → {normalized:.3?}, проба 0.75 → позиция {position}");
        assert_eq!(position, expected);
    }
}
