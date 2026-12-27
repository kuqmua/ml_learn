//! Урок 198. Выход управляемого слоя: умножение двух ветвей с плавным управлением вкладом.

/// SiLU(gate_input) * up — промежуточный выход gated FFN.
/// SwiGLU: gate_input·up / (1 + e^(−gate_input)); значение одной ветви управляет вкладом другой.
pub fn gated_layer_output(gate_input: f64, up_projection: f64) -> f64 {
    let sigmoid_denominator_controlling_gate_suppression: f64 = 1.0 + (-gate_input).exp();
    let silu_gate_value: f64 = gate_input / sigmoid_denominator_controlling_gate_suppression;
    silu_gate_value * up_projection
}
