/// Вероятность выбрать хотя бы один успех без возвращения.
pub fn pass_at(total: usize, correct: usize, attempts: usize) -> f64 {
    assert!(correct <= total && attempts <= total && attempts > 0);
    let failures = total - correct;
    if attempts > failures {
        return 1.;
    }
    1. - (0..attempts).map(|taken| (failures - taken) as f64 / (total - taken) as f64).product::<f64>()
}
#[test]
fn extremes() {
    assert_eq!(pass_at(5, 0, 3), 0.);
    assert_eq!(pass_at(5, 3, 3), 1.);
}
