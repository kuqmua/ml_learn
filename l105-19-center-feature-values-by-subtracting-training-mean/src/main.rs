// Урок 105. Вычитать среднее из каждого значения признака.
// Так переносим центр данных в ноль, сохраняя разницы между значениями.

use lesson_float_comparison::check_f64_eq_1e_minus_12;

use l030_06_calc_mean_by_summing_values_and_dividing_by_count::arithmetic_mean;

fn main() {
    let values: [f64; 3] = [1.0, 2.0, 3.0];
    assert!(!values.is_empty(), "для центрирования нужно хотя бы одно значение");
    let average_value: f64 = arithmetic_mean(&values).unwrap();

    let centered = values.map(|value| value - average_value);
    let shifted = values.map(|value| value + 100.0);
    let shifted_mean = arithmetic_mean(&shifted).unwrap();
    assert_eq!(shifted.map(|value| value - shifted_mean), centered);
    println!("После переноса на 100 среднее стало {shifted_mean}, отклонения остались {centered:?}");
    println!("До={values:?}; среднее={average_value}; после={centered:?}");
    assert!(check_f64_eq_1e_minus_12(centered.iter().sum::<f64>(), 0.0));
    assert_eq!(values[2] - values[0], centered[2] - centered[0]);
}

// Чему учит этот урок:
// Учимся вычитать среднее из каждого значения признака.
// Так переносим центр данных в ноль, сохраняя разницы между значениями.
