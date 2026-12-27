use l262_60_merge_image_patches::merge_patches;
// Урок 60.8. Патчи уже обработаны ViT. Показываем смену формы до проектора.
fn main() {
    let grid: Vec<Vec<_>> = (0..3).map(|row| (1..=6).map(|column| (row * 6 + column) as f64).collect()).collect();
    let merged = merge_patches(&grid);
    println!("Сетка {grid:?} → две позиции по девять признаков {merged:?}");
    println!("В полной модели 9 × 1024 признаков переходят через проектор в 5120.");
}
