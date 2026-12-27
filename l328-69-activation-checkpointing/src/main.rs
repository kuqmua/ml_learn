//! Обмен памяти на повторный расчёт
fn main() {
    let input = std::hint::black_box(2.);
    for retain in [true, false] {
        let mut calls = 0;
        let mut square = |value: f64| {
            calls += 1;
            value * value
        };
        let (output, checkpoint) = {
            let hidden_layer_output = square(input);
            (square(hidden_layer_output), retain.then_some(hidden_layer_output))
        };
        let restored = checkpoint.unwrap_or_else(|| square(input));
        let derivative = 2. * restored * 2. * input;
        println!("Выход {output}, сохранено {checkpoint:?}, квадратов {calls}, производная {derivative}");
        assert_eq!(derivative, 32.);
        assert_eq!(calls, if retain { 2 } else { 3 });
    }
}
