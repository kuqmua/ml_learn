//! Урок 065. Проверяем, сколько нужных случаев модель нашла.
//! Берём все примеры, где правильный ответ «да», и считаем долю обнаруженных моделью.
//! Если нужных случаев 10, а найдено 8, получаем 0.8: два случая пропущены.
//! Значение 1 означает, что найдены все. Если нужных случаев нет, возвращаем None.

use l061_11_count_binary_classification_outcomes_from_targets_and_predictions::BinaryClassificationCounts;

pub fn positive_class_recall(counts: BinaryClassificationCounts) -> Option<f64> {
    let actual_positives: usize = counts.true_positives + counts.false_negatives;
    if actual_positives == 0 {
        None
    } else {
        Some(counts.true_positives as f64 / actual_positives as f64)
    }
}
