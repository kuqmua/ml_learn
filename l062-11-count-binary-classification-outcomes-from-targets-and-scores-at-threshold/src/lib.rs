//! Урок 062. Исходы классификации: сравнение оценок с порогом и подсчёт меток.

/// Порог превращает оценки в метки перед подсчётом исходов.
use l061_11_count_binary_classification_outcomes_from_targets_and_predictions::{BinaryClassificationCounts, count_classification_outcomes};

pub fn count_outcomes_at_threshold(truth: &[bool], class_scores: &[f64], threshold: f64) -> Result<BinaryClassificationCounts, &'static str> {
    if truth.len() != class_scores.len() {
        return Err("число оценок должно совпадать с числом ответов");
    }

    count_classification_outcomes(truth, &class_scores.iter().map(|&class_score| class_score >= threshold).collect::<Vec<_>>())
}
