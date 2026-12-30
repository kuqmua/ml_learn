// Урок 072. Делить признаки на выбранные масштабы перед измерением расстояния.
// Вычисляем расстояния до и после преобразования, чтобы понять влияние разных единиц и диапазонов
// признаков.

use l004_01_calc_squared_point_dist_by_summing_squared_coord_diffs::squared_distance;

fn main() {
    let feature_scales = [1000., 1., 1.];
    let candidates = [[100., 0., 0.], [0., 2., 0.], [0., 0., 3.]];
    let query = [0.; 3];
    let scale = |point: [f64; 3]| -> [f64; 3] { std::array::from_fn(|feature| point[feature] / feature_scales[feature]) };
    let unscaled_squared_distances = candidates.map(|point| squared_distance(&point, &query).unwrap());
    let scaled_squared_distances = candidates.map(|point| squared_distance(&scale(point), &scale(query)).unwrap());
    assert_eq!(unscaled_squared_distances, [10000., 4., 9.]);
    assert_eq!(scaled_squared_distances[2], 9.);
    println!("Квадраты расстояний: до масштаба={unscaled_squared_distances:?}, после={scaled_squared_distances:?}");
    assert!(unscaled_squared_distances[0] > unscaled_squared_distances[1]);
    assert!(scaled_squared_distances[0] < scaled_squared_distances[1]);
    println!("После приведения единиц ближайший кандидат поменялся.");
}

// Чему учит этот урок:
// Учимся делить признаки на выбранные масштабы перед измерением расстояния.
// Вычисляем расстояния до и после преобразования, чтобы понять влияние разных единиц и диапазонов
// признаков.
