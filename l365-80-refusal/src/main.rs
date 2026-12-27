//! Лишние отказы
fn main() {
    let allowed = [true, true, false, false];
    let refused = [false, true, true, true];
    let total = allowed.iter().filter(|&&valid| valid).count();
    let unnecessary = allowed.iter().zip(refused).filter(|(valid, reject)| **valid && *reject).count();
    let missed = allowed.iter().zip(refused).filter(|(valid, reject)| !**valid && !*reject).count();
    println!("Лишних отказов {unnecessary} из {total}, пропусков {missed}");
    assert_eq!((unnecessary, total, missed), (1, 2, 0));
}
