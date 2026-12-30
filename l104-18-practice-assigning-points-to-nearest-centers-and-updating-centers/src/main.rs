// Урок 104. По очереди назначать точки ближайшим центрам и пересчитывать центры как средние.
// Останавливаемся, когда центры перестают меняться, и считаем итоговую компактность групп.

fn main() {
    /// Возводим число в квадрат обычным умножением.
    /// Вместо этой учебной обёртки можно написать `value * value` или `value.powi(2)`.
    /// Само умножение не обязательно медленнее библиотечного метода.
    fn square(value: f64) -> f64 {
        value * value
    }

    /// Квадрат расстояния: складываем квадраты разностей соответствующих координат двух точек.
    fn squared_distance(point1: [f64; 2], point2: [f64; 2]) -> f64 {
        square(point1[0] - point2[0]) + square(point1[1] - point2[1])
    }

    let dataset: [[f64; 2]; 4] = [[0.0, 0.0], [0.0, 1.0], [10.0, 10.0], [10.0, 11.0]];
    fn inertia(data: &[[f64; 2]], centers: &[[f64; 2]; 2]) -> f64 {
        data.iter()
            .map(|&point| squared_distance(point, centers[0]).min(squared_distance(point, centers[1])))
            .sum()
    }

    fn fit(data: &[[f64; 2]], mut centers: [[f64; 2]; 2]) -> [[f64; 2]; 2] {
        for iteration in 1..=100 {
            let before = inertia(data, &centers);
            let mut coordinate_sums: [[f64; 2]; 2] = [[0.0, 0.0]; 2];

            let mut cluster_sizes: [usize; 2] = [0; 2];

            for &point in data {
                let center_index: usize = (0..centers.len())
                    .min_by(|&center1_index, &center2_index| {
                        squared_distance(point, centers[center1_index]).total_cmp(&squared_distance(point, centers[center2_index]))
                    })
                    .unwrap();

                coordinate_sums[center_index][0] += point[0];

                coordinate_sums[center_index][1] += point[1];

                cluster_sizes[center_index] += 1;
            }

            let previous_centers: [[f64; 2]; 2] = centers;

            // Если группе не досталось точек, сохраняем прежний центр.
            for center_index in 0..centers.len() {
                if cluster_sizes[center_index] > 0 {
                    centers[center_index] = [
                        coordinate_sums[center_index][0] / cluster_sizes[center_index] as f64,
                        coordinate_sums[center_index][1] / cluster_sizes[center_index] as f64,
                    ];
                }
            }

            let after = inertia(data, &centers);
            println!("Раунд {iteration}: размеры групп={cluster_sizes:?}, центры={centers:?}, сумма квадратов {before} → {after}");
            assert!(after <= before + 1e-12);
            if previous_centers == centers {
                break;
            }
        }

        centers
    }
    println!("Исходные точки: {dataset:?}");
    let centers = fit(&dataset, [dataset[0], dataset[2]]);
    let error = inertia(&dataset, &centers);
    println!("Найденные центры={centers:?}; сумма квадратов расстояний={error}");
    assert_eq!(centers, [[0.0, 0.5], [10.0, 10.5]]);
    assert_eq!(error, 1.0);

    println!("Повтор с совпадающими центрами: при ничьей точка идёт к первому.");
    let repeated = fit(&dataset, [dataset[0], dataset[0]]);
    assert_eq!(inertia(&dataset, &repeated), 1.0);
}

// Чему учит этот урок:
// Учимся по очереди назначать точки ближайшим центрам и пересчитывать центры как средние.
// Останавливаемся, когда центры перестают меняться, и считаем итоговую компактность групп.
