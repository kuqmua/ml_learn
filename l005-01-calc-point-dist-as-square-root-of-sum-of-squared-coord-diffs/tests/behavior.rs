use lesson_float_comparison::check_f64_eq_1e_minus_12;

use l005_01_calc_point_dist_as_square_root_of_sum_of_squared_coord_diffs::distance_between_points;

#[test]
fn distance_extracts_root_of_squared_differences() {
    assert_eq!(distance_between_points(&[1.0, 2.0], &[4.0, 6.0]), Ok(5.0));
    assert_eq!(distance_between_points(&[4.0, 6.0], &[1.0, 2.0]), Ok(5.0));
    assert_eq!(distance_between_points(&[1.0, 2.0], &[1.0, 2.0]), Ok(0.0));
    assert!(check_f64_eq_1e_minus_12(
        distance_between_points(&[0.0, 0.0], &[1.0, 1.0]).unwrap(),
        2.0_f64.sqrt()
    ));
    assert!(distance_between_points(&[f64::NAN, 0.0], &[0.0, 0.0]).is_err());
}
