/// Проверяем только локальные равенства, без связи с условием задачи.
pub fn check_steps(steps: &[(i32, i32, i32)]) -> Vec<bool> {
    steps.iter().map(|&(left, right, claimed)| left.checked_add(right) == Some(claimed)).collect()
}
#[test]
fn separate_marks() {
    assert_eq!(check_steps(&[(2, 3, 5), (5, 4, 8)]), [true, false]);
    assert_eq!(check_steps(&[(i32::MAX, 1, i32::MIN)]), [false]);
}
