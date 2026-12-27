//! Заданные потери токенов продолжения. Контекст общий для всех вариантов.
fn select(options: &[(&str, &[f64])], normalize: bool) -> usize {
    let scores: Vec<_> = options
        .iter()
        .map(|(text, losses)| {
            assert!(!losses.is_empty());
            let sum = losses.iter().sum::<f64>();
            let mean = sum / losses.len() as f64;
            println!("{text} → сумма {sum:.2}, средняя {mean:.3}");
            if normalize { mean } else { sum }
        })
        .collect();
    (0..scores.len()).min_by(|&left, &right| scores[left].total_cmp(&scores[right])).unwrap()
}
fn main() {
    println!("Анна налила воду в чайник. Затем она…");
    let options: [(&str, &[f64]); 4] = [
        ("уснула", &[0.6]),
        ("включила чайник", &[0.2, 0.2, 0.3]),
        ("растаяла", &[1.2]),
        ("открыла небо", &[1., 1.]),
    ];
    let label = 1;
    for normalize in [false, true] {
        let choice = select(&options, normalize);
        println!("Нормировка {normalize}, выбор {choice}, верно {}", choice == label);
        assert_eq!(choice == label, normalize);
    }
}
