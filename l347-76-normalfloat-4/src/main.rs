//! Кодируем уровни и масштабы
fn main() {
    for quantization_scale in [1.04_f32, 2.01] {
        let code = (quantization_scale / 0.1).round() as u8;
        let restored = f32::from(code) * 0.1;
        let values = [7, 15].map(|index| l347_76_normalfloat_4::decode(index, restored));
        println!("Масштаб {quantization_scale} → код {code} → {restored}, веса {values:?}");
        assert!((restored - quantization_scale).abs() <= 0.05);
        assert_eq!(values, [0., restored]);
    }
}
