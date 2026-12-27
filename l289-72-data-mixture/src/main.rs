//! Пропорции источников
fn main() {
    let budget = 40;
    let code_count = budget * 20 / 100;
    let ids: Vec<_> = (0..5).cycle().take(code_count).collect();
    println!("Код {ids:?}, текст {}, повторов {}", budget - code_count, ids.len() - 5);
    assert_eq!(ids, [0, 1, 2, 3, 4, 0, 1, 2]);
}
