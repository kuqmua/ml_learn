//! Урок 194. Нормализация масштаба вектора: деление координат на корень из среднего квадрата и умножение на веса.

/// RMSNorm без вычитания среднего; coordinate_weights задаётся отдельно для каждой координаты.
/// RMSNorm: делим координаты на sqrt(среднее квадратов + epsilon), затем умножаем каждую на её вес coordinate_weights.
/// В учебном блоке вход, веса и результат имеют одинаковое число координат.

pub fn root_mean_square_normalization<const N: usize>(input_vector: &[f64; N], coordinate_weights: &[f64; N], epsilon: f64) -> Result<[f64; N], &'static str> {
    if N == 0 {
        return Err("нужна хотя бы одна координата");
    }
    if epsilon <= 0.0 {
        return Err("epsilon должен быть положительным");
    }
    let mean_square: f64 = input_vector.iter().map(|input_component| input_component * input_component).sum::<f64>() / input_vector.len() as f64;
    let inverse_root_mean_square: f64 = 1.0 / (mean_square + epsilon).sqrt();
    Ok(std::array::from_fn(|index| {
        input_vector[index] * inverse_root_mean_square * coordinate_weights[index]
    }))
}
#[cfg(test)]
mod tests {
    use lesson_float_comparison::check_f64_eq_1e_minus_7;

    #[test]
    /// Проверяем epsilon и приведение среднего квадрата координат к единице с численным допуском.
    fn rejects_nonpositive_epsilon_and_scales_mean_square_to_one() {
        let output: [f64; 2] = super::root_mean_square_normalization(&[3.0, 4.0], &[1.0, 1.0], 1e-8).unwrap();
        assert!(check_f64_eq_1e_minus_7((output[0] * output[0] + output[1] * output[1]) / 2.0, 1.0));
        assert!(super::root_mean_square_normalization(&[3.0, 4.0], &[1.0, 1.0], 0.0).is_err());
    }
}
