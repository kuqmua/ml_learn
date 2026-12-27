//! Постепенный разгон шага
fn main() {
    let rates = [0, 1, 2, 3].map(|step| l330_69_warmup::warmup(step, 2, 0.1));
    println!("Шаги {rates:?}");
    assert_eq!(rates, [0., 0.05, 0.1, 0.1]);
}
