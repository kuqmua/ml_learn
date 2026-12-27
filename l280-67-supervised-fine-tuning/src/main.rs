use l280_67_supervised_fine_tuning::supervised_step;
fn main() {
    let mut logits = [-1., 0., 0.];
    let training_token_mask = [false, true, true];
    println!("До обучения {logits:?}, маска целей {training_token_mask:?}");
    let before = supervised_step(&mut logits, &training_token_mask, 1.);
    let after = supervised_step(&mut logits, &training_token_mask, 0.);
    println!("Логиты {logits:?}, средняя потеря {before:.3} → {after:.3}");
    assert!(after < before);
}
