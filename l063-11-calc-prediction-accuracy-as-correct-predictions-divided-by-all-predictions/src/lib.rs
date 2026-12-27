//! Урок 063. Считаем долю правильных ответов среди всех прогнозов.
//! Если из 10 прогнозов верны 8, получаем 8/10 = 0.8, то есть 80%.
//! Значение 1 означает, что верно всё; 0 — что всё неверно.
//! Если прогнозов нет, долю посчитать нельзя: функция возвращает None.

use l061_11_count_binary_classification_outcomes_from_targets_and_predictions::BinaryClassificationCounts;

pub fn prediction_accuracy(counts: BinaryClassificationCounts) -> Option<f64> {
    let all_prediction_count: usize = counts.true_positives + counts.false_positives + counts.true_negatives + counts.false_negatives;
    if all_prediction_count == 0 {
        None
    } else {
        Some((counts.true_positives + counts.true_negatives) as f64 / all_prediction_count as f64)
    }
}
