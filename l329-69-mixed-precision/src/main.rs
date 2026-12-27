//! Точность накопителя
fn main() {
    let inputs = [1., 1. / 256., 1. / 256.].map(l313_69_bf16::round_bf16);
    let mut narrow = 0.;
    let mut wide = 0.;
    for value in inputs {
        narrow = l313_69_bf16::round_bf16(narrow + value);
        wide += value;
        println!("BF16 {narrow}, f32 {wide}");
    }
    assert_eq!(narrow, 1.);
    assert_eq!(l313_69_bf16::round_bf16(wide), 1. + 1. / 128.);
}
