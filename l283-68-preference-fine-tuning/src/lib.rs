/// Модель Брэдли — Терри для двух ответов на один запрос.
pub fn pair_probability(chosen: f64, rejected: f64) -> f64 {
    let tail = (-(chosen - rejected).abs()).exp();
    if chosen >= rejected { 1. / (1. + tail) } else { tail / (1. + tail) }
}
/// −ln σ(chosen − rejected), без логарифма округлённой вероятности.
pub fn pair_loss(chosen: f64, rejected: f64) -> f64 {
    let gap = rejected - chosen;
    gap.max(0.) + (-gap.abs()).exp().ln_1p()
}
/// Спуск по отрицательному логарифму вероятности человеческого выбора.
pub fn train_rewards(mut scores: [f64; 2], learning_rate: f64) -> [f64; 2] {
    // Вероятность обратного порядка равна 1 − p даже там, где p округлилась до 1.
    let shift = learning_rate * pair_probability(scores[1], scores[0]);
    scores[0] += shift;
    scores[1] -= shift;
    scores
}
#[test]
fn common_offset_cancels() {
    assert_eq!(pair_probability(2., 1.), pair_probability(3., 2.));
}
#[test]
fn loss_and_reversed_probability_keep_the_tail() {
    assert_eq!(pair_loss(-1000., 0.), 1000.);
    assert!(pair_loss(40., 0.) > 0.);
    assert!(pair_probability(-720., 0.) > 0.);
    assert!(train_rewards([40., 0.], 1.)[1] < 0.);
}
