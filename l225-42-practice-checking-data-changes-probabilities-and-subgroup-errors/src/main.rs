// Урок 225. Проверяем сдвиг данных, качество по подгруппам и вероятностные прогнозы.
// Эти проверки отвечают на разные вопросы; одна не заменяет другую.

fn main() {
    // (группа, правильный класс, вероятность положительного класса)
    let cases = [
        ("A", true, 0.9_f64),
        ("A", false, 0.1),
        ("A", true, 0.8),
        ("A", false, 0.2),
        ("B", true, 0.4),
        ("B", false, 0.7),
        ("B", true, 0.6),
        ("B", false, 0.3),
    ];
    let mut accuracies = Vec::new();
    for group in ["A", "B"] {
        let rows: Vec<_> = cases.iter().filter(|row| row.0 == group).collect();
        let correct = rows.iter().filter(|row| (row.2 >= 0.5) == row.1).count();
        let accuracy = correct as f64 / rows.len() as f64;
        let probability_error = rows
            .iter()
            .map(|row| {
                let expected = if row.1 { 1.0 } else { 0.0 };
                (row.2 - expected).powi(2)
            })
            .sum::<f64>()
            / rows.len() as f64;
        println!(
            "Группа {group}: верных {correct}/{}, точность={accuracy:.2}, Brier score={probability_error:.3}",
            rows.len()
        );
        accuracies.push(accuracy);
    }
    assert_eq!(accuracies, vec![1.0, 0.5]);

    // Калибровка: сравниваем среднюю заявленную вероятность с частотой события.
    // Ошибка вероятностей выше не заменяет это сравнение.
    for (bin_count, expected_gap) in [(2, 0.0), (4, 0.15), (10, 0.325)] {
        let mut weighted_gap = 0.0;
        for bin in 0..bin_count {
            let lower = bin as f64 / bin_count as f64;
            let upper = (bin + 1) as f64 / bin_count as f64;
            let last = bin + 1 == bin_count;
            let rows: Vec<_> = cases.iter().filter(|row| row.2 >= lower && (row.2 < upper || (last && row.2 == 1.0))).collect();
            if rows.is_empty() {
                continue;
            }
            let events = rows.iter().filter(|row| row.1).count();
            let mean_probability = rows.iter().map(|row| row.2).sum::<f64>() / rows.len() as f64;
            let event_frequency = events as f64 / rows.len() as f64;
            let gap = (mean_probability - event_frequency).abs();
            weighted_gap += rows.len() as f64 / cases.len() as f64 * gap;
            let end = if last { ']' } else { ')' };
            println!(
                "Интервал [{lower}; {upper}{end}: прогноз {mean_probability:.3}, единиц {events}/{} = {event_frequency:.3}",
                rows.len()
            );
        }
        println!("Интервалов {bin_count}, средний модуль разрыва с учётом размеров групп (ECE): {weighted_gap:.4}");
        assert!((weighted_gap - expected_gap).abs() < 1e-12);
    }
    println!("Прогнозы не менялись. В широких интервалах ошибки разного знака компенсируются, в узких мало наблюдений.");
    // Наглядный контрпример: класс угадан у всех, но вероятность 0.6 не равна частоте 1.
    let confident_cases = [(true, 0.6_f64); 4];
    assert!(confident_cases.iter().all(|&(truth, probability)| (probability >= 0.5) == truth));
    let mean_probability = confident_cases.iter().map(|row| row.1).sum::<f64>() / 4.0;
    let frequency = 1.0;
    assert!(frequency - mean_probability > 0.3);
    println!("Контрпример: точность=1, заявлено {mean_probability}, наблюдаемая частота={frequency}");

    // Сдвиг входного признака: сравниваем доли в одинаковых интервалах.
    let reference = [0.1_f64, 0.2, 0.3, 0.4, 0.6, 0.7, 0.8, 0.9];
    let shifted = [0.6_f64, 0.65, 0.7, 0.75, 0.8, 0.85, 0.9, 0.95];
    let histogram = |values: &[f64]| {
        let lower_count = values.iter().filter(|&&value| value < 0.5).count();
        [
            lower_count as f64 / values.len() as f64,
            (values.len() - lower_count) as f64 / values.len() as f64,
        ]
    };
    let reference_shares = histogram(&reference);
    for (label, current, expected) in [("без сдвига", &reference, 0.0), ("со сдвигом", &shifted, 0.5)] {
        let current_shares = histogram(current);
        let distribution_change = (0..2)
            .map(|bin_index| (reference_shares[bin_index] - current_shares[bin_index]).abs())
            .sum::<f64>()
            / 2.0;
        assert_eq!(distribution_change, expected);
        println!("{label}, примеров={}: доли={current_shares:?}, сдвиг={distribution_change}", current.len());
    }
    println!("Малые группы показывают расчёт; по четырём наблюдениям нельзя уверенно судить о калибровке в целом.");
}

// Чему учит этот урок:
// Отдельно сравниваем распределения входов, ошибки по группам и вероятности с частотами.
// Видим, что хорошая точность классов ещё не означает совпадения вероятностей и частот.
// Указываем размеры выборок: эти маленькие примеры не доказывают качество модели на всей популяции.
