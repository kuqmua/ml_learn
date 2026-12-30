//! Ошибка или отказ от догадки
fn main() {
    let truth = ['А', 'Б', 'В', 'Г'];
    for (predictions, expected) in [
        ([Some('А'), Some('Б'), Some('В'), Some('А')], (3, 4)),
        ([Some('А'), Some('Б'), Some('В'), None], (3, 3)),
        (truth.map(Some), (4, 4)),
        ([None; 4], (0, 0)),
    ] {
        let answered = predictions.iter().flatten().count();
        let correct = predictions.iter().zip(truth).filter(|(prediction, label)| **prediction == Some(*label)).count();
        println!(
            "Верно {correct}, ошибок {}, пропусков {}, покрытие {}",
            answered - correct,
            truth.len() - answered,
            answered as f64 / truth.len() as f64
        );
        if answered == 0 {
            println!("Точность среди ответов не определена: ответов нет.");
        } else {
            println!("Точность среди ответов: {correct}/{answered} = {:.2}", correct as f64 / answered as f64);
        }
        assert_eq!((correct, answered), expected);
    }
}
