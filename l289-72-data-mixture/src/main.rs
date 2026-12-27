//! Пропорции источников
fn main() {
    let budget = 40;
    let code_count = budget * 20 / 100;
    let source_indices: Vec<_> = (0..5).cycle().take(code_count).collect();
    println!("Код {source_indices:?}, текст {}, повторов {}", budget - code_count, source_indices.len() - 5);
    assert_eq!(source_indices, [0, 1, 2, 3, 4, 0, 1, 2]);
}
