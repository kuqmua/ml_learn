/// Вероятность выбрать хотя бы один успех без возвращения.
pub fn pass_at(total: usize, correct: usize, attempts: usize) -> f64 {
    assert!(correct <= total && attempts <= total && attempts > 0);
    let failures = total - correct;
    if attempts > failures {
        return 1.;
    }
    // Успех уже случился или впервые встретится на следующем шаге.
    // После taken неудач все correct успехов по-прежнему в архиве.
    let mut passed = 0.;
    for taken in 0..attempts {
        let next_if_no_success = correct as f64 / (total - taken) as f64;
        passed += (1. - passed) * next_if_no_success;
    }
    passed
}
#[test]
fn extremes() {
    assert_eq!(pass_at(5, 0, 3), 0.);
    assert_eq!(pass_at(5, 3, 3), 1.);
}
#[test]
fn one_success_is_included_in_a_fraction_of_samples() {
    let total = usize::MAX;
    for attempts in [1, 2, 10] {
        let expected = attempts as f64 / total as f64;
        assert!((pass_at(total, 1, attempts) / expected - 1.).abs() < 1e-12);
    }
}
