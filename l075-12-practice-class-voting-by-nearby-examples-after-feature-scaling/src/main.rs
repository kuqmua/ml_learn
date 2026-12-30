// Урок 075. Искать ближайшие примеры, сортировать расстояния и голосовать выбранным числом соседей.
// На дополнительном наборе проверяем, что приведение признаков к сопоставимому масштабу может
// изменить выбранный класс.

fn classify(examples: &[([f64; 2], bool)], query: [f64; 2], scales: [f64; 2], neighbor_count: usize) -> bool {
    assert!(neighbor_count > 0 && neighbor_count <= examples.len());
    assert!(scales.iter().all(|scale| scale.is_finite() && *scale > 0.0));
    let mut distances: Vec<_> = examples
        .iter()
        .map(|&(point, label)| {
            let first = (point[0] - query[0]) / scales[0];
            let second = (point[1] - query[1]) / scales[1];
            (first * first + second * second, label)
        })
        .collect();
    // У точек на одинаковом расстоянии сохраняется исходный порядок.
    distances.sort_by(|left, right| left.0.total_cmp(&right.0));
    let neighbors = &distances[..neighbor_count];
    let positives = neighbors.iter().filter(|(_, label)| *label).count();
    let prediction = positives * 2 > neighbor_count;
    println!("Масштабы={scales:?}, ближайшие (квадрат расстояния, класс)={neighbors:?}, голосов за плюс={positives}/{neighbor_count}, класс={prediction}");
    prediction
}

fn main() {
    let training_examples: [([f64; 2], bool); 4] = [([0.0, 0.0], false), ([0.0, 1.0], false), ([2.0, 2.0], true), ([2.0, 3.0], true)];
    for neighbor_count in [1, 3] {
        assert!(classify(&training_examples, [1.8, 2.1], [1.0, 1.0], neighbor_count));
    }

    // Признак 2 измерен в тысячных долях других единиц: без масштаба он подавляет признак 1.
    let examples = [([0.0_f64, 900.0], false), ([2.0, 1000.0], true)];
    let query_point = [0.0_f64, 1000.0];
    for scales in [[1.0_f64, 1.0], [1.0, 1000.0]] {
        let prediction = classify(&examples, query_point, scales, 1);
        assert_eq!(prediction, scales[1] == 1.0);
    }
}

// Чему учит этот урок:
// Учимся искать ближайшие примеры, сортировать расстояния и голосовать выбранным числом соседей.
// На дополнительном наборе проверяем, что приведение признаков к сопоставимому масштабу может
// изменить выбранный класс.
