/// Один шаг подъёма по log π(выбранное действие) с фиксированной оценкой преимущества.
pub fn actor_step(probability: f64, advantage: f64, rate: f64) -> f64 {
    assert!(probability > 0. && probability < 1.);
    let logit = (probability / (1. - probability)).ln();
    let updated = logit + rate * advantage * (1. - probability);
    1. / (1. + (-updated).exp())
}
#[test]
fn negative_advantage_discourages_action() {
    assert!(actor_step(0.5, -1., 1.) < 0.5);
}
