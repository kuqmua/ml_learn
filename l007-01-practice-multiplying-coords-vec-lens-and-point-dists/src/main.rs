// Урок 007. Сравниваем несколько свойств одной пары списков чисел.
// Отдельно считаем сумму величин координат без знаков, длину стрелки, расстояние
// между точками и сходство направлений. Это ответы на разные вопросы.
// Например, одинаковое направление не означает одинаковую длину.
// Проверяем также противоположные направления, угол 90° и нулевую стрелку.

use lesson_float_comparison::check_f64_eq_1e_minus_10;

use l001_01_multiply_matching_coords_then_add_results::dot_product;
use l002_01_calc_sum_of_absolute_vec_coords::sum_of_absolute_coordinates;
use l003_01_calc_vec_len_as_square_root_of_sum_of_squared_coords::vector_length;
use l005_01_calc_point_dist_as_square_root_of_sum_of_squared_coord_diffs::distance_between_points;
use l006_01_multiply_matching_coords_then_add_results_and_normalize_by_both_vec_lens::cosine_similarity;

fn main() {
    let first_vector: [f64; 2] = [3.0, 4.0];
    assert_eq!(sum_of_absolute_coordinates(&first_vector), 7.0);
    assert_eq!(vector_length(&first_vector), 5.0);

    let cases: [(&str, &[f64; 2], f64, Option<f64>); 4] = [
        ("тот же вектор", &[3.0, 4.0], 25.0, Some(1.0)),
        ("перпендикулярный", &[-4.0, 3.0], 0.0, Some(0.0)),
        ("противоположный", &[-3.0, -4.0], -25.0, Some(-1.0)),
        ("нулевой без направления", &[0.0, 0.0], 0.0, None),
    ];
    for (description, second_vector, expected_sum, expected_direction_similarity) in cases {
        let direction_similarity: Option<f64> = cosine_similarity(&first_vector, second_vector).ok();
        let dot_product = dot_product(&first_vector, second_vector).expect("ожидались векторы с одинаковым числом координат");
        assert_eq!(dot_product, expected_sum);
        if let (Some(actual), Some(expected)) = (direction_similarity, expected_direction_similarity) {
            assert!(check_f64_eq_1e_minus_10(actual, expected));
        } else {
            assert_eq!(direction_similarity, expected_direction_similarity);
        }
        let distance = distance_between_points(&first_vector, second_vector).unwrap();
        let reverse_distance = distance_between_points(second_vector, &first_vector).unwrap();
        assert!(check_f64_eq_1e_minus_10(distance, reverse_distance));

        let cosine = direction_similarity.map_or_else(|| "не определён".to_owned(), |value| value.to_string());
        println!("{description} — скалярное произведение {dot_product}, расстояние {distance:.3}, косинус {cosine}");
    }

    let too_short: [f64; 1] = [1.0];
    let _: &str = dot_product(&first_vector, &too_short).expect_err("векторы разной длины нужно отклонить");
}

// Чему учит этот урок:
// Учимся выбирать вычисление под вопрос: длина, расстояние и сходство направлений измеряют разное.
// Соединяем функции предыдущих уроков и проверяем особые случаи, включая нулевой вектор и разные
// размеры.
