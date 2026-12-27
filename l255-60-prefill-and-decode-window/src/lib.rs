//! Последние позиции, доступные локальной голове, включая текущую.
pub fn visible_window(position: usize, width: usize) -> std::ops::RangeInclusive<usize> {
    assert!(width > 0);
    position.saturating_sub(width - 1)..=position
}
#[test]
fn first_and_last_windows() {
    assert_eq!(visible_window(0, 3), 0..=0);
    assert_eq!(visible_window(4, 3), 2..=4);
}
