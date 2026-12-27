// Урок 120. Учитывать несколько путей влияния входа на результат x*y + x.
// По x получаем y + 1, по y — x; это простой пример обратного расчёта производных.

use lesson_float_comparison::check_f64_eq_1e_minus_9;

fn main() {
    let function = |first_input: f64, second_input: f64| first_input * second_input + first_input;
    let (first_input, second_input) = (2.0, 3.0);
    let first_derivative = second_input + 1.0;
    let second_derivative = first_input;
    let step_size = 0.001;
    let numerical_first_derivative = (function(first_input + step_size, second_input) - function(first_input - step_size, second_input)) / (2.0 * step_size);
    let numerical_second_derivative = (function(first_input, second_input + step_size) - function(first_input, second_input - step_size)) / (2.0 * step_size);
    println!(
        "f=x*y+x: выход={}; по x два вклада {second_input}+1={first_derivative}; по y один вклад={second_derivative}",
        function(first_input, second_input)
    );
    println!("Численная проверка: {numerical_first_derivative}, {numerical_second_derivative}");
    assert!(check_f64_eq_1e_minus_9(numerical_first_derivative, first_derivative));
    assert!(check_f64_eq_1e_minus_9(numerical_second_derivative, second_derivative));
}

// Чему учит этот урок:
// Учимся учитывать несколько путей влияния входа на результат x*y + x.
// По x получаем y + 1, по y — x; это простой пример обратного расчёта производных.
