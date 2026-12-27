//! Наблюдатель за шагами
fn main() {
    let traces = [[(2, 3, 5), (5, 4, 9)], [(2, 3, 6), (6, 4, 9)], [(2, 3, 5), (5, 4, 8)]];
    let labels = [false, true, true];
    let answer_only = traces.map(|steps| steps[1].2 != 9);
    let full = traces.map(|steps| l354_79_process_outcome_supervision::check_steps(&steps).contains(&false));
    for flags in [answer_only, full] {
        let detected = flags.iter().zip(labels).filter(|(flag, error)| **flag && *error).count();
        println!("Тревоги {flags:?}, замечено {detected} из 2");
        assert!(!flags[0]);
    }
    assert_eq!(full, labels);
    assert_ne!(answer_only, labels);
}
