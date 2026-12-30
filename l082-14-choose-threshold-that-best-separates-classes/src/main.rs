// Урок 082. Перебирать пороги признака и оценивать смешанность получившихся групп с учётом их
// размеров.
// Выбираем лучшее разделение — основу одного узла дерева решений.

fn main() {
    let mut best: (f64, f64) = (f64::INFINITY, 0.0);
    let data: [(f64, bool); 4] = [(1.0, false), (2.0, false), (3.0, true), (4.0, true)];
    for threshold in [1.5, 2.5, 3.5] {
        let samples_below_threshold: Vec<&(f64, bool)> = data.iter().filter(|sample| sample.0 < threshold).collect();
        let samples_at_or_above_threshold: Vec<&(f64, bool)> = data.iter().filter(|sample| sample.0 >= threshold).collect();
        assert!(
            !samples_below_threshold.is_empty() && !samples_at_or_above_threshold.is_empty(),
            "порог должен оставлять примеры с обеих сторон"
        );
        let positive_share_below_threshold: f64 =
            samples_below_threshold.iter().filter(|sample| sample.1).count() as f64 / samples_below_threshold.len() as f64;
        let positive_share_at_or_above_threshold: f64 =
            samples_at_or_above_threshold.iter().filter(|sample| sample.1).count() as f64 / samples_at_or_above_threshold.len() as f64;
        let class_mixing_below_threshold: f64 = 2.0 * positive_share_below_threshold * (1.0 - positive_share_below_threshold);
        let class_mixing_at_or_above_threshold: f64 = 2.0 * positive_share_at_or_above_threshold * (1.0 - positive_share_at_or_above_threshold);
        let weighted_binary_class_mixing: f64 = (samples_below_threshold.len() as f64 * class_mixing_below_threshold
            + samples_at_or_above_threshold.len() as f64 * class_mixing_at_or_above_threshold)
            / data.len() as f64;
        println!(
            "Порог {threshold}: слева {} объектов, Джини {class_mixing_below_threshold:.3}; справа {} объектов, Джини {class_mixing_at_or_above_threshold:.3}; взвешенный итог {weighted_binary_class_mixing:.3}",
            samples_below_threshold.len(),
            samples_at_or_above_threshold.len()
        );
        if weighted_binary_class_mixing < best.0 {
            best = (weighted_binary_class_mixing, threshold);
        }
    }

    println!("Лучший порог={}, смешанность={}", best.1, best.0);
    assert_eq!(best, (0.0, 2.5));
    for &(value, class) in &data {
        println!("Значение={value}, класс={class}, правая ветвь={}", value >= best.1);
        assert_eq!(value >= best.1, class);
    }
}

// Чему учит этот урок:
// Учимся перебирать пороги признака и оценивать смешанность получившихся групп с учётом их
// размеров.
// Выбираем лучшее разделение — основу одного узла дерева решений.
