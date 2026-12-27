//! Проверка модели-судьи
fn main() {
    let human = [true, false, true, false];
    let judge = [true, true, true, false];
    let mismatches: Vec<_> = human
        .iter()
        .zip(judge)
        .enumerate()
        .filter_map(|(id, (label, verdict))| (*label != verdict).then_some(id + 1))
        .collect();
    println!("Расхождения {mismatches:?}, совпало {} из {}", human.len() - mismatches.len(), human.len());
    assert_eq!(mismatches, [2]);
}
