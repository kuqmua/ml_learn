use l274_64_actor_critic::actor_step;
fn verify(answer: &str) -> f64 {
    if answer.trim().parse::<i32>() == Ok(2 + 3 + 4) { 1. } else { 0. }
}
fn main() {
    for answer in ["9", "8", "19", "9 или 8"] {
        let answer_reward = verify(answer);
        let reward_above_expectation = answer_reward - 0.5;
        let updated_answer_probability = actor_step(0.5, reward_above_expectation, 1.);
        println!(
            "Выбран ответ «{answer}», награда {answer_reward}, преимущество {reward_above_expectation}, вероятность выбранного ответа 0.5 → {updated_answer_probability:.3}"
        );
        assert_eq!(updated_answer_probability > 0.5, answer == "9");
    }
    // Протокол с отдельным полем ответа не оценивает качество пояснения.
    for explanation in ["2 + 3 = 5, 5 + 4 = 9", "2 + 3 = 6, 6 + 4 = 9"] {
        println!("Пояснение: {explanation}. Ответ: 9. Награда за поле ответа: {}", verify("9"));
    }
}
#[test]
fn rejects_partial_match() {
    assert_eq!(verify("19"), 0.);
    assert_eq!(verify(" 9\n"), 1.);
}
