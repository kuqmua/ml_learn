//! Урок 194. Нормализация масштаба вектора: деление координат на корень из среднего квадрата и умножение на веса.

/// RMSNorm без вычитания среднего; coordinate_weights задаётся отдельно для каждой координаты.
/// RMSNorm: делим координаты на sqrt(среднее квадратов + epsilon), затем умножаем каждую на её вес coordinate_weights.
/// В учебном блоке вход, веса и результат имеют одинаковое число координат.

pub fn root_mean_square_normalization<const WIDTH: usize>(
    input_vector: &[f64; WIDTH],
    coordinate_weights: &[f64; WIDTH],
    epsilon: f64,
) -> Result<[f64; WIDTH], &'static str> {
    if WIDTH == 0 {
        return Err("нужна хотя бы одна координата");
    }
    if !epsilon.is_finite() || epsilon <= 0.0 {
        return Err("epsilon должен быть конечным и положительным");
    }
    if !input_vector.iter().chain(coordinate_weights).all(|value| value.is_finite()) {
        return Err("координаты и веса должны быть конечными");
    }
    // Делим числитель и знаменатель на один масштаб до возведения в квадрат.
    // Даже для нулевого входа масштаб положителен благодаря √epsilon.
    let scale = input_vector.iter().map(|value| value.abs()).fold(epsilon.sqrt(), f64::max);
    let scaled = input_vector.map(|value| value / scale);
    let mean_square: f64 = scaled.iter().map(|value| value * value).sum::<f64>() / WIDTH as f64;
    let denominator = (mean_square + (epsilon.sqrt() / scale).powi(2)).sqrt();
    let output = std::array::from_fn(|index| scaled[index] / denominator * coordinate_weights[index]);
    if !output.iter().all(|value| value.is_finite()) {
        return Err("переполнение после умножения на вес");
    }
    Ok(output)
}
#[cfg(test)]
mod tests {
    use lesson_float_comparison::check_f64_eq_1e_minus_7;

    #[test]
    fn scales_before_squaring_and_rejects_invalid_coordinates() {
        use super::root_mean_square_normalization as normalize;
        let output = normalize(&[3e200, 4e200], &[1.; 2], 1e-8).unwrap();
        assert!(check_f64_eq_1e_minus_7(output[0], 3. / 12.5_f64.sqrt()));
        assert!(check_f64_eq_1e_minus_7(output[1], 4. / 12.5_f64.sqrt()));
        assert_eq!(normalize(&[0., 0.], &[1.; 2], 1e-8).unwrap(), [0., 0.]);
        assert!(normalize(&[f64::INFINITY], &[1.], 1e-8).is_err());
        assert!(normalize(&[1., 0.], &[f64::MAX, 1.], 1e-8).is_err());
    }

    #[test]
    /// Проверяем epsilon и приведение среднего квадрата координат к единице с численным допуском.
    fn rejects_nonpositive_epsilon_and_scales_mean_square_to_one() {
        let output: [f64; 2] = super::root_mean_square_normalization(&[3.0, 4.0], &[1.0, 1.0], 1e-8).unwrap();
        assert!(check_f64_eq_1e_minus_7((output[0] * output[0] + output[1] * output[1]) / 2.0, 1.0));
        assert!(super::root_mean_square_normalization(&[3.0, 4.0], &[1.0, 1.0], 0.0).is_err());
        assert!(super::root_mean_square_normalization(&[3.0, 4.0], &[1.0, 1.0], f64::NAN).is_err());
    }
}
