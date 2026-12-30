// Урок 080. Измеряем, насколько перемешаны два класса в группе примеров.
// Если все примеры одного класса, результат равен 0: выбирать между классами не приходится.
// Если классы встречаются поровну, результат равен 1 — наибольшее значение для двух классов.
// В формуле используются доли классов и их логарифмы по основанию 2.
// Нулевую долю пропускаем, потому что логарифм нуля посчитать нельзя.

use lesson_float_comparison::check_f64_eq_1e_minus_10;

fn main() {
    for (description, positive_class_share) in [
        ("только отрицательный класс", 0.0),
        ("четверть положительных", 0.25),
        ("классы поровну", 0.5),
        ("только положительный класс", 1.0),
    ] {
        assert!((0.0..=1.0).contains(&positive_class_share));
        let negative_class_share: f64 = 1.0 - positive_class_share;
        let mut binary_class_entropy_in_bits: f64 = 0.0;
        for probability in [positive_class_share, negative_class_share] {
            if probability > 0.0 {
                let information = -probability.log2();
                let contribution = probability * information;
                println!("  Доля {probability}: информация {information:.4} бит, вклад в среднее {contribution:.4}");
                binary_class_entropy_in_bits += contribution;
            } else {
                println!("  Класс отсутствует: вклад 0, логарифм нуля не вычисляем.");
            }
        }
        assert!(binary_class_entropy_in_bits >= -1e-10 && binary_class_entropy_in_bits <= 1.0 + 1e-10);
        if positive_class_share == 0.0 || positive_class_share == 1.0 {
            assert!(check_f64_eq_1e_minus_10(binary_class_entropy_in_bits, 0.0));
        }
        if positive_class_share == 0.5 {
            assert!(check_f64_eq_1e_minus_10(binary_class_entropy_in_bits, 1.0));
        }

        println!("{description} — энтропия {binary_class_entropy_in_bits:.4} бит");
    }
}

// Чему учит этот урок:
// Учимся измерять смешанность двух классов через их доли и логарифмы.
// Энтропия равна нулю для одного класса и максимальна при равных долях; это помогает оценивать
// разделение данных.
