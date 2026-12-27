//! Упрощённый частичный RoPE. Вращаем последнюю пару из четырёх координат.
pub fn rotate_tail([first, second, horizontal, vertical]: [f64; 4], angle: f64) -> [f64; 4] {
    let (sine, cosine) = angle.sin_cos();
    [first, second, horizontal * cosine - vertical * sine, horizontal * sine + vertical * cosine]
}
#[test]
fn inverse_rotation_restores_input() {
    let input = [3., 2., 1., 4.];
    let restored = rotate_tail(rotate_tail(input, 0.7), -0.7);
    for (actual, expected) in restored.iter().zip(input) {
        assert!((actual - expected).abs() < 1e-12);
    }
}
