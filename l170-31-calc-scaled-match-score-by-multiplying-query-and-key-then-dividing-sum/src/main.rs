// Урок 170. Делить оценку совпадения запроса и ключа на корень из числа координат.
// Так масштабируем оценки перед превращением их в веса внимания; это не нормализация по длинам
// векторов.

use lesson_float_comparison::check_f64_eq_1e_minus_10;

use l001_01_multiply_matching_coords_then_add_results::multiply_matching_coords_then_add_results;

fn main() {
    let query = [1.0, 1.0];
    let key = [2.0, 2.0];
    let dimension = query.len();
    let scale = (dimension as f64).sqrt();
    let raw = multiply_matching_coords_then_add_results(&query, &key).unwrap();
    let scaled = raw / scale;
    println!("Скалярное произведение {raw}, число координат {dimension}, делитель {scale:.4}, оценка {scaled:.4}");
    assert!(scaled < raw);
    assert!(check_f64_eq_1e_minus_10(scaled, 2.0_f64.sqrt() * 2.0));
}

// Чему учит этот урок:
// Учимся делить оценку совпадения запроса и ключа на корень из числа координат.
// Так масштабируем оценки перед превращением их в веса внимания; это не нормализация по длинам
// векторов.
