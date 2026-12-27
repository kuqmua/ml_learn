//! Отключение компонента
fn main() {
    let inputs = [-2_i32, -1, 1, 2];
    let labels = [-2, -1, 2, 4];
    for enabled in [true, false] {
        let outputs = inputs.map(|input| input + if enabled { input.max(0) } else { 0 });
        let error = outputs.iter().zip(labels).map(|(output, label)| (output - label).abs()).sum::<i32>();
        println!("Ветвь {enabled}, выход {outputs:?}, MAE {}", f64::from(error) / 4.);
        assert_eq!(error, if enabled { 0 } else { 3 });
    }
}
