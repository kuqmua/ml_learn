use l271_63_ivf_flat::{POINTS, rank};
fn search(query: f32, nprobe: usize) -> usize {
    let centers = [0., 10.];
    let mut lists = [Vec::new(), Vec::new()];
    for (point_index, &point) in POINTS.iter().enumerate() {
        let nearest = rank(&centers, point, 0..centers.len())[0].0;
        lists[nearest].push(point_index);
    }
    let candidates = rank(&centers, query, 0..centers.len())
        .into_iter()
        .take(nprobe)
        .flat_map(|(center, _)| lists[center].iter().copied());
    let result = rank(&POINTS, query, candidates);
    println!("Списки {lists:?}, nprobe={nprobe}, (ID, квадрат расстояния) {result:?}");
    result[0].0
}
fn main() {
    let exact = rank(&POINTS, 4.9, 0..POINTS.len());
    println!("Полный перебор {exact:.2?}");
    assert_eq!(search(4.9, 1), 1);
    assert_eq!(search(4.9, 2), exact[0].0);
}
#[test]
fn all_lists_match_full_scan() {
    for query in [0., 4.9, 5., 9.] {
        assert_eq!(search(query, 2), rank(&POINTS, query, 0..POINTS.len())[0].0);
    }
}
