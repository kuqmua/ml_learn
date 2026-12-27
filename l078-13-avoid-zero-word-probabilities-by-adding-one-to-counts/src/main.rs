// Урок 078. Добавлять единицу к счётчикам слов и соответствующую поправку к общему числу слов.
// Это сглаживание не даёт неизвестному для класса слову обнулить произведение вероятностей.

use lesson_float_comparison::check_f64_eq_1e_minus_12;

fn main() {
    let counts = [0.0_f64, 2.0, 3.0, 3.0];
    let total = counts.iter().sum::<f64>();
    let unsmoothed_probabilities = counts.map(|count| count / total);
    let smoothed = counts.map(|count| (count + 1.0) / (total + counts.len() as f64));
    println!("Частоты={counts:?}; без сглаживания={unsmoothed_probabilities:?}; с добавлением единицы={smoothed:?}");
    assert_eq!(unsmoothed_probabilities[0], 0.0);
    assert!(smoothed.iter().all(|&probability| probability > 0.0));
    assert!(check_f64_eq_1e_minus_12(smoothed.iter().sum::<f64>(), 1.0));
}

// Чему учит этот урок:
// Учимся добавлять единицу к счётчикам слов и соответствующую поправку к общему числу слов.
// Это сглаживание не даёт неизвестному для класса слову обнулить произведение вероятностей.
