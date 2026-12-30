// Урок 089. Обучать простые пороговые правила на разных выборках с повторениями.
// Объединяем их ответы голосованием и вычисляем также ответ одной модели для сопоставления.

fn bootstrap(data: &[(f64, bool)], seed: u64) -> Vec<(f64, bool)> {
    let mut state = seed;
    (0..data.len())
        .map(|_| {
            state = state.wrapping_mul(6364136223846793005).wrapping_add(1);
            data[(state % data.len() as u64) as usize]
        })
        .collect()
}

fn predict((threshold, reverse): (f64, bool), feature: f64) -> bool {
    let right_branch = feature >= threshold;
    if reverse { !right_branch } else { right_branch }
}

fn fit(sample: &[(f64, bool)]) -> (f64, bool) {
    let mut fewest_errors = usize::MAX;
    let mut best = (0.0, false);
    for &(threshold, _) in sample {
        // Перебираем оба варианта: плюс справа от порога или слева.
        for reverse in [false, true] {
            let candidate = (threshold, reverse);
            let errors = sample.iter().filter(|&&(feature, target)| predict(candidate, feature) != target).count();
            if errors < fewest_errors {
                fewest_errors = errors;
                best = candidate;
            }
        }
    }
    best
}

fn main() {
    let data: [(f64, bool); 6] = [(0.0, false), (1.0, false), (2.0, true), (3.0, true), (4.0, false), (5.0, true)];

    let models: [(f64, bool); 9] = std::array::from_fn(|index| {
        let sample = bootstrap(&data, (index + 1) as u64);
        let model = fit(&sample);
        println!("Модель {}: выборка={sample:?}, порог={}, инверсия={}", index + 1, model.0, model.1);
        model
    });
    assert!(models.iter().any(|model| *model != models[0]));
    for feature in [0.5, 2.5, 4.5] {
        let votes = models.map(|model| predict(model, feature));
        let positives = votes.iter().filter(|&&vote| vote).count();
        let ensemble = positives * 2 > votes.len();
        println!(
            "x={feature}: первая модель={}, голосов за плюс={positives}/{}, итог={ensemble}",
            votes[0],
            votes.len()
        );
        if feature == 0.5 {
            assert!(!ensemble);
        }
        if feature == 2.5 {
            assert!(ensemble);
        }
    }
}

// Чему учит этот урок:
// Учимся обучать простые пороговые правила на разных выборках с повторениями.
// Объединяем их ответы голосованием и вычисляем также ответ одной модели для сопоставления.
