//! Адреса блоков KV
fn main() {
    let blocks = [2, 0];
    let memory = [30, 40, -1, -1, 10, 20];
    let addresses = [0, 1, 2, 3].map(|position| blocks[position / 2] * 2 + position % 2);
    let values = addresses.map(|address| memory[address]);
    println!("Адреса {addresses:?}, прочитано {values:?}");
    assert_eq!(values, [10, 20, 30, 40]);
}
