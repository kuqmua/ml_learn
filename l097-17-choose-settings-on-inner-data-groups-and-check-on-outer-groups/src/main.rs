// Урок 097. Вычислять внутренние оценки нескольких настроек, выбирать одну и проверять её на внешнем
// наборе.
// Внешние правильные ответы используются только после выбора числа соседей.

fn main() {
    fn predict(training: &[(f64, bool)], feature: f64, neighbor_count: usize) -> bool {
        let mut neighbors = training.to_vec();
        neighbors.sort_by(|left, right| (left.0 - feature).abs().total_cmp(&(right.0 - feature).abs()));
        neighbors[..neighbor_count].iter().filter(|example| example.1).count() * 2 > neighbor_count
    }
    let training = [(0.0, false), (1.0, false), (2.0, false), (3.0, true), (4.0, true), (5.0, true)];
    let inner_validation = [(0.5, false), (2.7, true), (4.5, true)];
    let outer_test = [(0.2, false), (3.5, true)];
    let mut best = (0, 0);
    for neighbor_count in [1, 3, 5] {
        let correct = inner_validation
            .iter()
            .filter(|&&(feature, target)| predict(&training, feature, neighbor_count) == target)
            .count();
        println!(
            "Внутренняя проверка: число соседей={neighbor_count}, верных={correct}/{}",
            inner_validation.len()
        );
        if best.0 == 0 || correct > best.1 {
            best = (neighbor_count, correct);
        }
    }
    // Для k-NN переобучение означает, что в базу соседей войдут все доступные обучающие строки.
    let outer_training = [training.as_slice(), inner_validation.as_slice()].concat();
    println!("Выбор завершён: k={}, в базе теперь {} строк.", best.0, outer_training.len());
    let correct = outer_test
        .iter()
        .filter(|&&(feature, target)| predict(&outer_training, feature, best.0) == target)
        .count();
    println!("Выбрали соседей: {}; внешняя проверка={correct}/{}", best.0, outer_test.len());
    assert_eq!(best.0, 1);
    assert_eq!(correct, 2);
}

// Чему учит этот урок:
// Учимся вычислять внутренние оценки нескольких настроек, выбирать одну и проверять её на внешнем
// наборе.
// Внешние правильные ответы используются только после выбора числа соседей.
