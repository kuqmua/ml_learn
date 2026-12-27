//! Плотный слой и выбор ветви
fn main() {
    let weights = [2, 3];
    let inputs = [1, -1];
    let dense_layer_outputs = inputs.map(|input| weights.iter().map(|weight| input * weight).sum::<i32>());
    let routed = inputs.map(|input| input * weights[usize::from(input < 0)]);
    println!("Обе компоненты {dense_layer_outputs:?}, выбранные {routed:?}");
    assert_eq!(dense_layer_outputs, [5, -5]);
    assert_eq!(routed, [2, -3]);
}
