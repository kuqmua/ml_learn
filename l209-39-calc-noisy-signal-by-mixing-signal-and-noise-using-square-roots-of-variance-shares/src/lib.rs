//! Урок 209. Зашумлённый сигнал: смешивание сигнала и шума с весами из корней долей их разброса.

/// При независимых сигнале и шуме единичной дисперсии вклады в дисперсию
/// равны a и 1−a. Поэтому сами значения умножаем на корни из этих долей.
pub fn mix_signal_with_noise(clean: f64, sampled_noise_value: f64, original_signal_variance_share: f64) -> Result<f64, &'static str> {
    if !(0.0..=1.0).contains(&original_signal_variance_share) {
        return Err("доля исходного сигнала должна быть числом от 0 до 1");
    }
    if !clean.is_finite() || !sampled_noise_value.is_finite() {
        return Err("сигнал и шум должны быть конечными числами");
    }
    let signal_part = original_signal_variance_share.sqrt() * clean;
    let noise_part = (1.0 - original_signal_variance_share).sqrt() * sampled_noise_value;
    let mixture = signal_part + noise_part;
    if !mixture.is_finite() {
        return Err("переполнение при сложении вкладов сигнала и шума");
    }
    Ok(mixture)
}

#[test]
fn invalid_inputs_and_overflow_are_not_observations() {
    assert!(mix_signal_with_noise(1.0, 0.0, f64::NAN).is_err());
    assert!(mix_signal_with_noise(f64::INFINITY, 0.0, 0.0).is_err());
    assert!(mix_signal_with_noise(1.0, f64::NAN, 1.0).is_err());
    assert!(mix_signal_with_noise(f64::MAX, f64::MAX, 0.5).is_err());
    assert_eq!(mix_signal_with_noise(f64::MAX, -f64::MAX, 0.5), Ok(0.0));
}
