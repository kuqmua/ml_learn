//! Упрощённое пространственное объединение 3 × 3. Один признак на патч.
//! Соседние позиции переходят в каналы, усреднения нет.
pub fn merge_patches(rows: &[Vec<f64>]) -> Vec<[f64; 9]> {
    assert!(!rows.is_empty() && rows.len().is_multiple_of(3));
    let width = rows[0].len();
    assert!(width > 0 && width.is_multiple_of(3) && rows.iter().all(|row| row.len() == width));
    let mut merged = Vec::new();
    for block in rows.as_chunks::<3>().0 {
        for column in (0..width).step_by(3) {
            merged.push(std::array::from_fn(|index| block[index / 3][column + index % 3]));
        }
    }
    merged
}
#[test]
fn groups_neighbors_not_flat_chunks() {
    let grid = vec![vec![1., 2., 3., 4., 5., 6.]; 3];
    let result = merge_patches(&grid);
    assert_eq!(result.len(), 2);
    assert_eq!(result[1], [4., 5., 6., 4., 5., 6., 4., 5., 6.]);
}
