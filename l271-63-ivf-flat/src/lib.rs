pub const POINTS: [f32; 4] = [0., 3., 5.1, 10.];
/// Полный перебор внутри выбранного набора кандидатов.
pub fn rank(points: &[f32], query: f32, point_indices: impl IntoIterator<Item = usize>) -> Vec<(usize, f32)> {
    let mut scores: Vec<_> = point_indices
        .into_iter()
        .map(|point_index| (point_index, (query - points[point_index]).powi(2)))
        .collect();
    scores.sort_by(|left, right| left.1.total_cmp(&right.1).then(left.0.cmp(&right.0)));
    scores
}
