//! Обучение на продолжениях
fn main() {
    let tokens = ['А', 'Б', 'А', 'Б', 'А', 'В'];
    let mut counts = std::collections::BTreeMap::new();
    for pair in tokens.windows(2) {
        println!("{} → {}", pair[0], pair[1]);
        *counts.entry((pair[0], pair[1])).or_insert(0_u32) += 1;
    }
    let after_a = counts[&('А', 'Б')] + counts[&('А', 'В')];
    println!(
        "Пары {counts:?}, вероятность Б после А {:.3}",
        f64::from(counts[&('А', 'Б')]) / f64::from(after_a)
    );
    assert_eq!(after_a, 3);
    assert_eq!(counts[&('А', 'Б')], 2);
}
