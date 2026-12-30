// Урок 210. Обучаем предсказатель шума по одному зашумлённому значению.
// Чистый сигнал нужен для создания учебных пар, но не передаётся модели при прогнозе.
use l209_39_calc_noisy_signal_by_mixing_signal_and_noise_using_square_roots_of_variance_shares::mix_signal_with_noise;

fn main() {
    let mix = |clean, noise| mix_signal_with_noise(clean, noise, 0.64).unwrap();
    let mut training = Vec::new();
    for clean in [-1.0, 0.0, 1.0] {
        for noise in [-1.0, 0.0, 1.0] {
            training.push((mix(clean, noise), noise));
        }
    }
    let mut weight = 0.0;
    for step in 1..=200 {
        let derivative = training.iter().map(|&(noisy, noise)| 2.0 * (weight * noisy - noise) * noisy).sum::<f64>() / training.len() as f64;
        weight -= 0.1 * derivative;
        if matches!(step, 1 | 10 | 50 | 200) {
            println!("Шаг {step}: производная до обновления {derivative:.6}, вес после обновления {weight:.6}");
        }
    }
    // Прогноз принимает только noisy: исходный clean и правильный noise недоступны.
    let predict_noise = |noisy: f64| weight * noisy;
    let mut model_error = 0.0;
    let mut baseline_error = 0.0;
    for clean in [-0.5, 0.5] {
        for noise in [-0.5, 0.5] {
            let noisy = mix(clean, noise);
            let predicted = predict_noise(noisy);
            let squared_error = (predicted - noise).powi(2);
            model_error += squared_error / 4.0;
            baseline_error += noise.powi(2) / 4.0;
            println!("Вход {noisy:.1}: прогноз шума {predicted:.2}, правильный шум {noise}, квадрат ошибки {squared_error:.4}");
        }
    }
    assert!(model_error < baseline_error);
    assert!(model_error > 0.0);
    println!("Вес {weight:.6}; MSE на четырёх новых парах {model_error:.4}, у нулевого прогноза {baseline_error:.4}");
    // Один наблюдаемый вход может иметь разные объяснения: 0.8*clean + 0.6*noise.
    // Вклады 0,8 × 0,6 и −0,6 × 0,8 равны по модулю даже после округления.
    let input1 = mix(0.6, -0.8);
    let input2 = mix(-0.6, 0.8);
    assert_eq!([input1, input2], [0.0, 0.0]);
    println!(
        "При шуме −0,8 и +0,8 вход одинаков: {input1}. Прогноз один: {}. Обе цели угадать нельзя.",
        predict_noise(input1)
    );
}

// Чему учит этот урок:
// Строим пары зашумлённого значения и шума и обучаем линейный прогноз без доступа к чистому сигналу.
// Сравниваем с нулевым прогнозом на новых парах; улучшение не означает точного восстановления.
// Это маленький предсказатель при фиксированной силе шума, а не полная диффузионная модель.
