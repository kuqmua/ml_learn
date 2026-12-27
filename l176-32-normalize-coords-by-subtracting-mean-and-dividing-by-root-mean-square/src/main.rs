// Урок 176. Вычитать среднее координат и делить отклонения на общий масштаб.
// Небольшая добавка под корнем позволяет избежать нулевого знаменателя при одинаковых координатах.

use lesson_float_comparison::check_f64_eq_1e_minus_10;

fn main() {
    let text_unit: [f64; 2] = [1.0, 3.0];
    let coordinate_average: f64 = (text_unit[0] + text_unit[1]) / 2.0;
    let variance: f64 = ((text_unit[0] - coordinate_average) * (text_unit[0] - coordinate_average)
        + (text_unit[1] - coordinate_average) * (text_unit[1] - coordinate_average))
        / 2.0;
    let squared_scale: f64 = variance + 0.00001;
    let mut scale: f64 = squared_scale;
    for _ in 0..80 {
        scale = (scale + squared_scale / scale) / 2.0;
    }
    let coordinates_in_standard_deviation_units: [f64; 2] = [(text_unit[0] - coordinate_average) / scale, (text_unit[1] - coordinate_average) / scale];

    println!("До={text_unit:?}; среднее={coordinate_average}; масштаб={scale}; после={coordinates_in_standard_deviation_units:?}");
    assert!(check_f64_eq_1e_minus_10(coordinates_in_standard_deviation_units.iter().sum::<f64>(), 0.0));
    assert!(coordinates_in_standard_deviation_units[0] < 0.0 && coordinates_in_standard_deviation_units[1] > 0.0);
}

// Чему учит этот урок:
// Учимся вычитать среднее координат и делить отклонения на общий масштаб.
// Небольшая добавка под корнем позволяет избежать нулевого знаменателя при одинаковых координатах.
