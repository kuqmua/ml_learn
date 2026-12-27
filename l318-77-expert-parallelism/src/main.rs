//! Где живут эксперты
fn main() {
    let mut queues = [Vec::new(), Vec::new()];
    for (token, expert) in [0, 2, 2, 3].into_iter().enumerate() {
        queues[l318_77_expert_parallelism::owner(expert)].push(token);
    }
    println!("Номера токенов на устройствах {queues:?}");
    assert_eq!(queues, [vec![0], vec![1, 2, 3]]);
}
