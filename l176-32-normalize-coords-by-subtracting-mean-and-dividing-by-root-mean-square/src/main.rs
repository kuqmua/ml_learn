// Урок 176. Вычитать среднее координат и делить отклонения на общий масштаб.
// Небольшая добавка под корнем позволяет избежать нулевого знаменателя при одинаковых координатах.

use lesson_float_comparison::check_f64_eq_1e_minus_10;

fn main() {
    let normalize = |text_unit: [f64; 2]| {
        let mean = (text_unit[0] + text_unit[1]) / 2.0;
        let centered = text_unit.map(|value| value - mean);
        let variance = (centered[0].powi(2) + centered[1].powi(2)) / 2.0;
        let scale = (variance + 1e-5).sqrt();
        let output = centered.map(|value| value / scale);
        println!("Вход {text_unit:?}, среднее {mean}, отклонения {centered:?}, масштаб {scale:.6}, выход {output:.6?}");
        output
    };
    let output = normalize([1., 3.]);
    assert!(check_f64_eq_1e_minus_10(output.iter().sum(), 0.0));
    assert_eq!(normalize([11., 13.]), output);
    assert_eq!(normalize([3., 3.]), [0., 0.]);
}

// Чему учит этот урок:
// Учимся вычитать среднее координат и делить отклонения на общий масштаб.
// Небольшая добавка под корнем позволяет избежать нулевого знаменателя при одинаковых координатах.
