//! Урок 092. Кодирование категории: среднее предыдущих ответов без ответа текущей строки.

/// Для каждой категории берём среднее по её предыдущим ответам.
/// Начальное среднее с весом 2 учитываем как два условных ответа.
/// Ответ текущей строки добавляем только после расчёта её признака.
pub fn encode_from_previous_targets<const EXAMPLE_COUNT: usize>(
    categories: &[&str; EXAMPLE_COUNT],
    targets: &[f64; EXAMPLE_COUNT],
    initial_target_average: f64,
    initial_average_weight: f64,
) -> Result<[f64; EXAMPLE_COUNT], &'static str> {
    if initial_average_weight <= 0.0 || !initial_average_weight.is_finite() {
        return Err("Вес начального среднего должен быть положительным конечным числом");
    }
    if !initial_target_average.is_finite() {
        return Err("Начальное среднее должно быть конечным числом");
    }
    let initial_target_sum = initial_target_average * initial_average_weight;
    let mut target_statistics_by_category = std::collections::BTreeMap::<&str, (f64, usize)>::new();
    let mut category_averages: Vec<f64> = Vec::with_capacity(categories.len());
    for (&category, &target) in categories.iter().zip(targets) {
        if !target.is_finite() {
            return Err("метка должна быть конечным числом");
        }
        let (previous_target_sum, previous_example_count) = target_statistics_by_category.entry(category).or_default();
        let total_target_sum = initial_target_sum + *previous_target_sum;
        let total_weight = initial_average_weight + *previous_example_count as f64;
        category_averages.push(total_target_sum / total_weight);

        *previous_target_sum += target;
        *previous_example_count += 1;
    }
    Ok(category_averages.try_into().expect("ожидалось по одному среднему на каждую строку"))
}

#[cfg(test)]
mod tests {
    #[test]
    fn current_target_cannot_enter_own_encoding() {
        let original_encoding: [f64; 2] = super::encode_from_previous_targets(&["a", "a"], &[0.0, 1.0], 0.5, 1.0).unwrap();
        assert_eq!(original_encoding[0], 0.5);
        assert_eq!(original_encoding[1], 0.25);
        assert_eq!(
            original_encoding[1],
            super::encode_from_previous_targets(&["a", "a"], &[0.0, 0.0], 0.5, 1.0,).unwrap()[1]
        );
    }
}
