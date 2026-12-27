// Урок 111. Передавать влияние результата назад через промежуточные вычисления.
// Для удвоенного квадрата перемножаем производные шагов, получая производную по исходному входу.

use lesson_float_comparison::check_f64_eq_1e_minus_9;

fn main() {
    let input: f64 = 2.0;
    let square = input * input;
    let output = 2.0 * square;
    let output_by_square = 2.0;
    let square_derivative = 2.0 * input;
    let output_derivative = output_by_square * square_derivative;
    let step = 0.001;
    let numerical = (2.0 * (input + step).powi(2) - 2.0 * (input - step).powi(2)) / (2.0 * step);
    println!("Прямо: {input} -> {square} -> {output}; назад: {output_by_square} * {square_derivative} = {output_derivative}");
    println!("Проверка малыми изменениями входа={numerical}");
    assert!(check_f64_eq_1e_minus_9(numerical, output_derivative));
}

// Чему учит этот урок:
// Учимся передавать влияние результата назад через промежуточные вычисления.
// Для удвоенного квадрата перемножаем производные шагов, получая производную по исходному входу.
