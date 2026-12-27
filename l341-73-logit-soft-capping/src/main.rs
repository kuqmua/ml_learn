//! Мягкая граница логитов
fn main() {
    let logits = [0_f64, 10., 30.];
    let limit = 10.;
    let capped = logits.map(|value| limit * (value / limit).tanh());
    let original = l300_71_temperature::distribution(&logits, 1.);
    let adjusted = l300_71_temperature::distribution(&capped, 1.);
    println!("После ограничения {capped:.3?}, шансы {original:.5?} → {adjusted:.5?}");
    assert!(adjusted[2] < original[2]);
    assert!(capped[2] < limit);
}
