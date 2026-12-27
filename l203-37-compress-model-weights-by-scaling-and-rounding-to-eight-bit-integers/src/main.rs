// Урок 37.2. Сжатие весов модели: масштабирование и округление до восьмибитных целых чисел.
// Зачем здесь эта тема: Большие веса занимают память и замедляют перенос модели.
// Почему код устроен так: Отображаем вещественные веса в INT8 с масштабом и измеряем ошибку
//   восстановления.
// Представь: Число 0,25 хранится как целый код и масштаб; после восстановления оно может немного
//   отличаться.
// Масштабируем веса в i8 и измеряем погрешность после восстановления.

// Симметричная шкала использует диапазон от −127 до 127.
// Для нулевого тензора любой положительный шаг точно восстанавливает нули.
fn quantize<const COUNT: usize>(weights: [f64; COUNT]) -> ([i8; COUNT], f64) {
    let peak = weights.iter().copied().map(f64::abs).fold(0.0, f64::max);
    let scale = if peak == 0.0 { 1.0 } else { peak / 127.0 };
    let codes = weights.map(|weight| (weight / scale).round().clamp(-127.0, 127.0) as i8);
    (codes, scale)
}

fn main() {
    let weights = [-1.0, -0.5, 0.0, 0.25, 1.0];
    let (codes, scale) = quantize(weights);
    let restored = codes.map(|code| f64::from(code) * scale);
    println!("Веса {weights:?} → коды {codes:?}, шаг {scale:.5} → восстановленные веса {restored:.5?}");
    for (original, approximation) in weights.iter().zip(restored) {
        assert!((original - approximation).abs() <= scale / 2.0 + 1e-12);
    }
}

#[test]
fn zeros_have_a_valid_scale() {
    let (codes, scale) = quantize([0.0; 3]);
    assert_eq!(codes, [0; 3]);
    assert!(scale > 0.0);
}
