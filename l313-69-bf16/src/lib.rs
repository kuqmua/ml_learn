/// Округление конечных f32 с возвратом результата в контейнере f32.
pub fn round_bf16(value: f32) -> f32 {
    assert!(value.is_finite());
    let bits = value.to_bits();
    let retained_bit = (bits >> 16) & 1;
    f32::from_bits((bits + 0x7fff + retained_bit) & 0xffff0000)
}
#[test]
fn midpoint_to_even() {
    assert_eq!(round_bf16(1. + 1. / 256.), 1.);
    assert_eq!(round_bf16(-1. - 3. / 256.), -1. - 2. / 128.);
}
