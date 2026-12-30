//! Успех среди нескольких попыток
fn main() {
    let archive = [false, true, false, false, false, true, false, false, false, false];
    let successes = archive.iter().filter(|&&success| success).count();
    let passed = l311_72_pass_at_k::pass_at(archive.len(), successes, 1);
    let pair = l311_72_pass_at_k::pass_at(archive.len(), successes, 2);
    // Для небольшого архива можем проверить формулу прямым перебором.
    let mut total_pairs = 0;
    let mut successful_pairs = 0;
    for (index, &first) in archive.iter().enumerate() {
        for &second in &archive[index + 1..] {
            total_pairs += 1;
            successful_pairs += usize::from(first || second);
        }
    }
    println!("Архив {archive:?}: хотя бы один успех в {successful_pairs} парах из {total_pairs}");
    assert!((pair - successful_pairs as f64 / total_pairs as f64).abs() < 1e-12);
    println!("Одна попытка {passed:.3}, две {pair:.3}");
    assert!((pair - 17. / 45.).abs() < 1e-12);
    for attempts in [2, 8, 9, 10] {
        let archived = l311_72_pass_at_k::pass_at(archive.len(), successes, attempts);
        let independent = 1. - (1. - passed).powi(attempts as i32);
        println!("k={attempts}: из архива без возвращения {archived:.5}, независимые при p=0,2: {independent:.5}");
    }
}
