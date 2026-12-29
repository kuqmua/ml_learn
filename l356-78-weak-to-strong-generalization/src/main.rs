//! Учимся на шумной разметке
fn main() {
    let noisy_labels = [[0, 0, 1], [1, 1, 0], [1, 0, 1]];
    let majority_label_by_group = noisy_labels.map(|labels| i32::from(labels.iter().sum::<i32>() >= 2));
    let student_predictions = [0, 1, 2].map(|group| majority_label_by_group[group]);
    let correct_labels = [0, 1, 1];
    let count_correct_predictions = |predictions: [i32; 3]| {
        predictions
            .iter()
            .zip(correct_labels)
            .filter(|(prediction, correct_label)| **prediction == *correct_label)
            .count()
    };
    let teacher_predictions = [0, 0, 1];
    println!(
        "Правило {majority_label_by_group:?}, учитель {}, ученик {}",
        count_correct_predictions(teacher_predictions),
        count_correct_predictions(student_predictions)
    );
    assert_eq!(
        (count_correct_predictions(teacher_predictions), count_correct_predictions(student_predictions)),
        (2, 3)
    );
}
