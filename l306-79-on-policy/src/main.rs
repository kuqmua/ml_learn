//! Ответы старой политики
fn main() {
    let behavior = [0.5, 0.5];
    let rewards = [1., 0.];
    for target in [behavior, [0.8, 0.2]] {
        let ratios: [f64; 2] = std::array::from_fn(|action_index| target[action_index] / behavior[action_index]);
        let estimate = (0..2)
            .map(|action_index| behavior[action_index] * ratios[action_index] * rewards[action_index])
            .sum::<f64>();
        println!("Веса {ratios:?}, средняя награда {estimate}");
        assert_eq!(estimate, target[0]);
    }
}
