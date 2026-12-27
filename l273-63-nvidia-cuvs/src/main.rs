use l271_63_ivf_flat::{POINTS, rank};
fn main() {
    println!("База [4 × 1] {POINTS:?}. Запросы [2 × 1]. k = 2");
    for (query, expected) in [(4.9, [2, 1]), (1., [0, 1])] {
        let scores = rank(&POINTS, query, 0..POINTS.len());
        let neighbors = &scores[..2];
        let ids: Vec<_> = neighbors.iter().map(|&(id, _)| id).collect();
        let distances: Vec<_> = neighbors.iter().map(|&(_, distance)| distance).collect();
        println!("Запрос {query} → ID {ids:?}, квадраты расстояний {distances:.2?}");
        assert_eq!(ids, expected);
    }
}
