//! Точное среднее по распределению сбора, а не случайная выборка из архива.
fn importance_weights(behavior: [f64; 2], target: [f64; 2]) -> Option<[f64; 2]> {
    let mut weights = [0.; 2];
    for action in 0..2 {
        if target[action] == 0. {
            // Действие не вносит вклад в новое среднее, даже если его не было и раньше.
            continue;
        }
        if behavior[action] == 0. {
            return None;
        }
        weights[action] = target[action] / behavior[action];
    }
    Some(weights)
}

fn main() {
    let behavior = [0.5, 0.5];
    let rewards = [1., 0.];
    let original_mean = behavior[0] * rewards[0] + behavior[1] * rewards[1];
    for target in [behavior, [0.8, 0.2], [0.2, 0.8]] {
        let ratios: [f64; 2] = importance_weights(behavior, target).unwrap();
        let estimate = (0..2)
            .map(|action_index| behavior[action_index] * ratios[action_index] * rewards[action_index])
            .sum::<f64>();
        println!("Новая политика {target:?}, веса {ratios:?}, без поправки {original_mean}, с поправкой {estimate}");
        assert_eq!(estimate, target[0]);
    }
    let target = [0.8, 0.2];
    for behavior in [[0.1, 0.9], [0.01, 0.99], [0., 1.]] {
        match importance_weights(behavior, target) {
            Some(weights) => println!(
                "При сборе {behavior:?}: вес первого действия {}, вклад {}",
                weights[0],
                behavior[0] * weights[0] * rewards[0]
            ),
            None => println!("При сборе {behavior:?}: награда первого действия не наблюдалась. Оценка по архиву невозможна."),
        }
    }
}

#[test]
fn coverage_is_required_only_for_actions_used_by_target() {
    assert_eq!(importance_weights([0., 1.], [0.8, 0.2]), None);
    assert_eq!(importance_weights([0., 1.], [0., 1.]), Some([0., 1.]));
    assert_eq!(importance_weights([0.01, 0.99], [0.8, 0.2]).unwrap()[0], 80.);
}
