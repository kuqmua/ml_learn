use l283_68_preference_fine_tuning::{pair_loss, pair_probability, train_rewards};
fn main() {
    println!("Удвой 3. Человек предпочёл «6» ответу «5».");
    let before = [0.; 2];
    let after = train_rewards(before, 2.);
    for [chosen, rejected] in [before, after] {
        let probability = pair_probability(chosen, rejected);
        println!(
            "Оценки {chosen}, {rejected} → вероятность предпочтения {probability:.3}, потеря {:.3}",
            pair_loss(chosen, rejected)
        );
    }
    assert_eq!(after, [1., -1.]);
    for gap in [-1000., 40.] {
        println!("Разрыв {gap}, вероятность {}, потеря {:.6e}", pair_probability(gap, 0.), pair_loss(gap, 0.));
    }
}
