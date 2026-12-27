/// В этом макете на устройстве ровно два последовательных эксперта.
pub fn owner(expert: usize) -> usize {
    expert / 2
}
#[test]
fn adjacent_devices() {
    assert_eq!(owner(1), 0);
    assert_eq!(owner(2), 1);
}
