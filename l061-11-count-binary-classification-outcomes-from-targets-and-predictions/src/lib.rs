//! Урок 061. Подсчёт верных и ошибочных положительных и отрицательных прогнозов.

/// Четыре исхода бинарной классификации.

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
// Объявляем тип с данными, необходимыми для этого вычисления.
pub struct BinaryClassificationCounts {
    pub true_positives: usize,
    pub false_positives: usize,
    pub true_negatives: usize,
    pub false_negatives: usize,
}

/// Сопоставляем метку с прогнозом и считаем четыре исхода.
pub fn count_classification_outcomes(truth: &[bool], predicted: &[bool]) -> Result<BinaryClassificationCounts, &'static str> {
    if truth.len() != predicted.len() {
        return Err("число прогнозов должно совпадать с числом ответов");
    }
    let mut counts: BinaryClassificationCounts = BinaryClassificationCounts {
        true_positives: 0,

        false_positives: 0,

        true_negatives: 0,

        false_negatives: 0,
    };
    for truth_index in 0..truth.len() {
        match (truth[truth_index], predicted[truth_index]) {
            (true, true) => counts.true_positives += 1,

            (false, true) => counts.false_positives += 1,

            (false, false) => counts.true_negatives += 1,

            (true, false) => counts.false_negatives += 1,
        }
    }
    Ok(counts)
}

#[cfg(test)]
mod tests {

    #[test]
    // Определяем вычисление `separates_all_four_classification_outcomes` для этого примера.
    fn separates_all_four_classification_outcomes() {
        let counts: crate::BinaryClassificationCounts = super::count_classification_outcomes(&[true, false, true, false], &[true, true, false, false]).unwrap();
        assert_eq!(
            (counts.true_positives, counts.false_positives, counts.false_negatives, counts.true_negatives),
            (1, 1, 1, 1)
        );
        assert!(super::count_classification_outcomes(&[true], &[]).is_err());
    }
}
