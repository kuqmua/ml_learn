use l271_63_ivf_flat::{POINTS, rank};
fn main() {
    println!("База из четырёх точек {POINTS:?}. Запросы [4.9, 1, 8]. k = 3");
    for (query, expected) in [(4.9, [2, 1, 0]), (1., [0, 1, 2]), (8., [3, 2, 1])] {
        let scores = rank(&POINTS, query, 0..POINTS.len());
        let neighbors = &scores[..3];
        let point_indices: Vec<_> = neighbors.iter().map(|&(point_index, _)| point_index).collect();
        let distances: Vec<_> = neighbors.iter().map(|&(_, distance)| distance).collect();
        println!("Запрос {query} → ID {point_indices:?}, квадраты расстояний {distances:.2?}");
        assert_eq!(point_indices, expected);
    }
}
