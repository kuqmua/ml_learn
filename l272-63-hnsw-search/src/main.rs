//! Поиск по двум готовым слоям HNSW. Идентификаторы общие для обоих слоёв.
fn search(width: usize) -> usize {
    assert!(width > 0);
    let points = [0_i32, 4, 8, 5];
    let distance = |node_index: usize| (points[node_index] - 5).pow(2);
    let upper: [&[usize]; 4] = [&[1], &[0], &[], &[]];
    let lower: [&[usize]; 4] = [&[1], &[0, 2], &[1, 3], &[2]];
    let mut entry = 0;
    while let Some(&next) = upper[entry].iter().find(|&&node_index| distance(node_index) < distance(entry)) {
        entry = next;
    }
    println!("Верхний слой → ID {entry}");
    let mut visited = [false; 4];
    visited[entry] = true;
    let mut frontier = vec![entry];
    let mut best = vec![entry];
    while !frontier.is_empty() {
        frontier.sort_by_key(|&node_index| std::cmp::Reverse(distance(node_index)));
        let current = frontier.pop().unwrap();
        if distance(current) > distance(*best.last().unwrap()) {
            break;
        }
        for &neighbor in lower[current] {
            if std::mem::replace(&mut visited[neighbor], true) {
                continue;
            }
            if best.len() < width || distance(neighbor) < distance(*best.last().unwrap()) {
                frontier.push(neighbor);
                best.push(neighbor);
                best.sort_by_key(|&node_index| distance(node_index));
                best.truncate(width);
            }
        }
        println!("efSearch={width}, раскрыли {current}, лучшие ID {best:?}");
    }
    best[0]
}
fn main() {
    assert_eq!(search(1), 1);
    assert_eq!(search(2), 3);
}
#[test]
fn broader_search_crosses_bridge() {
    assert_eq!(search(4), 3);
}
