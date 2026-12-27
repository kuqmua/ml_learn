use l274_64_actor_critic::actor_step;
use l283_68_preference_fine_tuning::train_rewards;
fn main() {
    let rewards = train_rewards([0., 0.], 2.);
    let reference = 0.5;
    let policy = 0.75_f64;
    let penalty = 0.2 * (policy / reference).ln();
    let reward = rewards[0] - penalty;
    let baseline = 0.4;
    let advantage = reward - baseline;
    let updated = actor_step(policy, advantage, 1.);
    println!(
        "Ответ «6» → оценка {}, поправка {penalty:.3}, награда {reward:.3}, преимущество {advantage:.3}",
        rewards[0]
    );
    println!("Политика {policy} → {updated:.3}, опорная модель {reference}");
    assert!(updated > policy && updated < 1.);
}
