// Урок 197. Соединять нормализацию запроса и ключа, позиционный поворот и оценку совпадения.
// Проверяем, что увеличение масштаба исходного запроса почти не меняет нормализованное
// представление.

use lesson_float_comparison::check_f64_eq_1e_minus_6;

use l194_36_normalize_vec_scale_by_dividing_coords_by_root_mean_square_then_applying_weights::root_mean_square_normalization;
use l195_36_rotate_vec_coord_pair_by_token_position::rotate_coordinate_pair;

fn main() {
    let query_vector: [f64; 2] = root_mean_square_normalization(&[2.0, 1.0], &[1.0, 1.0], 1e-6).unwrap();
    let key_vector: [f64; 2] = root_mean_square_normalization(&[1.0, 3.0], &[1.0, 1.0], 1e-6).unwrap();
    let query_vector: [f64; 2] = rotate_coordinate_pair([query_vector[0], query_vector[1]], 2, 0.1);
    let key_vector: [f64; 2] = rotate_coordinate_pair([key_vector[0], key_vector[1]], 1, 0.1);
    let scaled_query_key_match: f64 = (query_vector[0] * key_vector[0] + query_vector[1] * key_vector[1]) / 2.0_f64.sqrt();
    assert!(scaled_query_key_match.is_finite());

    println!("Нормализованный и повёрнутый запрос={query_vector:?}; ключ={key_vector:?}; совпадение={scaled_query_key_match}");
    let scaled_input = root_mean_square_normalization(&[20.0, 10.0], &[1.0, 1.0], 1e-6).unwrap();
    let rotated = rotate_coordinate_pair(scaled_input, 2, 0.1);
    for coordinate_index in 0..2 {
        assert!(check_f64_eq_1e_minus_6(rotated[coordinate_index], query_vector[coordinate_index]));
    }
    println!("Увеличение масштаба входного запроса в 10 раз почти не изменило результат нормализации.");
}

// Чему учит этот урок:
// Учимся соединять нормализацию запроса и ключа, позиционный поворот и оценку совпадения.
// Проверяем, что увеличение масштаба исходного запроса почти не меняет нормализованное
// представление.
