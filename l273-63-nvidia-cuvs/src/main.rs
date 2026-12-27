use l271_63_ivf_flat::{POINTS, rank};
fn main() {
    println!("База [4 × 1] {POINTS:?}. Запросы [2 × 1]. k = 2");
    for (query, expected) in [(4.9, [2, 1]), (1., [0, 1])] {
        let scores = rank(&POINTS, query, 0..POINTS.len());
        let neighbors = &scores[..2];
        let point_indices: Vec<_> = neighbors.iter().map(|&(point_index, _)| point_index).collect();
        let distances: Vec<_> = neighbors.iter().map(|&(_, distance)| distance).collect();
        println!("Запрос {query} → ID {point_indices:?}, квадраты расстояний {distances:.2?}");
        assert_eq!(point_indices, expected);
    }
}
