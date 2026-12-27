//! Ответы старой политики
fn main() {
    let behavior = [0.5, 0.5];
    let rewards = [1., 0.];
    for target in [behavior, [0.8, 0.2]] {
        let ratios: [f64; 2] = std::array::from_fn(|id| target[id] / behavior[id]);
        let estimate = (0..2).map(|id| behavior[id] * ratios[id] * rewards[id]).sum::<f64>();
        println!("Веса {ratios:?}, средняя награда {estimate}");
        assert_eq!(estimate, target[0]);
    }
}
