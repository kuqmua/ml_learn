//! Мягкие цели учителя
fn main() {
    let teacher = l300_71_temperature::distribution(&[4_f64.ln(), 0.], 1.);
    for target in [teacher[0], 1.] {
        let change = target - 0.5;
        let updated = l300_71_temperature::distribution(&[change, 0.], 1.);
        println!("Цель {target}, поправка {change:.3}, распределение {updated:.3?}");
        assert!((updated[0] - target).abs() < (0.5 - target).abs());
    }
}
