//! Учимся на шумной разметке
fn main() {
    let weak = [[0, 0, 1], [1, 1, 0]];
    let learned = weak.map(|labels| i32::from(labels.iter().sum::<i32>() >= 2));
    let student = [0, 1, 1].map(|group| learned[group]);
    let gold = [0, 1, 1];
    let score = |predictions: [i32; 3]| predictions.iter().zip(gold).filter(|(prediction, target)| **prediction == *target).count();
    let teacher = [0, 0, 1];
    println!("Правило {learned:?}, учитель {}, ученик {}", score(teacher), score(student));
    assert_eq!((score(teacher), score(student)), (2, 3));
}
