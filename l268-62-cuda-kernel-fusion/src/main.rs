//! CPU-эталон двух ядер и объединённого прохода. Реальные ядра в fusion.cu.
fn main() {
    let input = [-3.0_f32, -1., 0., 2.];
    let bias = 1.;
    let temporary = input.map(|value| value + bias);
    let separate = temporary.map(|value| value.max(0.));
    let fused = input.map(|value| (value + bias).max(0.));
    println!("Вход {input:?} → временный массив {temporary:?} → ReLU {separate:?}");
    println!(
        "Один проход {fused:?}. Чтения и записи элементов массивов: {} вместо {}",
        2 * input.len(),
        4 * input.len()
    );
    assert_eq!(fused, separate);
    assert_eq!(fused, [0., 0., 1., 3.]);
}
