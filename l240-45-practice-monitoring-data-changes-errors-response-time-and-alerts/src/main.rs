// Урок 240. Соединять оценку изменения распределения, качество по новым ответам, время прогноза и
// порог предупреждения.
// Сравниваем неизменный и сдвинутый наборы и показываем размеры выборок вместе с полученными
// показателями.

use lesson_float_comparison::check_f64_eq_1e_minus_12;

fn main() {
    fn calculate_shares_of_feature_values_in_three_bins(data: &[f64]) -> [f64; 3] {
        assert!(!data.is_empty() && data.iter().all(|value| value.is_finite()));
        let mut bin_counts: [f64; 3] = [0.0; 3];
        for &feature_value in data {
            let histogram_bin: usize = if feature_value < 0.0 {
                0
            } else if feature_value < 1.0 {
                1
            } else {
                2
            };
            bin_counts[histogram_bin] += 1.0;
        }
        for group_share in &mut bin_counts {
            *group_share /= data.len() as f64;
        }
        bin_counts
    }
    /// Индекс стабильности популяции (PSI): суммируем (current−reference)·ln(current/reference) по долям трёх интервалов, ограничивая доли снизу.
    fn distribution_shift_score(reference: &[f64], current: &[f64]) -> f64 {
        let reference_group_shares: [f64; 3] = calculate_shares_of_feature_values_in_three_bins(reference);
        let current_group_shares: [f64; 3] = calculate_shares_of_feature_values_in_three_bins(current);
        let mut distribution_shift_score: f64 = 0.0;
        for bin_index in 0..reference_group_shares.len() {
            // Пустая корзина дала бы логарифм нуля. Нижняя граница влияет на величину PSI.
            let before = reference_group_shares[bin_index].max(1e-6);
            let after = current_group_shares[bin_index].max(1e-6);
            let contribution = (after - before) * (after / before).ln();
            println!("Интервал {bin_index}: доли для расчёта {before:.6} → {after:.6}, вклад PSI {contribution:.4}");
            distribution_shift_score += contribution;
        }
        distribution_shift_score
    }

    let reference: [f64; 6] = [-1.0, -0.5, 0.1, 0.2, 1.2, 1.5];
    let stable: [f64; 6] = reference;
    let shifted: [f64; 6] = [1.1, 1.2, 1.3, 1.4, 1.5, 1.6];
    println!("Границы интервалов: меньше 0, от 0 до 1 без единицы, от 1 включительно.");
    let stable_score = distribution_shift_score(&reference, &stable);
    let shifted_score = distribution_shift_score(&reference, &shifted);
    assert!(check_f64_eq_1e_minus_12(stable_score, 0.0));
    assert!(shifted_score > 0.2);
    let targets = [true, false, true, false];
    let features = [-1.0_f64, -2.0, 3.0, 4.0];
    let start = std::time::Instant::now();
    let predictions = std::hint::black_box(features).map(|feature| feature >= 0.0);
    std::hint::black_box(&predictions);
    let duration = start.elapsed();
    let correct = targets.iter().zip(predictions).filter(|(target, prediction)| **target == *prediction).count();
    println!(
        "Наблюдений эталона={}, новых={}; сдвиг без изменений={stable_score}, после изменения={shifted_score:.4}",
        reference.len(),
        shifted.len()
    );
    println!(
        "Свежих размеченных примеров={}, точность={}; время прогнозов={duration:?}; предупреждение о сдвиге={}",
        targets.len(),
        correct as f64 / targets.len() as f64,
        shifted_score > 0.2
    );
    assert_eq!(correct, 2);
    // Три независимых сигнала. Время ниже — учебные замеры сервиса в мс.
    for (shift, accuracy, slow_requests) in [
        (shifted_score, None, 0),
        (stable_score, Some(0.5), 0),
        (stable_score, None, 5),
        (stable_score, None, 6),
        (shifted_score, Some(0.5), 6),
    ] {
        let mut times = [30; 100];
        times[..slow_requests].fill(80);
        times.sort();
        let p95 = times[94];
        println!("\nОкно: PSI={shift:.4}, медленных запросов {slow_requests}/100, p95={p95} мс.");
        if shift > 0.2 {
            println!("Сдвиг входов: проверьте источник признаков.");
        }
        match accuracy {
            Some(value) if value < 0.7 => println!("Низкая точность: разберите ошибки на размеченных данных."),
            Some(_) => println!("Точность не ниже порога."),
            None => println!("Метки ещё не поступили, точность неизвестна."),
        }
        if p95 > 40 {
            println!("Задержка p95={p95} мс: проверьте очередь и время обработки.");
        }
        assert_eq!(p95 > 40, slow_requests > 5);
    }
}

// Чему учит этот урок:
// Учимся соединять оценку изменения распределения, качество по новым ответам, время прогноза и
// порог предупреждения.
// Сравниваем неизменный и сдвинутый наборы и показываем размеры выборок вместе с полученными
// показателями.
