//! Форматы FP8 возле единицы
fn main() {
    let input = 1.10_f32;
    for (fraction_bits, expected) in [(3, 1.125), (2, 1.)] {
        let spacing = 2_f32.powi(-fraction_bits);
        let result = (input / spacing).round_ties_even() * spacing;
        println!("Битов дроби {fraction_bits}, шаг {spacing}, результат {result}");
        assert_eq!(result, expected);
        // Ровно посередине выбираем чётный номер узла, не обязательно больший.
        let midpoint = 1. + spacing / 2.;
        let nearest = (midpoint / spacing).round_ties_even() * spacing;
        println!("Середина {midpoint} между 1 и {} → {nearest}", 1. + spacing);
        assert_eq!(nearest, 1.);
    }
}
