// Урок 062. Получать четыре счётчика результатов классификации из оценок модели и выбранного порога.
// Сравнение порогов помогает увидеть изменение числа ложных тревог и пропусков.

use l062_11_count_binary_classification_outcomes_from_targets_and_scores_at_threshold::count_outcomes_at_threshold;

fn main() {
    let truth = [true, false, true, false];
    let class_scores = [0.9, 0.6, 0.4, 0.1];
    for (threshold, expected) in [(0.4, [2, 1, 0, 1]), (0.5, [1, 1, 1, 1]), (0.7, [1, 0, 1, 2])] {
        let counts = count_outcomes_at_threshold(&truth, &class_scores, threshold).unwrap();
        let outcomes = [counts.true_positives, counts.false_positives, counts.false_negatives, counts.true_negatives];
        println!("Порог {threshold}: [TP, FP, FN, TN] = {outcomes:?}");
        assert_eq!(outcomes, expected);
    }
}

// Чему учит этот урок:
// Учимся получать четыре счётчика результатов классификации из оценок модели и выбранного порога.
// Сравнение порогов помогает увидеть изменение числа ложных тревог и пропусков.
