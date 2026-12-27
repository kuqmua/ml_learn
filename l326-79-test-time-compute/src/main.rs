//! Бюджет на один ответ
fn main() {
    let budget = 12;
    for (length, correct) in [(4, 2), (6, 3), (12, 4)] {
        let attempts = budget / length;
        let chance = l311_72_pass_at_k::pass_at(10, correct, attempts);
        println!("Длина {length}, попыток {attempts}, шанс {chance:.3}");
        assert!(length * attempts <= budget);
        if length == 4 {
            assert!((chance - 8. / 15.).abs() < 1e-10);
        }
    }
}
