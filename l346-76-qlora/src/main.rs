//! Адаптер поверх сжатой базы
fn main() {
    let packed = 0xf7_u8;
    let quantization_scale = 2.;
    let base = [packed & 15, packed >> 4].map(|code| l347_76_normalfloat_4::decode(code, quantization_scale));
    let input = [1., 3.];
    let frozen = base[0] * input[0] + base[1] * input[1];
    let rank_one = input[0];
    let mut output_factor = 0.;
    let prediction = frozen + output_factor * rank_one;
    output_factor -= 0.5 * (prediction - 8.) * rank_one;
    let updated = frozen + output_factor * rank_one;
    println!("База {base:?}, выход {prediction}, множитель {output_factor}, выход {updated}");
    assert_eq!((prediction, updated), (6., 7.));
}
