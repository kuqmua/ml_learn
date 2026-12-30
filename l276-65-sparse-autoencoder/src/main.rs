//! Один шаг обучения декодера при фиксированном разреженном коде.
type Vector = [f64; 2];
fn dot(left: Vector, right: Vector) -> f64 {
    left[0] * right[0] + left[1] * right[1]
}
fn main() {
    // Снимок выхода блока из урока 275. Две координаты и три направления.
    let input = [1.5, 2.];
    let encoder = [[1., 0.], [0., 1.], [0.6, 0.8]];
    let scores = encoder.map(|row| dot(row, input).max(0.));
    let active = (0..scores.len()).max_by(|&left, &right| scores[left].total_cmp(&scores[right])).unwrap();
    let mut code = [0.; 3];
    code[active] = scores[active];
    let mut dictionary = [[1., 0.], [0., 1.], [0.4, 0.8]];
    println!("Проекции {scores:?}, код Top-1 {code:?}");
    let mut losses = Vec::new();
    for step in 0..=1 {
        let prediction = dictionary[active].map(|weight| weight * code[active]);
        let error = std::array::from_fn(|coordinate| prediction[coordinate] - input[coordinate]);
        let mean_squared_error = dot(error, error) / 2.;
        println!(
            "Шаг {step}: строка {:?} → {prediction:?}, отклонение {error:?}, MSE {mean_squared_error}",
            dictionary[active]
        );
        losses.push(mean_squared_error);
        if step == 0 {
            // Производная квадрата даёт 2, усреднение по двум координатам делит на 2.
            for (weight, residual) in dictionary[active].iter_mut().zip(error) {
                *weight -= 0.08 * residual * code[active];
            }
        }
    }
    assert_eq!(losses, [0.125, 0.03125]);
}
