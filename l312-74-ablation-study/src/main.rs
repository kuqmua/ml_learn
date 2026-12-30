//! Отключение компонента
fn main() {
    let inputs = [-2_i32, -1, 1, 2];
    let labels = [-2, -1, 2, 4];
    for enabled in [true, false] {
        let outputs = inputs.map(|input| input + if enabled { input.max(0) } else { 0 });
        let errors = std::array::from_fn::<_, 4, _>(|index| (outputs[index] - labels[index]).abs());
        let error = errors.iter().sum::<i32>();
        println!(
            "По примерам {errors:?}: MAE на отрицательных {}, на положительных {}",
            f64::from(errors[0] + errors[1]) / 2.,
            f64::from(errors[2] + errors[3]) / 2.
        );
        println!("Ветвь {enabled}, выход {outputs:?}, MAE {}", f64::from(error) / 4.);
        assert_eq!(error, if enabled { 0 } else { 3 });
    }
}
