//! От вклада к проверке связи
fn main() {
    let forward = |enabled: [bool; 2]| {
        let contributions = [if enabled[0] { 2 * 3 } else { 0 }, if enabled[1] { -2 } else { 0 }];
        println!("Вклады {contributions:?}");
        contributions.iter().sum::<i32>()
    };
    let output_with_all_components = forward([true, true]);
    let output_without_component1 = forward([false, true]);
    println!("Логит {output_with_all_components} → {output_without_component1}");
    assert_eq!(output_with_all_components - output_without_component1, 6);
    assert_eq!(forward([true, false]), 6);
}
