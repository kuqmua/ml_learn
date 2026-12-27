//! Убывание шага по косинусу
fn main() {
    let peak = l330_69_warmup::warmup(2, 2, 0.1);
    for step in 0..=5 {
        let phase = f64::from(step.min(4)) / 4.;
        let rate = 0.02 + (peak - 0.02) * (1. + (phase * std::f64::consts::PI).cos()) / 2.;
        println!("Интервал {step}, доля {phase}, шаг {rate:.5}");
        if step >= 4 {
            assert_eq!(rate, 0.02);
        }
    }
}
