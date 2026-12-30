//! Мягкая граница логитов
fn main() {
    let logits = [0_f64, 10., 30.];
    let limit = 10.;
    let capped = logits.map(|value| limit * (value / limit).tanh());
    let original = l300_71_temperature::distribution(&logits, 1.);
    let adjusted = l300_71_temperature::distribution(&capped, 1.);
    let clipped = logits.map(|value| value.clamp(-limit, limit));
    let hard = l300_71_temperature::distribution(&clipped, 1.);
    println!(
        "Без ограничения {logits:?}, вероятности [{:.4e}, {:.4e}, {:.10}]",
        original[0], original[1], original[2]
    );
    println!("Жёсткая граница {clipped:?}, вероятности {hard:.5?}");
    println!("Мягкая граница {capped:.3?}, вероятности {adjusted:.5?}");
    assert_eq!(hard[1], hard[2]);
    assert!(adjusted[1] < adjusted[2]);
    assert!(adjusted[2] < original[2]);
    assert!(capped[2] < limit);
}
