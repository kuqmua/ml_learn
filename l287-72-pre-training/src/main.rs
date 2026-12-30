//! Обучение на продолжениях
fn count_after_a(tokens: &[char]) -> (usize, usize) {
    let mut counts = std::collections::BTreeMap::new();
    for pair in tokens.windows(2) {
        println!("{} → {}", pair[0], pair[1]);
        *counts.entry((pair[0], pair[1])).or_insert(0_usize) += 1;
    }
    let continuation_count = tokens.windows(2).filter(|pair| pair[0] == 'А').count();
    let followed_by_b = counts.get(&('А', 'Б')).copied().unwrap_or(0);
    println!("Пары {counts:?}");
    (followed_by_b, continuation_count)
}

fn main() {
    for (text, expected) in [("АБАБАВ", (2, 3)), ("ААБ", (1, 2)), ("АВ", (0, 1)), ("БА", (0, 0))] {
        println!("Корпус {text}");
        let tokens: Vec<_> = text.chars().collect();
        let (successes, total) = count_after_a(&tokens);
        assert_eq!((successes, total), expected);
        if total == 0 {
            println!("После А нет наблюдений: доля Б не определена.");
        } else {
            println!("Вероятность Б после А: {successes}/{total} = {:.3}", successes as f64 / total as f64);
        }
    }
}
