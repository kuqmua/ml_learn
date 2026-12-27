//! Убывание шага по косинусу
fn main() {
    let maximum_learning_rate = l330_69_warmup::warmup(2, 2, 0.1);
    for step in 0..=5 {
        let phase = f64::from(step.min(4)) / 4.;
        let learning_rate = 0.02 + (maximum_learning_rate - 0.02) * (1. + (phase * std::f64::consts::PI).cos()) / 2.;
        println!("Интервал {step}, доля {phase}, шаг {learning_rate:.5}");
        if step >= 4 {
            assert_eq!(learning_rate, 0.02);
        }
    }
}
