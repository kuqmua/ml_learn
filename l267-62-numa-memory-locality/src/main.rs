//! Модель обращений, без попыток измерить задержку реального процессора.
fn traffic(page_nodes: &[usize], worker_nodes: &[usize]) -> (usize, usize) {
    assert_eq!(page_nodes.len(), worker_nodes.len());
    let local = page_nodes.iter().zip(worker_nodes).filter(|(page, worker)| page == worker).count();
    (local, page_nodes.len() - local)
}
fn main() {
    if let Ok(nodes) = std::fs::read_to_string("/sys/devices/system/node/online") {
        println!("Узлы, видимые Linux: {}", nodes.trim());
    }
    let workers = [0, 0, 1, 1];
    let serial = traffic(&[0, 0, 0, 0], &workers);
    let parallel = traffic(&workers, &workers);
    println!("Модель двух узлов. (Локальные, удалённые) при заполнении одним потоком {serial:?}, по рабочим участкам {parallel:?}");
    assert_eq!(serial, (2, 2));
    assert_eq!(parallel, (4, 0));
    let migrated = traffic(&workers, &[1, 1, 0, 0]);
    println!("Страницы не перемещали, потоки поменялись узлами: {migrated:?}");
    assert_eq!(migrated, (0, 4));
}
#[test]
fn migration_changes_locality() {
    assert_eq!(traffic(&[0, 1], &[1, 0]), (0, 2));
}
