use l274_64_actor_critic::actor_step;
fn verify(answer: &str) -> f64 {
    if answer.trim().parse::<i32>() == Ok(2 + 3 + 4) { 1. } else { 0. }
}
fn main() {
    for answer in ["9", "8", "9 или 8"] {
        let reward = verify(answer);
        let advantage = reward - 0.5;
        let updated = actor_step(0.5, advantage, 1.);
        println!("Выбран ответ «{answer}», награда {reward}, преимущество {advantage}, вероятность выбранного ответа 0.5 → {updated:.3}");
        assert_eq!(updated > 0.5, answer == "9");
    }
}
#[test]
fn rejects_partial_match() {
    assert_eq!(verify("19"), 0.);
    assert_eq!(verify(" 9\n"), 1.);
}
