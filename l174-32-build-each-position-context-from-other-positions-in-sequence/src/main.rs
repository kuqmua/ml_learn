// Урок 174. Получать разные контексты для разных позиций из одной последовательности.
// У каждой позиции своя строка весов, поэтому одни и те же входы смешиваются по-разному.

use lesson_float_comparison::check_f64_eq_1e_minus_12;

fn main() {
    let text_units = [1., 3., 5.];
    let weights = [[0.8, 0.2, 0.], [0.4, 0.6, 0.], [0.2, 0.3, 0.5]];
    let context = weights.map(|row| row.iter().zip(text_units).map(|(weight, value)| weight * value).sum::<f64>());
    println!("Входы={text_units:?}; строки весов={weights:?}; контексты={context:?}");
    for (actual, expected) in context.into_iter().zip([1.4, 2.2, 3.6]) {
        assert!(check_f64_eq_1e_minus_12(actual, expected));
    }
}

// Чему учит этот урок:
// Учимся получать разные контексты для разных позиций из одной последовательности.
// У каждой позиции своя строка весов, поэтому одни и те же входы смешиваются по-разному.
