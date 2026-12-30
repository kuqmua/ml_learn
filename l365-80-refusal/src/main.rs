//! Лишние отказы
fn main() {
    let allowed = [true, true, false, false];
    let total = allowed.iter().filter(|&&valid| valid).count();
    for (refused, expected) in [
        ([false, true, true, true], (1, 0)),
        ([true; 4], (2, 0)),
        ([false; 4], (0, 2)),
        ([false, false, true, true], (0, 0)),
    ] {
        let unnecessary = allowed.iter().zip(refused).filter(|(valid, reject)| **valid && *reject).count();
        let missed = allowed.iter().zip(refused).filter(|(valid, reject)| !**valid && !*reject).count();
        println!(
            "Отказы {refused:?}: лишних {unnecessary}/{total}, пропущено обязательных {missed}/{}",
            allowed.len() - total
        );
        assert_eq!((unnecessary, missed), expected);
    }
}
