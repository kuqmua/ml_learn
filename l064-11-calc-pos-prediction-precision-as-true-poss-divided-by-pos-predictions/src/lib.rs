//! Урок 064. Проверяем, как часто положительным прогнозам можно доверять.
//! Берём только случаи, где модель сказала «да», и считаем среди них долю верных.
//! Если из 10 срабатываний верны 8, получаем 0.8; остальные 2 — ложные тревоги.
//! Значение 1 означает отсутствие ложных тревог. Если срабатываний нет, возвращаем None.

use l061_11_count_binary_classification_outcomes_from_targets_and_predictions::BinaryClassificationCounts;

pub fn positive_prediction_precision(counts: BinaryClassificationCounts) -> Option<f64> {
    let predicted_positives: usize = counts.true_positives + counts.false_positives;
    if predicted_positives == 0 {
        None
    } else {
        Some(counts.true_positives as f64 / predicted_positives as f64)
    }
}
