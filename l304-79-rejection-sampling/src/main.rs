//! Отбор демонстраций по проверке
fn main() {
    for candidates in [["8", "9", "10"], ["8", "7", "10"]] {
        let accepted: Vec<_> = candidates.into_iter().filter(|answer| answer.parse::<u32>() == Ok(2 + 3 + 4)).collect();
        println!("Прошли {accepted:?}");
        let mut logits = vec![0.; accepted.len()];
        if !accepted.is_empty() {
            l280_67_supervised_fine_tuning::supervised_step(&mut logits, &vec![true; accepted.len()], 1.);
        }
        println!("Новые логиты {logits:?}");
        if candidates.contains(&"9") {
            assert_eq!(accepted, ["9"]);
            assert_eq!(logits, [0.5]);
        } else {
            println!("Нет проверенных демонстраций, пропускаем шаг обучения.");
            assert!(logits.is_empty());
        }
    }
}
