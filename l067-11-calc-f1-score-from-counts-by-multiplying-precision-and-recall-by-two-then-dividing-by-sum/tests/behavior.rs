use lesson_float_comparison::check_f64_eq_1e_minus_12;

use l061_11_count_binary_classification_outcomes_from_targets_and_predictions::BinaryClassificationCounts;
use l067_11_calc_f1_score_from_counts_by_multiplying_precision_and_recall_by_two_then_dividing_by_sum::f1_from_counts;

#[test]
fn f1_combines_precision_and_recall_and_ignores_true_negatives() {
    for true_negatives in [0, 4, 1000] {
        assert!(check_f64_eq_1e_minus_12(
            f1_from_counts(BinaryClassificationCounts {
                true_positives: 3,
                false_positives: 1,
                true_negatives,
                false_negatives: 2,
            })
            .unwrap(),
            2.0 / 3.0
        ));
    }
    assert_eq!(
        f1_from_counts(BinaryClassificationCounts {
            true_positives: 3,
            false_positives: 0,
            true_negatives: 5,
            false_negatives: 0
        }),
        Some(1.0)
    );
}

#[test]
fn undefined_components_or_zero_metric_sum_return_none() {
    for counts in [
        BinaryClassificationCounts {
            true_positives: 0,
            false_positives: 0,
            true_negatives: 4,
            false_negatives: 2,
        },
        BinaryClassificationCounts {
            true_positives: 0,
            false_positives: 2,
            true_negatives: 4,
            false_negatives: 0,
        },
        BinaryClassificationCounts {
            true_positives: 0,
            false_positives: 2,
            true_negatives: 4,
            false_negatives: 3,
        },
        BinaryClassificationCounts {
            true_positives: 0,
            false_positives: 0,
            true_negatives: 0,
            false_negatives: 0,
        },
    ] {
        assert_eq!(f1_from_counts(counts), None);
    }
}
