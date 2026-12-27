use l280_67_supervised_fine_tuning::supervised_step;
fn main() {
    let tokens = ["BOS", "удвой", "3", "ответ", "6", "EOS"];
    let assistant = [false, false, false, false, true, true];
    let mask = &assistant[1..];
    let mut logits = vec![0.; mask.len()];
    for (pair, included) in tokens.windows(2).zip(mask) {
        println!("Последний вход {} → цель {}, учим {included}", pair[0], pair[1]);
    }
    let loss = supervised_step(&mut logits, mask, 1.);
    println!("Потеря {loss:.3}, новые логиты {logits:?}");
    assert_eq!(logits, [0., 0., 0., 0.25, 0.25]);
}
