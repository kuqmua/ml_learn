// Урок 100. Находить центр группы точек, усредняя каждую координату отдельно.
// Так можно представить несколько близких объектов одной центральной точкой.

fn main() {
    let cluster = [[1., 2., 2.], [3., 4., 1.], [2., 3., 3.]];
    let cluster_center: [f64; 3] = std::array::from_fn(|axis| cluster.iter().map(|point| point[axis]).sum::<f64>() / cluster.len() as f64);
    println!("Точки={cluster:?}; центр={cluster_center:?}");
    assert_eq!(cluster_center, [2., 3., 2.]);
    let sum_squared = |center: [f64; 3]| {
        cluster
            .iter()
            .map(|point| point.iter().zip(center).map(|(value, midpoint)| (value - midpoint).powi(2)).sum::<f64>())
            .sum::<f64>()
    };
    assert!(sum_squared(cluster_center) < sum_squared(cluster[0]));
    println!(
        "Сумма квадратов расстояний до среднего={}, до первой точки={}",
        sum_squared(cluster_center),
        sum_squared(cluster[0])
    );
}

// Чему учит этот урок:
// Учимся находить центр группы точек, усредняя каждую координату отдельно.
// Так можно представить несколько близких объектов одной центральной точкой.
