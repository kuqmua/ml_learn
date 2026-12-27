use l274_64_actor_critic::actor_step;
fn target(reward: f64, next_value: Option<f64>) -> f64 {
    reward + 0.9 * next_value.unwrap_or(0.)
}
fn main() {
    let value = 0.9;
    let expected = target(1., Some(1.));
    let advantage = expected - value;
    let critic = value + 0.1 * advantage;
    let actor = actor_step(0.5, advantage, 1.);
    println!("Цель {expected}, TD-ошибка {advantage:.2}, критик {value} → {critic}, вероятность 0.5 → {actor:.4}");
    assert!((actor - 0.62246).abs() < 1e-5);
}
#[test]
fn terminal_ignores_future() {
    assert_eq!(target(1., None), 1.);
}
