//! Подробные фрагменты изображения
fn main() {
    let pixels = [1, 2, 3, 4, 5, 6];
    let overview: Vec<_> = pixels
        .as_chunks::<3>()
        .0
        .iter()
        .map(|chunk| f64::from(chunk.iter().sum::<i32>()) / 3.)
        .collect();
    let crops: Vec<_> = pixels.as_chunks::<2>().0.iter().collect();
    let count = overview.len() + crops.iter().map(|crop| crop.len()).sum::<usize>();
    println!("Общий вид {overview:?}, фрагменты {crops:?}, позиций {count}");
    assert_eq!(overview, [2., 5.]);
    assert_eq!(count, 8);
}
