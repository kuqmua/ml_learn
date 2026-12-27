/// Округлённые нормированные уровни NF4 в порядке от −1 до 1.
pub fn decode(index: u8, quantization_scale: f32) -> f32 {
    const LEVELS: [f32; 16] = [
        -1., -0.696193, -0.525073, -0.394917, -0.284441, -0.184773, -0.09105, 0., 0.07958, 0.16093, 0.246112, 0.337915, 0.44071, 0.562617, 0.722957, 1.,
    ];
    LEVELS[usize::from(index)] * quantization_scale
}
#[test]
fn spacing_is_not_uniform() {
    assert!(decode(15, 1.) - decode(14, 1.) > decode(8, 1.) - decode(7, 1.));
}
