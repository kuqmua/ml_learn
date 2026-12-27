//! Успех среди нескольких попыток
fn main() {
    let passed = l311_72_pass_at_k::pass_at(10, 2, 1);
    let pair = l311_72_pass_at_k::pass_at(10, 2, 2);
    println!("Одна попытка {passed:.3}, две {pair:.3}");
    assert!((pair - 17. / 45.).abs() < 1e-12);
}
