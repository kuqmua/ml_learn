// Урок 101. Сравнивать начальные центры по сумме квадратов расстояний до ближайшего центра.
// Выбор центров из разных скоплений здесь даёт меньшую начальную ошибку, чем выбор двух соседних
// точек.

fn main() {
    let points: [[f64; 2]; 4] = [[0.0, 0.0], [0.1, 0.0], [5.0, 5.0], [5.1, 5.0]];
    let initial_centers1: [[f64; 2]; 2] = [points[0], points[2]];
    let initial_centers2: [[f64; 2]; 2] = [points[0], points[1]];

    let error = |centers: [[f64; 2]; 2]| {
        points
            .iter()
            .map(|point| {
                centers
                    .iter()
                    .map(|center| (point[0] - center[0]).powi(2) + (point[1] - center[1]).powi(2))
                    .fold(f64::INFINITY, f64::min)
            })
            .sum::<f64>()
    };
    println!("Центры из разных скоплений={initial_centers1:?}: начальная ошибка={}", error(initial_centers1));
    println!("Оба центра рядом={initial_centers2:?}: начальная ошибка={}", error(initial_centers2));
    assert!(error(initial_centers1) < error(initial_centers2));
}

// Чему учит этот урок:
// Учимся сравнивать начальные центры по сумме квадратов расстояний до ближайшего центра.
// Выбор центров из разных скоплений здесь даёт меньшую начальную ошибку, чем выбор двух соседних
// точек.
