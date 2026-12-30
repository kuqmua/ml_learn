//! Адреса блоков KV
fn main() {
    let blocks = [2, 0];
    let memory = [30, 40, -1, -1, 10, 20];
    let addresses = [0, 1, 2, 3].map(|position| blocks[position / 2] * 2 + position % 2);
    let values = addresses.map(|address| memory[address]);
    println!("Адреса {addresses:?}, прочитано {values:?}");
    assert_eq!(values, [10, 20, 30, 40]);
    // У другого запроса те же первые две позиции, но собственное продолжение.
    let other_blocks = [2, 1];
    let mut shared_memory = memory;
    shared_memory[2..4].copy_from_slice(&[80, 90]);
    let other_values = [0, 1, 2, 3].map(|position| shared_memory[other_blocks[position / 2] * 2 + position % 2]);
    println!("Память {shared_memory:?}, таблица второго запроса {other_blocks:?} → {other_values:?}");
    assert_eq!(other_values, [10, 20, 80, 90]);
    assert_eq!(addresses.map(|address| shared_memory[address]), values);
}
