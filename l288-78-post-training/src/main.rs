//! От базовой модели к настройке ответа
fn main() {
    let mut logits = [0.];
    l280_67_supervised_fine_tuning::supervised_step(&mut logits, &[true], 1.);
    println!("После демонстрации {logits:?}");
    let preferred = l283_68_preference_fine_tuning::pair_probability(logits[0], 0.);
    println!("Вероятность предпочтения {preferred:.4}");
    logits[0] += l283_68_preference_fine_tuning::pair_probability(0., logits[0]);
    println!("После парной цели {logits:?}");
    assert!((logits[0] - 0.87754).abs() < 0.00001);
}
