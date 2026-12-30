// Урок 029. Моделировать много случайных наблюдений и оценивать условную вероятность по счётчикам.
// Получаем оценку из симуляции и значение по формуле, чтобы сопоставить частоту с расчётной
// вероятностью.

use lesson_float_comparison::compare_2_floats_for_approximate_equality;

fn main() {
    #[derive(Debug)]
    struct PseudorandomGenerator(u64);

    impl PseudorandomGenerator {
        fn generate_random_number_between_zero_and_one(&mut self) -> f64 {
            self.0 = self.0.wrapping_mul(6364136223846793005).wrapping_add(1);
            (self.0 >> 11) as f64 / (1u64 << 53) as f64
        }
    }

    let prevalence = 0.01;
    let sensitivity = 0.9;
    let false_positive_rate = 0.05;
    let true_positive_probability = prevalence * sensitivity;
    let false_positive_probability = (1.0 - prevalence) * false_positive_rate;
    let calculated = true_positive_probability / (true_positive_probability + false_positive_probability);

    let mut generator = PseudorandomGenerator(42);
    let mut positive_test_count: i32 = 0;
    let mut true_positive_count: i32 = 0;
    for sample_size in 1..=100_000 {
        let has_disease = generator.generate_random_number_between_zero_and_one() < prevalence;
        let positive_rate = if has_disease { sensitivity } else { false_positive_rate };
        let test_is_positive = generator.generate_random_number_between_zero_and_one() < positive_rate;
        if test_is_positive {
            positive_test_count += 1;
            if has_disease {
                true_positive_count += 1;
            }
        }
        // Сравниваем начало серии со всей серией, не сбрасывая счётчики.
        if sample_size == 100 || sample_size == 100_000 {
            if positive_test_count == 0 {
                println!("Наблюдений: {sample_size}. Положительных тестов нет, доля не определена.");
                continue;
            }
            let observed = true_positive_count as f64 / positive_test_count as f64;
            println!("Наблюдений: {sample_size}. Симуляция: {true_positive_count}/{positive_test_count}={observed:.4}; формула={calculated:.4}");
            if sample_size == 100_000 {
                assert!(compare_2_floats_for_approximate_equality(observed, calculated, 0.02));
            }
        }
    }
}

// Чему учит этот урок:
// Учимся моделировать много случайных наблюдений и оценивать условную вероятность по счётчикам.
// Получаем оценку из симуляции и значение по формуле, чтобы сопоставить частоту с расчётной
// вероятностью.
