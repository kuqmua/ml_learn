// Урок 114. Вычислять выходы нескольких нейронов как суммы входов с весами и постоянными прибавками.
// Одна таблица весов преобразует общий входной вектор в несколько новых признаков.

use lesson_float_comparison::check_f64_eq_1e_minus_12;

fn main() {
    let input: [f64; 3] = [1.0, 2.0, 1.0];
    let weights: [[f64; 3]; 3] = [[0.5, 0.2, 0.1], [-0.3, 0.8, -0.1], [1.0, 0.5, 0.2]];
    let constant_input_weights: [f64; 3] = [0.1, -0.2, 0.3];
    let mut output: [f64; 3] = [0.0; 3];
    for neurons_index in 0..3 {
        output[neurons_index] = constant_input_weights[neurons_index];
        for features_index in 0..3 {
            output[neurons_index] += weights[neurons_index][features_index] * input[features_index];
        }
    }

    println!("Вход={input:?}; веса={weights:?}; прибавки={constant_input_weights:?}; выход={output:?}");
    assert!(check_f64_eq_1e_minus_12(output[0], 1.1));
    assert!(check_f64_eq_1e_minus_12(output[1], 1.0));
    assert!(check_f64_eq_1e_minus_12(output[2], 2.5));
}

// Чему учит этот урок:
// Учимся вычислять выходы нескольких нейронов как суммы входов с весами и постоянными прибавками.
// Одна таблица весов преобразует общий входной вектор в несколько новых признаков.
