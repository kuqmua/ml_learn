use l274_64_actor_critic::actor_step;
fn calculate_target_value(action_reward: f64, next_state_value: Option<f64>) -> f64 {
    action_reward + 0.9 * next_state_value.unwrap_or(0.)
}
fn main() {
    let current_state_value = 0.9;
    let target_value = calculate_target_value(1., Some(1.));
    let estimated_action_advantage = target_value - current_state_value;
    let updated_state_value = current_state_value + 0.1 * estimated_action_advantage;
    let updated_action_probability = actor_step(0.5, estimated_action_advantage, 1.);
    println!(
        "Цель {target_value}, TD-ошибка {estimated_action_advantage:.2}, критик {current_state_value} → {updated_state_value}, вероятность 0.5 → {updated_action_probability:.4}"
    );
    assert!((updated_action_probability - 0.62246).abs() < 1e-5);
    // Та же положительная награда в конце эпизода, но ожидание было выше.
    let terminal_target = calculate_target_value(1., None);
    let disappointment = terminal_target - 2.;
    let reduced_probability = actor_step(0.5, disappointment, 1.);
    println!("Финиш: ожидали 2, получили {terminal_target}, преимущество {disappointment}, вероятность 0.5 → {reduced_probability:.4}");
    assert!(reduced_probability < 0.5);
}
#[test]
fn terminal_ignores_future() {
    assert_eq!(calculate_target_value(1., None), 1.);
}
