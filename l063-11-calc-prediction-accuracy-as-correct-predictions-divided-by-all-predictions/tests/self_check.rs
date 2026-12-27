use lesson_float_comparison::check_f64_eq_1e_minus_12;

use l061_11_count_binary_classification_outcomes_from_targets_and_predictions::BinaryClassificationCounts;
use l063_11_calc_prediction_accuracy_as_correct_predictions_divided_by_all_predictions::prediction_accuracy;

#[test]
#[ignore = "сначала вычисли ответ вручную, затем запусти с --ignored"]
fn predict_result_before_running() {
    // Вычисли accuracy для TP=3, FP=2, TN=4, FN=1.
    let expected: Option<f64> = None;
    let expected = expected.expect("впиши ответ перед запуском");
    assert!(check_f64_eq_1e_minus_12(
        prediction_accuracy(BinaryClassificationCounts {
            true_positives: 3,
            false_positives: 2,
            true_negatives: 4,
            false_negatives: 1,
        },)
        .unwrap(),
        expected
    ));
}
