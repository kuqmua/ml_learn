//! Сколько весов работает для токена
fn main() {
    let shared = 20 + 10;
    let experts = [15; 4];
    let chosen = [1, 3];
    let total = shared + experts.iter().sum::<usize>();
    let active = shared + chosen.map(|expert_index| experts[expert_index]).iter().sum::<usize>();
    println!("Выбраны {chosen:?}, активно {active} из {total}, хранение {} байт", 2 * total);
    assert_eq!((total, active), (90, 60));
}
