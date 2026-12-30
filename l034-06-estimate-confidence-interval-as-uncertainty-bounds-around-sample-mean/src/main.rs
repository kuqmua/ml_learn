// Урок 034. Строить приближённые границы вокруг среднего по оценке его стандартной ошибки.
// Множитель 1.96 даёт нормальное приближение; пример с четырьмя числами не гарантирует точный
// 95-процентный охват.

use l030_06_calc_mean_by_summing_values_and_dividing_by_count::arithmetic_mean;
use l032_06_calc_sample_variance_from_squared_diffs_from_mean_divided_by_count_minus_one::sample_variance;

fn main() {
    for values in [[2.0, 4.0, 6.0, 8.0], [5.0; 4]] {
        let average = arithmetic_mean(&values).unwrap();
        let sample_deviation = sample_variance(&values).unwrap().sqrt();
        // Для независимых наблюдений делим разброс на корень из их числа.
        let standard_error = sample_deviation / (values.len() as f64).sqrt();
        let half_width = 1.96 * standard_error;
        println!("Данные: {values:?}. Стандартное отклонение={sample_deviation:.3}; стандартная ошибка среднего={standard_error:.3}");
        println!(
            "Среднее={average}; приближённый интервал=[{:.3}, {:.3}]",
            average - half_width,
            average + half_width
        );
        if half_width == 0.0 {
            println!("Все измерения одинаковы. Нулевая оценка разброса ещё не доказывает, что в генеральной совокупности нет различий.");
        } else {
            println!(
                "При вчетверо большем числе независимых наблюдений и том же разбросе полуширина стала бы {:.3}",
                half_width / 2.0
            );
        }
        assert!(half_width.is_finite() && half_width >= 0.0);
    }
    println!("Это нормальное приближение, а не гарантия для выборки из четырёх чисел.");
}

// Чему учит этот урок:
// Учимся строить приближённые границы вокруг среднего по оценке его стандартной ошибки.
// Множитель 1.96 даёт нормальное приближение; пример с четырьмя числами не гарантирует точный
// 95-процентный охват.
