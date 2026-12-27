//! От вклада к проверке связи
fn main() {
    let forward = |enabled: [bool; 2]| {
        let contributions = [if enabled[0] { 2 * 3 } else { 0 }, if enabled[1] { -2 } else { 0 }];
        println!("Вклады {contributions:?}");
        contributions.iter().sum::<i32>()
    };
    let baseline = forward([true, true]);
    let without = forward([false, true]);
    println!("Логит {baseline} → {without}");
    assert_eq!(baseline - without, 6);
    assert_eq!(forward([true, false]), 6);
}
