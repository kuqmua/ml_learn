//! Проверяем проверяющего
fn main() {
    let steps = [(2, 3, 6), (6, 4, 9)];
    let reported = steps.map(|(left, right, claim)| left + right > claim);
    let valid = l354_79_process_outcome_supervision::check_steps(&steps);
    let missed: Vec<_> = valid
        .iter()
        .zip(reported)
        .enumerate()
        .filter_map(|(index, (correct, flag))| (!correct && !flag).then_some(index + 1))
        .collect();
    println!("Самопроверка отметила {reported:?}, корректность {valid:?}, пропуски {missed:?}");
    assert_eq!(missed, [1]);
}
