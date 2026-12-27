// Урок 170. Делить оценку совпадения запроса и ключа на корень из числа координат.
// Так масштабируем оценки перед превращением их в веса внимания; это не нормализация по длинам
// векторов.

use lesson_float_comparison::check_f64_eq_1e_minus_10;

use l001_01_multiply_matching_coords_then_add_results::dot_product;

fn main() {
    let query_vector = [1.0, 1.0];
    let key_vector = [2.0, 2.0];
    let dimension = query_vector.len();
    let attention_score_divisor = (dimension as f64).sqrt();
    let unscaled_dot_product = dot_product(&query_vector, &key_vector).unwrap();
    let scaled_attention_score = unscaled_dot_product / attention_score_divisor;
    println!(
        "Скалярное произведение {unscaled_dot_product}, число координат {dimension}, делитель {attention_score_divisor:.4}, оценка {scaled_attention_score:.4}"
    );
    assert!(scaled_attention_score < unscaled_dot_product);
    assert!(check_f64_eq_1e_minus_10(scaled_attention_score, 2.0_f64.sqrt() * 2.0));
}

// Чему учит этот урок:
// Учимся делить оценку совпадения запроса и ключа на корень из числа координат.
// Так масштабируем оценки перед превращением их в веса внимания; это не нормализация по длинам
// векторов.
