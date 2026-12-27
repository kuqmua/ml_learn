/// Модель Брэдли — Терри для двух ответов на один запрос.
pub fn pair_probability(chosen: f64, rejected: f64) -> f64 {
    1. / (1. + (rejected - chosen).exp())
}
/// Спуск по отрицательному логарифму вероятности человеческого выбора.
pub fn train_rewards(mut scores: [f64; 2], learning_rate: f64) -> [f64; 2] {
    let shift = learning_rate * (1. - pair_probability(scores[0], scores[1]));
    scores[0] += shift;
    scores[1] -= shift;
    scores
}
#[test]
fn common_offset_cancels() {
    assert_eq!(pair_probability(2., 1.), pair_probability(3., 2.));
}
