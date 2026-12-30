// Урок 102. Измерять компактность заданных групп суммой квадратов расстояний до их центров.
// В примере все вторые координаты нулевые, поэтому достаточно разниц первых координат.

fn main() {
    let points: [[f64; 2]; 4] = [[0.0, 0.0], [1.0, 0.0], [5.0, 0.0], [6.0, 0.0]];
    let assignments: [usize; 4] = [0, 0, 1, 1];
    assert_eq!(points.len(), assignments.len(), "каждой точке нужен номер центра");
    let centers: [[f64; 2]; 2] = [[0.5, 0.0], [5.5, 0.0]];
    assert!(assignments.iter().all(|&index| index < centers.len()), "номер центра выходит за границы списка");
    let mut inertia = 0.0;
    for (point, center_index) in points.iter().zip(assignments) {
        let center = centers[center_index];
        let squared_distance = (point[0] - center[0]).powi(2) + (point[1] - center[1]).powi(2);
        inertia += squared_distance;
        println!("Точка {point:?}, центр {center:?}, вклад {squared_distance}, накоплено {inertia}");
    }

    println!("Сумма квадратов расстояний до назначенных центров={inertia}");
    assert_eq!(inertia, 1.0);
    let single_center_error = points.iter().map(|point| (point[0] - 3.0).powi(2)).sum::<f64>();
    assert!(single_center_error > inertia);
    println!("Если объединить группы в одну: {single_center_error}");
}

// Чему учит этот урок:
// Учимся измерять компактность заданных групп суммой квадратов расстояний до их центров.
// В примере все вторые координаты нулевые, поэтому достаточно разниц первых координат.
