use l274_64_actor_critic::actor_step;
use l283_68_preference_fine_tuning::train_rewards;
fn main() {
    let rewards = train_rewards([0., 0.], 2.);
    let reference_probability = 0.5;
    let action_probability = 0.75_f64;
    let penalty = 0.2 * (action_probability / reference_probability).ln();
    let adjusted_reward = rewards[0] - penalty;
    let expected_reward = 0.4;
    let reward_above_expectation = adjusted_reward - expected_reward;
    let updated_action_probability = actor_step(action_probability, reward_above_expectation, 1.);
    println!(
        "Ответ «6» → оценка {}, поправка {penalty:.3}, награда {adjusted_reward:.3}, преимущество {reward_above_expectation:.3}",
        rewards[0]
    );
    println!("Политика {action_probability} → {updated_action_probability:.3}, опорная модель {reference_probability}");
    assert!(updated_action_probability > action_probability && updated_action_probability < 1.);
    // У другого ответа отдельное логарифмическое отношение отрицательно.
    // KL получается только после усреднения по обоим исходам текущей политики.
    let other_penalty = 0.2 * ((1. - action_probability) / (1. - reference_probability)).ln();
    let average = action_probability * penalty + (1. - action_probability) * other_penalty;
    println!("Поправки двух ответов {penalty:.4} и {other_penalty:.4}, среднее 0.2 × KL = {average:.4}");
    assert!(other_penalty < 0. && average > 0.);
}
