use lesson_float_comparison::check_f64_eq_1e_minus_10;

use l001_01_multiply_matching_coords_then_add_results::dot_product;
use l002_01_calc_sum_of_absolute_vec_coords::sum_of_absolute_coordinates;
use l003_01_calc_vec_len_as_square_root_of_sum_of_squared_coords::vector_length;
use l005_01_calc_point_dist_as_square_root_of_sum_of_squared_coord_diffs::distance_between_points;
use l006_01_multiply_matching_coords_then_add_results_and_normalize_by_both_vec_lens::cosine_similarity;

#[test]
#[ignore = "подбери второй вектор и запусти тест с --ignored"]
fn combine_vector_properties() {
    let first_vector: [f64; 2] = [3.0, 4.0];
    let perpendicular_vector: Option<[f64; 2]> = None; // Заполни: подбери ненулевой перпендикулярный вектор
    let perpendicular_vector: [f64; 2] = perpendicular_vector.expect("заполни ответ перед запуском теста");
    let expected_distance: Option<f64> = None; // Заполни: вычисли расстояние до выбранного вектора
    let expected_distance: f64 = expected_distance.expect("заполни ответ перед запуском теста");

    assert_eq!(dot_product(&first_vector, &perpendicular_vector), Ok(0.0));
    assert!(perpendicular_vector.iter().any(|&coordinate| coordinate != 0.0));
    assert_eq!(sum_of_absolute_coordinates(&first_vector), 7.0);
    assert_eq!(vector_length(&first_vector), 5.0);
    assert!(check_f64_eq_1e_minus_10(
        distance_between_points(&first_vector, &perpendicular_vector).unwrap(),
        expected_distance
    ));
    assert_eq!(cosine_similarity(&first_vector, &perpendicular_vector), Ok(0.0));
}
