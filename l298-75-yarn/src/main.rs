//! Расширение диапазона RoPE
fn main() {
    let frequencies = [1., 0.1, 0.01];
    let retained = [1., 0.5, 0.];
    let angles: [f64; 3] = std::array::from_fn(|index| {
        let original = frequencies[index];
        let share = retained[index];
        4. * (original * share + original / 4. * (1. - share))
    });
    println!("Частоты {frequencies:?} → углы {angles:?}");
    assert_eq!(angles, [4., 0.25, 0.01]);
}
