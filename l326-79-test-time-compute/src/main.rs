//! Бюджет на один ответ
fn main() {
    let budget = 12;
    for (length, correct) in [(4, 2), (6, 3), (12, 4)] {
        let attempts = budget / length;
        let chance = l311_72_pass_at_k::pass_at(10, correct, attempts);
        println!(
            "Длина {length}, попыток {attempts}, остаток {}, успехов в архиве {correct}/10, шанс {chance:.3}",
            budget % length
        );
        assert!(length * attempts <= budget);
        if length == 4 {
            assert!((chance - 8. / 15.).abs() < 1e-10);
        }
    }
    println!(
        "Для длины 5 доступно {} попытки, остаток {}. Без архива ответов этой длины шанс неизвестен.",
        budget / 5,
        budget % 5
    );
}
