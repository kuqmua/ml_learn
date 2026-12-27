// Урок 198. Перемножать преобразование входа с управляющим значением после SiLU.
// Сравниваем нулевое, положительное и сильно отрицательное управление, чтобы увидеть изменение
// выходного сигнала.

use lesson_float_comparison::compare_2_floats_for_approximate_equality;

use l198_36_calc_gated_layer_output_as_silu_gate_times_up_value::gated_layer_output;

fn main() {
    let input: [f64; 2] = [1.0, -2.0];
    let gate_input: f64 = input[0] - input[1];
    let up_projection: f64 = input[0] + input[1];

    let down_projection: f64 = gated_layer_output(gate_input, up_projection) * 0.5;
    assert!(down_projection.is_finite());

    let open = gated_layer_output(3.0, 2.0);
    let closed = gated_layer_output(-10.0, 2.0);
    println!("Исходный выход={down_projection}; положительное управление={open}, сильно отрицательное={closed}");
    assert!(open > 5.0);
    assert!(compare_2_floats_for_approximate_equality(closed, 0.0, 0.001));
    assert_eq!(gated_layer_output(0.0, 2.0), 0.0);
}

// Чему учит этот урок:
// Учимся перемножать преобразование входа с управляющим значением после SiLU.
// Сравниваем нулевое, положительное и сильно отрицательное управление, чтобы увидеть изменение
// выходного сигнала.
