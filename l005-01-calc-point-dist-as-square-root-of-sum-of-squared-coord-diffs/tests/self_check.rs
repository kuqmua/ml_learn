use lesson_float_comparison::check_f64_eq_1e_minus_10;

use l005_01_calc_point_dist_as_square_root_of_sum_of_squared_coord_diffs::distance_between_points;

#[test]
#[ignore = "сначала вычисли расстояние вручную, затем запусти тест с --ignored"]
fn predict_distance_and_check_symmetry() {
    let expected_distance: Option<f64> = None; // Заполни: расстояние между [1, 2] и [4, 6]
    let expected_distance: f64 = expected_distance.expect("заполни ответ перед запуском теста");
    let point1: [f64; 2] = [1.0, 2.0];
    let point2: [f64; 2] = [4.0, 6.0];
    assert!(check_f64_eq_1e_minus_10(distance_between_points(&point1, &point2).unwrap(), expected_distance));
    assert_eq!(distance_between_points(&point1, &point2), distance_between_points(&point2, &point1));
    assert_eq!(distance_between_points(&point1, &point1), Ok(0.0));
}
