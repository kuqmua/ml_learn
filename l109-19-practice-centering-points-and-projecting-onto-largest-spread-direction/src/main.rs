// Урок 109. Центрировать двумерные точки, находить направление наибольшего разброса и проецировать их
// на него.
// Считаем долю сохранённого разброса, чтобы оценить результат сокращения числа координат.

use lesson_float_comparison::check_f64_eq_1e_minus_10;

// Для четырёх точек на плоскости найдём центр, единичную ось и долю разброса.
// Как в уроке 108, при нулевом разбросе доля не определена.
fn fit(data: [[f64; 2]; 4]) -> Option<([f64; 2], [f64; 2], f64)> {
    let center = [0, 1].map(|column| {
        let values = data.map(|point| point[column]);
        values[0].midpoint(values[1]).midpoint(values[2].midpoint(values[3]))
    });
    let centered = data.map(|point| [point[0] - center[0], point[1] - center[1]]);
    // Один масштаб для обеих осей сохраняет углы. Делим до возведения в квадрат,
    // чтобы, например, отклонения порядка 1e-200 не превратились в нули.
    let scale = centered.iter().flatten().map(|value| value.abs()).fold(0.0, f64::max);
    if scale == 0.0 {
        return None;
    }

    // Урок 106: диагональ хранит суммы квадратов, вне диагонали — сумму произведений.
    // Общий делитель n−1 не влияет ни на направление, ни на долю разброса.
    let (mut horizontal, mut vertical, mut cross) = (0.0, 0.0, 0.0);
    for point in centered {
        let [first, second] = point.map(|value| value / scale);
        horizontal += first * first;
        vertical += second * second;
        cross += first * second;
    }

    // Для симметричной матрицы 2×2 сумма собственных значений равна следу,
    // а разность равна √((horizontal − vertical)² + 4·cross²).
    let total = horizontal + vertical;
    let difference = horizontal - vertical;
    let gap = difference.hypot(2.0 * cross);
    let largest = (total + gap) / 2.0;
    // У собственного вектора одна координата равна cross, вторая — разности
    // largest и меньшего элемента диагонали. Вычислим её без вычитания близких чисел.
    let dominant = (gap + difference.abs()) / 2.0;
    let axis = if gap == 0.0 {
        [1.0, 0.0] // Все направления равноценны, по соглашению берём горизонталь.
    } else if horizontal >= vertical {
        [dominant, cross]
    } else {
        [cross, dominant]
    };
    let length = axis[0].hypot(axis[1]);
    Some((center, axis.map(|value| value / length), largest / total))
}

fn main() {
    let data = [[1.0, 1.0], [2.0, 2.0], [3.0, 3.0], [4.0, 4.0]];
    let (coordinate_means, unit_direction_of_largest_spread, explained_share) = fit(data).unwrap();

    let project = |point: [f64; 2], direction: [f64; 2]| (point[0] - coordinate_means[0]) * direction[0] + (point[1] - coordinate_means[1]) * direction[1];
    let restore = |projection: f64, direction: [f64; 2]| [coordinate_means[0] + projection * direction[0], coordinate_means[1] + projection * direction[1]];
    let projections = data.map(|point| project(point, unit_direction_of_largest_spread));
    println!("Среднее={coordinate_means:?}; направление={unit_direction_of_largest_spread:?}; новые координаты={projections:?}");
    assert!(check_f64_eq_1e_minus_10(explained_share, 1.0));
    for (point, projection) in data.iter().zip(projections) {
        let restored = restore(projection, unit_direction_of_largest_spread);
        assert!(check_f64_eq_1e_minus_10(point[0], restored[0]));
        assert!(check_f64_eq_1e_minus_10(point[1], restored[1]));
    }
    println!("Для этих точек одной координаты достаточно: восстановление почти точное.");
    for factor in [1e-200, 1e200] {
        let scaled = data.map(|point| point.map(|value| value * factor));
        let (_, axis, share) = fit(scaled).unwrap();
        assert!(check_f64_eq_1e_minus_10(share, 1.0));
        assert!(axis.iter().all(|&value| check_f64_eq_1e_minus_10(value, std::f64::consts::FRAC_1_SQRT_2)));
        println!("Масштаб {factor:e}: ось {axis:.3?}, сохранённая доля {share:.3}");
    }
    assert!(fit([[2.0, 2.0]; 4]).is_none());
    // Разные облака: одинаковый разброс по всем направлениям и наклон вниз.
    let (_, _, tied_share) = fit([[-2.0, 0.0], [2.0, 0.0], [0.0, -2.0], [0.0, 2.0]]).unwrap();
    assert_eq!(tied_share, 0.5);
    let (_, descending, share) = fit(data.map(|[first, second]| [first, -2.0 * second])).unwrap();
    assert!(check_f64_eq_1e_minus_10(descending[1] / descending[0], -2.0));
    assert!(check_f64_eq_1e_minus_10(share, 1.0));
    // Новая точка не лежит на диагонали. Используем прежнюю ось и среднее обучения.
    let new_point = [4.0, 2.0];
    let opposite = unit_direction_of_largest_spread.map(|value| -value);
    for direction in [unit_direction_of_largest_spread, opposite] {
        let projection = project(new_point, direction);
        let restored = restore(projection, direction);
        let lost = [new_point[0] - restored[0], new_point[1] - restored[1]];
        println!("Ось {direction:.3?}: координата {projection:.3}, восстановлено {restored:.3?}, потеряно {lost:.3?}");
        assert!(restored.iter().all(|&value| check_f64_eq_1e_minus_10(value, 3.0)));
        assert!(check_f64_eq_1e_minus_10(lost[0] * direction[0] + lost[1] * direction[1], 0.0));
    }
}

// Чему учит этот урок:
// Учимся центрировать двумерные точки, находить направление наибольшего разброса и проецировать их
// на него.
// Считаем долю сохранённого разброса, чтобы оценить результат сокращения числа координат.
