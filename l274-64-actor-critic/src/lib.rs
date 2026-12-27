/// Один шаг подъёма по log π(выбранное действие) с фиксированной оценкой преимущества.
pub fn actor_step(action_probability: f64, estimated_action_advantage: f64, learning_rate: f64) -> f64 {
    assert!(action_probability > 0. && action_probability < 1.);
    let logit = (action_probability / (1. - action_probability)).ln();
    let updated_logit = logit + learning_rate * estimated_action_advantage * (1. - action_probability);
    1. / (1. + (-updated_logit).exp())
}
#[test]
fn negative_advantage_discourages_action() {
    assert!(actor_step(0.5, -1., 1.) < 0.5);
}
