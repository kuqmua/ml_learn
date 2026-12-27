use l274_64_actor_critic::actor_step;
fn verify(answer: &str) -> f64 {
    if answer.trim().parse::<i32>() == Ok(2 + 3 + 4) { 1. } else { 0. }
}
fn main() {
    for answer in ["9", "8", "9 или 8"] {
        let answer_reward = verify(answer);
        let reward_above_expectation = answer_reward - 0.5;
        let updated_answer_probability = actor_step(0.5, reward_above_expectation, 1.);
        println!(
            "Выбран ответ «{answer}», награда {answer_reward}, преимущество {reward_above_expectation}, вероятность выбранного ответа 0.5 → {updated_answer_probability:.3}"
        );
        assert_eq!(updated_answer_probability > 0.5, answer == "9");
    }
}
#[test]
fn rejects_partial_match() {
    assert_eq!(verify("19"), 0.);
    assert_eq!(verify(" 9\n"), 1.);
}
