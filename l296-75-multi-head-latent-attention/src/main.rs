//! Сжимаем признаки истории
fn main() {
    let history = [[1, 2, 3, 1], [3, 2, 1, 1], [2, 1, 3, 2]];
    let cache = history.map(|[first, middle, last, extra]| [first + last, middle, extra]);
    let projections = cache.map(|[left, right, extra]| ([left, right, extra], [left - right, left + right, 2 * extra]));
    println!("Кэш {cache:?} → (ключ, значение) {projections:?}");
    assert_eq!(projections[0], ([4, 2, 1], [2, 6, 2]));
    assert_eq!(cache[0], cache[1]);
}
