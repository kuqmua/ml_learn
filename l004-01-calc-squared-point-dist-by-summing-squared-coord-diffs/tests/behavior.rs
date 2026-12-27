use l004_01_calc_squared_point_dist_by_summing_squared_coord_diffs::squared_distance;

#[test]
fn known_distance_symmetry_translation_and_scaling() {
    let first_point = [-1.0, 2.0, 3.0];
    let second_point = [2.0, 6.0, 3.0];
    assert_eq!(squared_distance(&first_point, &second_point), Ok(25.0));
    assert_eq!(squared_distance(&second_point, &first_point), Ok(25.0));
    assert_eq!(squared_distance(&first_point, &first_point), Ok(0.0));
    assert_eq!(squared_distance(&[9.0, 12.0, 13.0], &[12.0, 16.0, 13.0]), Ok(25.0));
    assert_eq!(squared_distance(&[-2.0, 4.0, 6.0], &[4.0, 12.0, 6.0]), Ok(100.0));
}

#[test]
fn invalid_coordinates_are_rejected() {
    assert!(squared_distance(&[], &[]).is_err());
    assert!(squared_distance(&[f64::NAN], &[1.0]).is_err());
    assert!(squared_distance(&[f64::MAX], &[-f64::MAX]).is_err());
}
