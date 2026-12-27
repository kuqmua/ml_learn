pub const POINTS: [f32; 4] = [0., 3., 5.1, 10.];
/// Полный перебор внутри выбранного набора кандидатов.
pub fn rank(points: &[f32], query: f32, ids: impl IntoIterator<Item = usize>) -> Vec<(usize, f32)> {
    let mut scores: Vec<_> = ids.into_iter().map(|id| (id, (query - points[id]).powi(2))).collect();
    scores.sort_by(|left, right| left.1.total_cmp(&right.1).then(left.0.cmp(&right.0)));
    scores
}
