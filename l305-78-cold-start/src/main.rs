//! Демонстрации перед RL
fn main() {
    let mut logits = [0.];
    for step in 0..=2 {
        let chance = l300_71_temperature::distribution(&[logits[0], 0.], 1.)[0];
        println!("Шаг {step}, формат {chance:.3}, ожидаем из 10 {:.2}", 10. * chance);
        if step < 2 {
            l280_67_supervised_fine_tuning::supervised_step(&mut logits, &[true], 1.);
        }
    }
    assert!((logits[0] - 0.87754).abs() < 1e-5);
}
