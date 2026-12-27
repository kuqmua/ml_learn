//! Фильтрация ответов учителя
fn main() {
    let proposed = [(2, 4), (3, 5), (2, 4), (4, 8)];
    let verified: Vec<_> = proposed.into_iter().filter(|(input, label)| 2 * input == *label).collect();
    let unique: std::collections::BTreeSet<_> = verified.iter().copied().collect();
    println!("Прошли проверку {verified:?}, уникальные {unique:?}");
    assert_eq!(unique.into_iter().collect::<Vec<_>>(), [(2, 4), (4, 8)]);
}
