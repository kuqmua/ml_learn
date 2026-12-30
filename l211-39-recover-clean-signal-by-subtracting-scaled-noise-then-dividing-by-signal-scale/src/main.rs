// Урок 39.3. Восстановленный сигнал: вычитание взвешенного шума и деление на масштаб исходного сигнала.
// Зачем здесь эта тема: Если оценка шума известна, из зашумлённого состояния можно приблизить
//   исходный сигнал.
// Почему код устроен так: Алгебраически обращаем формулу прямого смешивания и проверяем
//   восстановление на известных числах.
// Представь: Если известны зашумлённое значение и добавленный шум, исходное можно восстановить
//   обратной формулой.
// При известном точном шуме можно алгебраически восстановить x_0.

// Долю (fraction) дисперсии исходного сигнала обозначают alpha_bar; её сохранение называют retention.
use lesson_float_comparison::check_f64_eq_1e_minus_12;

use l209_39_calc_noisy_signal_by_mixing_signal_and_noise_using_square_roots_of_variance_shares::mix_signal_with_noise;

/// При нулевой доле в смеси не осталось информации об исходном сигнале.
fn recover_clean_signal(noisy: f64, predicted_noise: f64, signal_share: f64) -> Option<f64> {
    if !(signal_share > 0.0 && signal_share <= 1.0) {
        return None;
    }
    let remaining = noisy - (1.0 - signal_share).sqrt() * predicted_noise;
    Some(remaining / signal_share.sqrt())
}
fn main() {
    let clean: f64 = 2.0;
    for (signal_share, noise) in [(0.36, -0.7), (0.64, -1.0), (0.04, -1.0)] {
        let noisy = mix_signal_with_noise(clean, noise, signal_share).unwrap();
        let exact = recover_clean_signal(noisy, noise, signal_share).unwrap();
        let estimate = recover_clean_signal(noisy, noise + 0.2, signal_share).unwrap();
        let amplification = ((1.0 - signal_share) / signal_share).sqrt();
        println!(
            "Доля {signal_share}, смесь {noisy:.4}: с точным шумом {exact:.4}, с ошибкой шума +0.2 → {estimate:.4}, ошибка сигнала {:.4}",
            estimate - clean
        );
        assert!(check_f64_eq_1e_minus_12(exact, clean));
        assert!(check_f64_eq_1e_minus_12(estimate - clean, -0.2 * amplification));
    }
    assert_eq!(recover_clean_signal(-1.0, -1.0, 0.0), None);
}

// Чему учит этот урок:
// Учимся восстанавливать сигнал, вычитая масштабированный шум и отменяя масштабирование сигнала.
// Проверяем точное восстановление при известном шуме и влияние ошибки в его оценке.
