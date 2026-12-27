//! Оценка шагов и итога
fn main() {
    let solution = [(2, 3, 6), (6, 4, 9)];
    let steps = l354_79_process_outcome_supervision::check_steps(&solution);
    let outcome = solution.last().unwrap().2 == 2 + 3 + 4;
    println!("Шаги {steps:?}, правильный итог {outcome}");
    assert!(outcome);
    assert_eq!(steps, [false, false]);
}
