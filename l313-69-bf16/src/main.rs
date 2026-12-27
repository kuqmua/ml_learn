//! Округление до BF16
fn main() {
    for (input, expected) in [(1., 1.), (1.003, 1.), (1.005, 1. + 1. / 128.)] {
        let rounded = l313_69_bf16::round_bf16(input);
        println!("{input} → {rounded}, старшие 16 бит {:016b}", rounded.to_bits() >> 16);
        assert_eq!(rounded, expected);
    }
}
