// Урок 036. Превращать текстовый столбец чисел в данные для вычисления среднего, медианы и разброса.
// Пропускаем пустые строки и указываем номер строки при ошибке преобразования в число.

use l030_06_calc_mean_by_summing_values_and_dividing_by_count::arithmetic_mean;
use l032_06_calc_sample_variance_from_squared_diffs_from_mean_divided_by_count_minus_one::sample_variance;

fn main() {
    const SAMPLE_COMMA_SEPARATED_VALUES: &str = "value\n2\n4\n\n6\n8\n";
    let mut values: Vec<f64> = Vec::new();
    for (line_index, line) in SAMPLE_COMMA_SEPARATED_VALUES.lines().enumerate().skip(1) {
        let field = line.trim();
        if field.is_empty() {
            continue;
        }
        let value = field.parse::<f64>().unwrap_or_else(|_| panic!("строка {}: не число", line_index + 1));
        assert!(value.is_finite(), "строка {}: нужно конечное число", line_index + 1);
        values.push(value);
    }
    assert!(values.len() >= 2, "для выборочной дисперсии нужны хотя бы два числа");
    values.sort_by(f64::total_cmp);

    let middle: usize = values.len() / 2;
    let median: f64 = if values.len() % 2 == 0 {
        (values[middle - 1] + values[middle]) / 2.0
    } else {
        values[middle]
    };

    let average_value = arithmetic_mean(&values).unwrap();
    let variance = sample_variance(&values).unwrap();
    println!(
        "Число наблюдений: {}. Данные: {values:?}; среднее={average_value}, медиана={median}, выборочная дисперсия={variance}",
        values.len()
    );
    assert_eq!(average_value, 5.0);
    assert_eq!(median, 5.0);
    assert!((variance - 20.0 / 3.0).abs() < 1e-12);
}

// Чему учит этот урок:
// Учимся превращать текстовый столбец чисел в данные для вычисления среднего, медианы и разброса.
// Пропускаем пустые строки и указываем номер строки при ошибке преобразования в число.
