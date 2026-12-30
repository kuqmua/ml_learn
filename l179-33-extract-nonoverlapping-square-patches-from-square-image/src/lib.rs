//! Урок 179. Последовательность участков изображения: разбиение на неперекрывающиеся квадраты.

/// Делит квадратное изображение на неперекрывающиеся квадратные патчи.
/// Сторона патча задаётся во время выполнения: число патчей и пикселей в каждом из них
/// зависит от `side`, поэтому результат хранится в векторах.

pub fn extract_square_patches<const IMAGE_SIDE: usize>(image: &[[f64; IMAGE_SIDE]; IMAGE_SIDE], side: usize) -> Result<Vec<Vec<f64>>, &'static str> {
    let height: usize = IMAGE_SIDE;
    if side == 0 || height == 0 || height % side != 0 {
        return Err("изображение должно быть непустым, а положительный размер патча — делить его сторону");
    }
    let mut image_patches: Vec<Vec<f64>> = Vec::new();
    for top in (0..height).step_by(side) {
        for column_start in (0..height).step_by(side) {
            let mut patch: Vec<f64> = Vec::new();
            for row in &image[top..top + side] {
                patch.extend_from_slice(&row[column_start..column_start + side]);
            }
            image_patches.push(patch);
        }
    }
    Ok(image_patches)
}
#[cfg(test)]
mod tests {
    #[test]
    /// Проверяем, что квадратные участки изображения перечисляются строка за строкой.
    fn image_blocks_are_read_row_by_row() {
        let image: [[f64; 6]; 6] = std::array::from_fn(|row| std::array::from_fn(|column| (6 * row + column + 1) as f64));
        let patches = super::extract_square_patches(&image, 3).unwrap();
        assert_eq!(patches.iter().map(|patch| patch[0]).collect::<Vec<_>>(), [1., 4., 19., 22.]);
        assert_eq!(patches[3], [22., 23., 24., 28., 29., 30., 34., 35., 36.]);
        assert_eq!(super::extract_square_patches(&image, 6).unwrap()[0], image.concat());
    }
}
