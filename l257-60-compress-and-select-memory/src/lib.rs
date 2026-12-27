//! Один канал компрессора. Полные пары объединяем через softmax по двум позициям.
//! Передаём весь префикс. Последний одиночный токен войдёт в пару на следующем шаге.
pub fn pool_pairs(tokens: &[(f64, f64)]) -> Vec<f64> {
    tokens
        .as_chunks::<2>()
        .0
        .iter()
        .map(|pair| {
            let (first, left_score) = pair[0];
            let (second, right_score) = pair[1];
            let maximum = left_score.max(right_score);
            let left = (left_score - maximum).exp();
            let right = (right_score - maximum).exp();
            (first * left + second * right) / (left + right)
        })
        .collect()
}
/// Оценки индексатора уже вычислены. Возвращаем номера доступных записей.
pub fn select_positions(scores: &[f64], limit: usize) -> Vec<usize> {
    let mut indices: Vec<_> = (0..scores.len()).collect();
    indices.sort_by(|&left, &right| scores[right].total_cmp(&scores[left]));
    indices.truncate(limit);
    indices
}
#[test]
fn incomplete_pair_waits() {
    assert_eq!(pool_pairs(&[(2., 1000.), (6., 1000.), (9., 1.)]), [4.]);
    assert!(pool_pairs(&[(1., 0.)]).is_empty());
    assert_eq!(select_positions(&[0.1, 0.9, 0.3], 2), [1, 2]);
}
