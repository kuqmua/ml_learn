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
            // Сначала нормируем доли: сумма двух значений 1e308 уже не помещается в f64.
            let total = left + right;
            if left == right {
                first.midpoint(second)
            } else if first.is_sign_positive() == second.is_sign_positive() {
                // У одинаковых знаков разность конечна. Начинаем с более весомого значения.
                if left > right {
                    first + (second - first) * (right / total)
                } else {
                    second + (first - second) * (left / total)
                }
            } else {
                first * (left / total) + second * (right / total)
            }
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
    assert_eq!(select_positions(&[1., 1., 1.], 2), [0, 1]);
}
#[test]
fn finite_average_of_large_values() {
    assert_eq!(pool_pairs(&[(1e308, 0.), (1e308, 0.)]), [1e308]);
    assert_eq!(pool_pairs(&[(f64::MAX, 0.), (f64::MAX, 0.1)]), [f64::MAX]);
    let mixed = pool_pairs(&[(1e308, 0.), (-1e308, 3_f64.ln())]);
    assert!((mixed[0] / 1e308 + 0.5).abs() < 1e-14);
}
