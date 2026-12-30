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
    assert!(weights.iter().all(|weight| weight.is_finite()), "ожидаются конечные веса");
    let maximum_absolute_weight = weights.iter().copied().map(f64::abs).fold(0.0, f64::max);
    let quantization_scale = if maximum_absolute_weight == 0.0 {
        1.0
    } else {
        // Для самых маленьких f64 результат деления может округлиться до нуля.
        (maximum_absolute_weight / 127.0).max(f64::from_bits(1))
    };
    let codes = weights.map(|weight| (weight / quantization_scale).round().clamp(-127.0, 127.0) as i8);
    (codes, quantization_scale)
}

fn main() {
    let weights = [-1.0, -0.5, 0.0, 0.25, 1.0];
    let (codes, quantization_scale) = quantize(weights);
    let restored = codes.map(|code| f64::from(code) * quantization_scale);
    println!("Веса {weights:?} → коды {codes:?}, шаг {quantization_scale:.5} → восстановленные веса {restored:.5?}");
    for (original, approximation) in weights.iter().zip(restored) {
        assert!((original - approximation).abs() <= quantization_scale / 2.0 + 1e-12);
    }
    // Второй вес не участвует в прогнозе, но влияет на общий шаг округления.
    let input = [4., 0.];
    for largest in [1., 63.5, 64., 100.] {
        let (codes, scale) = quantize([0.25, largest]);
        let prediction = codes.iter().zip(input).map(|(&code, feature)| f64::from(code) * scale * feature).sum::<f64>();
        println!("Веса [0.25, {largest}], вход {input:?}: шаг {scale:.5}, коды {codes:?}, точный выход 1, после округления {prediction:.5}");
        assert_eq!(codes[0] == 0, largest > 63.5);
    }
}

#[test]
fn tiny_nonzero_weight_keeps_a_positive_step() {
    let tiny = f64::from_bits(1);
    let (codes, scale) = quantize([tiny, -tiny]);
    assert_eq!(codes, [1, -1]);
    assert_eq!(scale, tiny);
}

#[test]
fn zeros_have_a_valid_scale() {
    let (codes, quantization_scale) = quantize([0.0; 3]);
    assert_eq!(codes, [0; 3]);
    assert!(quantization_scale > 0.0);
}
