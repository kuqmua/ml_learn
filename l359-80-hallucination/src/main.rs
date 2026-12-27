//! Ошибка или отказ от догадки
fn main() {
    let truth = ['А', 'Б', 'В', 'Г'];
    for last in [Some('А'), None] {
        let predictions = [Some('А'), Some('Б'), Some('В'), last];
        let answered = predictions.iter().flatten().count();
        let correct = predictions.iter().zip(truth).filter(|(prediction, label)| **prediction == Some(*label)).count();
        println!(
            "Верно {correct}, ошибок {}, пропусков {}, покрытие {}",
            answered - correct,
            truth.len() - answered,
            answered as f64 / truth.len() as f64
        );
        assert_eq!(correct, 3);
        assert_eq!(answered - correct, usize::from(last.is_some()));
    }
}
