// Урок 112. Складывать вклады всех путей, по которым один вход влияет на результат.
// На умножении x на самого себя учитываем оба появления x, поэтому производная равна 2*x.

use lesson_float_comparison::check_f64_eq_1e_minus_9;

fn main() {
    let input: f64 = 3.0;
    let left_contribution = input;
    let right_contribution = input;
    let derivative = left_contribution + right_contribution;
    let step_size = 0.001;
    let numerical = ((input + step_size) * (input + step_size) - (input - step_size) * (input - step_size)) / (2.0 * step_size);
    println!("В x*x вход используется дважды: вклад слева={left_contribution}, справа={right_contribution}, всего={derivative}");
    assert!(check_f64_eq_1e_minus_9(derivative, numerical));
    assert!((left_contribution - numerical).abs() > 2.0);
    println!("Если учесть только один путь, половина влияния потеряется.");
}

// Чему учит этот урок:
// Учимся складывать вклады всех путей, по которым один вход влияет на результат.
// На умножении x на самого себя учитываем оба появления x, поэтому производная равна 2*x.
