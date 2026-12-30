// Урок 099. Выполнять вложенную проверку: внутри каждой внешней обучающей части заново выбирать
// настройку.
// Сохраняем доли классов, считаем подготовку только по текущему обучению и проверяем, что каждый
// объект стал внешним проверочным ровно один раз.

fn main() {
    fn groups(data: &[(f64, bool)], count: usize) -> Vec<Vec<usize>> {
        let mut result = vec![Vec::new(); count];
        let mut seen = [0; 2];
        for (samples_index, &(_, class)) in data.iter().enumerate() {
            let class = usize::from(class);
            result[seen[class] % count].push(samples_index);
            seen[class] += 1;
        }
        result
    }
    fn evaluate(training: &[(f64, bool)], validation: &[(f64, bool)], neighbor_count: usize) -> (f64, f64) {
        assert!(neighbor_count > 0 && neighbor_count <= training.len());
        // Общий сдвиг сокращается в расстоянии. Поэтому проверяем сам центр, а не только точность.
        let mean = training.iter().map(|example| example.0).sum::<f64>() / training.len() as f64;
        let correct = validation
            .iter()
            .filter(|&&(feature, target)| {
                let query = feature - mean;
                let mut neighbors: Vec<_> = training.iter().map(|&(value, target)| ((value - mean - query).abs(), target)).collect();
                neighbors.sort_by(|left, right| left.0.total_cmp(&right.0));
                (neighbors[..neighbor_count].iter().filter(|example| example.1).count() * 2 > neighbor_count) == target
            })
            .count();
        (mean, correct as f64 / validation.len() as f64)
    }
    let data = [
        (0.0, false),
        (1.0, false),
        (2.0, false),
        (3.0, false),
        (4.0, false),
        (5.0, false),
        (10.0, true),
        (11.0, true),
        (12.0, true),
        (13.0, true),
        (14.0, true),
        (15.0, true),
    ];
    let mut checked = vec![0; data.len()];
    let mut outer_scores = Vec::new();
    for (fold, outer_indices) in groups(&data, 3).iter().enumerate() {
        let outer_training: Vec<_> = data
            .iter()
            .enumerate()
            .filter(|(example_index, _)| !outer_indices.contains(example_index))
            .map(|(_, example)| *example)
            .collect();
        let outer_validation: Vec<_> = outer_indices
            .iter()
            .map(|&example_index| {
                checked[example_index] += 1;
                data[example_index]
            })
            .collect();
        assert_eq!(outer_validation.iter().filter(|example| example.1).count(), 2);
        println!("Внешняя группа {fold}: отложены строки {outer_indices:?}");
        let inner_groups = groups(&outer_training, 2);
        let mut best = (1, -1.0);
        for neighbor_count in [1, 3] {
            let mut sum = 0.0;
            for inner_indices in &inner_groups {
                let training: Vec<_> = outer_training
                    .iter()
                    .enumerate()
                    .filter(|(example_index, _)| !inner_indices.contains(example_index))
                    .map(|(_, example)| *example)
                    .collect();
                let validation: Vec<_> = inner_indices.iter().map(|&example_index| outer_training[example_index]).collect();
                let (center, inner_score) = evaluate(&training, &validation, neighbor_count);
                println!(
                    "  Внутри: размер обучения={}, центр={center}; размер проверки={}, accuracy={inner_score}",
                    training.len(),
                    validation.len()
                );
                sum += inner_score;
            }
            let score = sum / inner_groups.len() as f64;
            println!("Внешняя группа {fold}: внутренняя оценка число соседей={neighbor_count}: {score}");
            if score > best.1 {
                best = (neighbor_count, score);
            }
        }
        // Внешние группы 0, 1, 2 исключают соответственно меньшие, средние и большие значения обоих классов.
        let (outer_mean, score) = evaluate(&outer_training, &outer_validation, best.0);
        assert_eq!(outer_mean, [8.0, 7.5, 7.0][fold]);
        outer_scores.push(score);
        println!(
            "Группа {fold}: выбрали число соседей={}, пересчитали центр={outer_mean}, внешняя точность={score}",
            best.0
        );
    }
    assert!(checked.iter().all(|&validation_count| validation_count == 1));
    assert!(outer_scores.iter().all(|&score| score == 1.0));
    println!("Средняя внешняя точность={}", outer_scores.iter().sum::<f64>() / outer_scores.len() as f64);
}

// Чему учит этот урок:
// Учимся выполнять вложенную проверку: внутри каждой внешней обучающей части заново выбирать
// настройку.
// Сохраняем доли классов, считаем подготовку только по текущему обучению и проверяем, что каждый
// объект стал внешним проверочным ровно один раз.
