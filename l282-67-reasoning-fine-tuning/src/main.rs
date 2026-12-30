use l280_67_supervised_fine_tuning::supervised_step;
fn main() {
    let targets = ["2+3+4", "2+3=5", "5+4=9", "9"];
    println!("Условные фрагменты {targets:?}");
    for training_token_mask in [[false, false, false, true], [false, true, true, true], [false, true, false, true]] {
        let mut logits = [0.; 4];
        let loss = supervised_step(&mut logits, &training_token_mask, 1.);
        println!("Маска {training_token_mask:?}, потеря {loss:.3}, логиты {logits:.3?}");
        assert_eq!(logits[1] > 0., training_token_mask[1]);
        assert_eq!(logits[2] > 0., training_token_mask[2]);
        assert!((logits.iter().sum::<f64>() - 0.5).abs() < 1e-12);
    }
}
