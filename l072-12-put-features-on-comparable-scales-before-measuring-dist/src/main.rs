// Урок 072. Делить признаки на выбранные масштабы перед измерением расстояния.
// Вычисляем расстояния до и после преобразования, чтобы понять влияние разных единиц и диапазонов
// признаков.

use l004_01_calc_squared_point_dist_by_summing_squared_coord_diffs::squared_distance;

fn main() {
    let feature_scales: [f64; 2] = [1.0, 1000.0];
    assert!(feature_scales.iter().all(|&value| value > 0.0), "масштабы должны быть положительными");

    let example1: [f64; 2] = [1.0, 1000.0];
    let scaled_example1: [f64; 2] = [example1[0] / feature_scales[0], example1[1] / feature_scales[1]];
    let example2: [f64; 2] = [2.0, 1010.0];
    let scaled_example2: [f64; 2] = [example2[0] / feature_scales[0], example2[1] / feature_scales[1]];

    let _ = (
        squared_distance(&example1, &example2).unwrap(),
        squared_distance(&scaled_example1, &scaled_example2).unwrap(),
    );

    let candidates = [[0.0_f64, 900.0], [2.0, 1000.0]];
    let query_point = [0.0_f64, 1000.0];
    let unscaled_squared_distances = candidates.map(|point| (point[0] - query_point[0]).powi(2) + (point[1] - query_point[1]).powi(2));
    let scaled_squared_distances =
        candidates.map(|point| ((point[0] - query_point[0]) / feature_scales[0]).powi(2) + ((point[1] - query_point[1]) / feature_scales[1]).powi(2));
    println!("Квадраты расстояний: до масштаба={unscaled_squared_distances:?}, после={scaled_squared_distances:?}");
    assert!(unscaled_squared_distances[0] > unscaled_squared_distances[1]);
    assert!(scaled_squared_distances[0] < scaled_squared_distances[1]);
    println!("После приведения единиц ближайший кандидат поменялся.");
}

// Чему учит этот урок:
// Учимся делить признаки на выбранные масштабы перед измерением расстояния.
// Вычисляем расстояния до и после преобразования, чтобы понять влияние разных единиц и диапазонов
// признаков.
