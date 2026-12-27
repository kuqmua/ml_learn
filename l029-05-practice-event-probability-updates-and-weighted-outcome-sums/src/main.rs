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

    let mut generator: PseudorandomGenerator = PseudorandomGenerator(42);
    let mut positive_test_count: i32 = 0;
    let mut true_positive_count: i32 = 0;
    let mut _heads_count: i32 = 0;
    for _ in 0..100_000 {
        if generator.generate_random_number_between_zero_and_one() < 0.5 {
            _heads_count += 1;
        }
        let has_disease: bool = generator.generate_random_number_between_zero_and_one() < 0.01;
        let test_is_positive: bool = if has_disease {
            generator.generate_random_number_between_zero_and_one() < 0.9
        } else {
            generator.generate_random_number_between_zero_and_one() < 0.05
        };
        if test_is_positive {
            positive_test_count += 1;
            if has_disease {
                true_positive_count += 1;
            }
        }
    }

    let _ = (
        &(true_positive_count as f64 / positive_test_count as f64),
        &((|| -> f64 {
            let disease_probability_before_observing_test_result: f64 = 0.01;

            let positive_test_probability_given_disease: f64 = 0.9;

            let true_positive_probability: f64 = disease_probability_before_observing_test_result * positive_test_probability_given_disease;

            let negative_test_probability_given_no_disease: f64 = 0.95;
            true_positive_probability
                / (true_positive_probability + (1.0 - disease_probability_before_observing_test_result) * (1.0 - negative_test_probability_given_no_disease))
        })()),
    );

    let observed = true_positive_count as f64 / positive_test_count as f64;
    let calculated = 0.01 * 0.9 / (0.01 * 0.9 + 0.99 * 0.05);
    println!("Симуляция: {true_positive_count}/{positive_test_count}={observed:.4}; формула={calculated:.4}");
    assert!(compare_2_floats_for_approximate_equality(observed, calculated, 0.02));
}

// Чему учит этот урок:
// Учимся моделировать много случайных наблюдений и оценивать условную вероятность по счётчикам.
// Получаем оценку из симуляции и значение по формуле, чтобы сопоставить частоту с расчётной
// вероятностью.
