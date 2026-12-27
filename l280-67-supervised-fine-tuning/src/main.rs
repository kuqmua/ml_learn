use l280_67_supervised_fine_tuning::supervised_step;
fn main() {
    let mut logits = [-1., 0., 0.];
    let mask = [false, true, true];
    println!("До обучения {logits:?}, маска целей {mask:?}");
    let before = supervised_step(&mut logits, &mask, 1.);
    let after = supervised_step(&mut logits, &mask, 0.);
    println!("Логиты {logits:?}, средняя потеря {before:.3} → {after:.3}");
    assert!(after < before);
}
