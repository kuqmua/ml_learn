use l280_67_supervised_fine_tuning::supervised_step;
fn main() {
    let targets = ["2+3+4", "2+3=5", "5+4=9", "9"];
    println!("Условные фрагменты {targets:?}");
    for mask in [[false, false, false, true], [false, true, true, true]] {
        let mut logits = [0.; 4];
        let loss = supervised_step(&mut logits, &mask, 1.);
        println!("Маска {mask:?}, потеря {loss:.3}, логиты {logits:.3?}");
        assert_eq!(logits[1] > 0., mask[1]);
        assert!((logits.iter().sum::<f64>() - 0.5).abs() < 1e-12);
    }
}
