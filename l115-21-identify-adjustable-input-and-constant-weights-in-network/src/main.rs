// Урок 115. Различать входные данные и изменяемые параметры модели.
// Меняем вес и постоянную прибавку при том же входе и получаем другой прогноз.

use lesson_float_comparison::check_f64_eq_1e_minus_12;

fn main() {
    let input = 2.0;
    let input_weight = 0.5;
    let neuron_bias = 0.1;
    let before = input_weight * input + neuron_bias;
    let changed_weight = (input_weight + 0.2) * input + neuron_bias;
    let changed_bias = input_weight * input + neuron_bias + 0.2;
    println!("Тот же вход={input}: исходный ответ={before}, вес +0.2 -> {changed_weight}, прибавка +0.2 -> {changed_bias}");
    assert!(check_f64_eq_1e_minus_12(changed_weight - before, 0.4_f64));
    assert!(check_f64_eq_1e_minus_12(changed_bias - before, 0.2_f64));
}

// Чему учит этот урок:
// Учимся различать входные данные и изменяемые параметры модели.
// Меняем вес и постоянную прибавку при том же входе и получаем другой прогноз.
