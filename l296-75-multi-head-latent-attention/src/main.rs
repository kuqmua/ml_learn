//! Сжимаем признаки истории
fn main() {
    let history = [[1, 2, 3], [3, 2, 1]];
    let cache = history.map(|[first, middle, last]| [first + last, middle]);
    let projections = cache.map(|[left, right]| ([left, right], [left - right, left + right]));
    println!("Кэш {cache:?} → (ключ, значение) {projections:?}");
    assert_eq!(projections[0], ([4, 2], [2, 6]));
    assert_eq!(cache[0], cache[1]);
}
