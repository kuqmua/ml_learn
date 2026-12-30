// Урок 39.1. Зашумлённый сигнал: смешивание сигнала и шума с весами из корней долей их разброса.
// Зачем здесь эта тема: Диффузионная модель учится обращать управляемое зашумление данных.
// Почему код устроен так: Смешиваем исходный сигнал с известным шумом по коэффициенту, сохраняя обе
//   составляющие.
// Представь: К исходному числу добавляем известный шум с заданным весом и получаем зашумлённое
//   число.
// При уменьшении доли исходного сигнала смесь становится ближе к шуму.

use l209_39_calc_noisy_signal_by_mixing_signal_and_noise_using_square_roots_of_variance_shares::mix_signal_with_noise;

fn main() {
    let noise: f64 = -1.0;
    let clean: f64 = 2.0;
    for original_signal_variance_share in [1.0, 0.75, 0.64, 0.25, 0.2, 0.0] {
        let noisy: f64 = mix_signal_with_noise(clean, noise, original_signal_variance_share).unwrap();
        let signal_part = original_signal_variance_share.sqrt() * clean;
        let noise_part = (1.0 - original_signal_variance_share).sqrt() * noise;
        println!("Доля {original_signal_variance_share}: сигнал {signal_part:.4} + шум ({noise_part:.4}) → смесь {noisy:.4}");
    }
    println!("При доле 0,2 вклады взаимно уничтожаются: 2√0,2 = √0,8. Нулевая смесь не означает отсутствие шума.");
    assert_eq!(mix_signal_with_noise(clean, noise, 1.0).unwrap(), clean);
    assert_eq!(mix_signal_with_noise(clean, noise, 0.0).unwrap(), noise);
}

// Чему учит этот урок:
// Учимся смешивать чистый сигнал и заданный шум с коэффициентами из квадратных корней долей.
// Проверяем крайние случаи: только сигнал и только шум; это основа примера постепенного
// зашумления.
