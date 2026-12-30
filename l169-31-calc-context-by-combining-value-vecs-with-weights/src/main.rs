// Урок 169. Смешивать векторы значений по заданным весам.
// Получаем общий контекст, в который каждая позиция вносит свою долю.

fn main() {
    let values = [[1., 0., 0.], [0., 2., 0.], [0., 0., 4.]];
    let weights = [0.25, 0.5, 0.25];
    let output: [f64; 3] = std::array::from_fn(|coordinate| values.iter().zip(weights).map(|(value, weight)| value[coordinate] * weight).sum());
    println!("Значения={values:?}; доли={weights:?}; смесь={output:?}");
    assert_eq!(output, [0.25, 1., 1.]);
    assert_ne!(output, values[0]);
}

// Чему учит этот урок:
// Учимся смешивать векторы значений по заданным весам.
// Получаем общий контекст, в который каждая позиция вносит свою долю.
