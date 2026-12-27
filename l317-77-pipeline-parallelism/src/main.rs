//! Простой конвейера
fn main() {
    let batches = ['А', 'Б', 'В'];
    let stages = 2;
    let ticks = batches.len() + stages - 1;
    let mut busy = 0;
    for tick in 0..ticks {
        let row: Vec<_> = (0..stages).map(|stage| tick.checked_sub(stage).and_then(|index| batches.get(index))).collect();
        busy += row.iter().flatten().count();
        println!("Такт {tick} → {row:?}");
    }
    println!("Загрузка {}%", 100 * busy / (ticks * stages));
    assert_eq!(busy, 6);
}
