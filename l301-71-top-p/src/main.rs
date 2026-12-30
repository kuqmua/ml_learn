//! Порог накопленной вероятности
// У учебных вероятностей ровно две десятичные позиции. Суммируем сотые,
// чтобы на пороге 0,90 сравнить 60 + 30 с 90 без округления f64.
fn prefix_length(hundredths: &[u32], threshold: u32) -> usize {
    assert!((1..=100).contains(&threshold));
    assert_eq!(hundredths.iter().sum::<u32>(), 100);
    assert!(hundredths.windows(2).all(|pair| pair[0] >= pair[1]));
    let mut accumulated_probability = 0;
    for (index, probability) in hundredths.iter().enumerate() {
        accumulated_probability += probability;
        if accumulated_probability >= threshold {
            return index + 1;
        }
    }
    unreachable!("сумма равна 100, порог не больше 100")
}

fn main() {
    for (hundredths, threshold, expected) in [([60, 30, 10], 80, 2), ([85, 10, 5], 80, 1), ([60, 30, 10], 90, 2), ([60, 30, 10], 91, 3)] {
        let count = prefix_length(&hundredths, threshold);
        let probabilities = hundredths.map(|value| f64::from(value) / 100.);
        let (candidate_index, normalized) = l324_71_top_k_sampling::sample(&probabilities, count, 0.75);
        let mass = hundredths[..count].iter().sum::<u32>();
        println!("Порог {threshold}%, масса {mass}%, кандидатов {count}, доли {normalized:.4?}, проба 0.75 → ранг {candidate_index}");
        assert_eq!(count, expected);
    }
}

#[test]
fn threshold_includes_the_token_that_reaches_it() {
    for threshold in 1..=100 {
        let expected = match threshold {
            1..=60 => 1,
            61..=90 => 2,
            _ => 3,
        };
        assert_eq!(prefix_length(&[60, 30, 10], threshold), expected);
    }
}
