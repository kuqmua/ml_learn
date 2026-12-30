use l271_63_ivf_flat::{POINTS, rank};
fn search(query: f32, nprobe: usize) -> usize {
    let centers = [0., 10.];
    assert!((1..=centers.len()).contains(&nprobe), "откройте от одного до двух списков");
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
    println!("Запрос {query}, списки ID {lists:?}, nprobe={nprobe}, (ID, квадрат расстояния) {result:.2?}");
    println!("Победитель: ID {}, координата {}", result[0].0, POINTS[result[0].0]);
    result[0].0
}
fn main() {
    let exact = rank(&POINTS, 4.9, 0..POINTS.len());
    println!("Полный перебор {exact:.2?}");
    assert_eq!(search(4.9, 1), 1);
    assert_eq!(search(4.9, 2), exact[0].0);
    println!("Запрос 5 равноудалён от центров 0 и 10. При ничьей первым открываем список с меньшим ID.");
    assert_eq!(search(5., 1), 1);
    assert_eq!(search(5., 2), 2);
}
#[test]
fn ties_choose_lower_id_even_if_candidates_arrive_in_reverse_order() {
    assert_eq!(rank(&POINTS, 1.5, [1, 0])[0].0, 0);
    assert_eq!(search(1.5, 1), 0);
    assert_eq!(search(5., 1), 1);
}
#[test]
fn all_lists_match_full_scan() {
    for query in [0., 4.9, 5., 9.] {
        assert_eq!(search(query, 2), rank(&POINTS, query, 0..POINTS.len())[0].0);
    }
}
