// Урок 032. Измеряем разброс значений относительно их среднего.
// Из каждого значения вычитаем среднее, каждую разницу умножаем саму на себя и складываем.
// Делим сумму на количество значений минус один: так оцениваем разброс по выборке.
// Если все значения одинаковые, результат равен нулю. Чем больше результат, тем сильнее разброс.
// Для расчёта нужны как минимум два значения.

use l032_06_calc_sample_variance_from_squared_diffs_from_mean_divided_by_count_minus_one::calc_sample_variance_from_squared_diffs_from_mean_divided_by_count_minus_one;

fn main() {
    let cases: [(&str, &[f64], f64); 3] = [
        ("все значения одинаковы", &[4.0, 4.0, 4.0], 0.0),
        ("умеренный разброс", &[2.0, 4.0, 6.0], 4.0),
        ("значения раздвинули", &[0.0, 4.0, 8.0], 16.0),
    ];
    for (description, values, expected) in cases {
        let actual =
            calc_sample_variance_from_squared_diffs_from_mean_divided_by_count_minus_one(values).expect("для выборочной дисперсии нужны хотя бы два значения");
        assert_eq!(actual, expected);

        println!("{description} — выборочная дисперсия {values:?} = {actual}");
    }
    let _: &str = calc_sample_variance_from_squared_diffs_from_mean_divided_by_count_minus_one(&[4.0]).expect_err("одного значения недостаточно");
}

// Чему учит этот урок:
// Учимся измерять разброс через квадраты отклонений от среднего с делением на число значений минус
// один.
// Проверяем отсутствие разброса, его увеличение и недостаточность одного наблюдения для этой
// оценки.
