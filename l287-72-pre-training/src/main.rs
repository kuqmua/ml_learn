//! Обучение на продолжениях
fn main() {
    let tokens = ['А', 'Б', 'А', 'Б', 'А', 'В'];
    let mut counts = std::collections::BTreeMap::new();
    for pair in tokens.windows(2) {
        println!("{} → {}", pair[0], pair[1]);
        *counts.entry((pair[0], pair[1])).or_insert(0_u32) += 1;
    }
    let continuation_count = counts[&('А', 'Б')] + counts[&('А', 'В')];
    println!(
        "Пары {counts:?}, вероятность Б после А {:.3}",
        f64::from(counts[&('А', 'Б')]) / f64::from(continuation_count)
    );
    assert_eq!(continuation_count, 3);
    assert_eq!(counts[&('А', 'Б')], 2);
}
