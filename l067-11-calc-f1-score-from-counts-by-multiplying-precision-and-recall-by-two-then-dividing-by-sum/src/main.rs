// F1 из счётчиков: вычисление точности и полноты и их гармонического среднего.

use lesson_float_comparison::check_f64_eq_1e_minus_12;

use l061_11_count_binary_classification_outcomes_from_targets_and_predictions::BinaryClassificationCounts;
use l067_11_calc_f1_score_from_counts_by_multiplying_precision_and_recall_by_two_then_dividing_by_sum::f1_from_counts;

fn main() {
    let counts = BinaryClassificationCounts {
        true_positives: 3,
        false_positives: 1,
        true_negatives: 4,
        false_negatives: 2,
    };

    let f1_score = f1_from_counts(counts).unwrap();
    assert!(check_f64_eq_1e_minus_12(f1_score, 2.0 / 3.0));
    let no_positive_predictions = BinaryClassificationCounts {
        true_positives: 0,
        false_positives: 0,
        true_negatives: 4,
        false_negatives: 2,
    };
    assert_eq!(f1_from_counts(no_positive_predictions), None);
    println!("F1 по счётчикам = {f1_score:?}");
}

// Чему учит этот урок:
// Учимся получать F1 из счётчиков верных находок, ложных тревог и пропусков.
// Соединяем уже знакомые функции метрик и учитываем случай без положительных прогнозов.
