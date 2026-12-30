// Урок 127. Вычислять один адаптивный шаг по средним производных и их квадратов.
// Исправляем начальное смещение средних и масштабируем обновление — основные части шага Adam.

use lesson_float_comparison::check_f64_eq_1e_minus_8;
use lesson_float_comparison::check_f64_eq_1e_minus_12;

fn main() {
    let beta1 = 0.9;
    let beta2 = 0.999;
    // Каждый опыт начинается с веса 1 и нулевых моментов. Это четыре независимых первых шага.
    for (gradient, expected) in [(2.0_f64, 0.99), (0.0, 1.0), (-2.0, 1.01), (4.0, 0.99)] {
        let first_moment = beta1 * 0.0 + (1.0 - beta1) * gradient;
        let second_moment = beta2 * 0.0 + (1.0 - beta2) * gradient.powi(2);
        println!("Градиент {gradient}: до поправки среднее {first_moment:.6}, средний квадрат {second_moment:.6}");

        let corrected_mean = first_moment / (1.0 - beta1);
        let corrected_square = second_moment / (1.0 - beta2);
        let direction = corrected_mean / (corrected_square.sqrt() + 1e-8);
        let updated = 1.0 - 0.01 * direction;
        println!("После поправки: {corrected_mean:.6} и {corrected_square:.6}, направление {direction:.6}, новый вес {updated:.6}");
        assert!(check_f64_eq_1e_minus_12(corrected_mean, gradient));
        assert!(check_f64_eq_1e_minus_8(updated, expected));
    }
}

// Чему учит этот урок:
// Учимся вычислять один адаптивный шаг по средним производных и их квадратов.
// Исправляем начальное смещение средних и масштабируем обновление — основные части шага Adam.
