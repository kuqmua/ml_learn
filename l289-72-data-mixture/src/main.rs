//! Пропорции источников
fn main() {
    let budget = 40;
    let available = 5;
    for (percent, expected_repeats) in [(20, 3), (10, 0), (50, 15)] {
        let code_count = budget * percent / 100;
        let source_indices: Vec<_> = (0..available).cycle().take(code_count).collect();
        let unique = source_indices.len().min(available);
        let repeats = code_count - unique;
        println!(
            "Доля {percent}%: код {source_indices:?}, текст {}, разных позиций {unique}, повторов {repeats}",
            budget - code_count
        );
        assert_eq!(repeats, expected_repeats);
    }
}
