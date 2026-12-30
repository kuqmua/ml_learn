//! Текст между двумя проекциями
fn main() {
    let describe = |state: [f64; 2]| {
        if state[0] > state[1] {
            "первая больше"
        } else {
            "первая не больше"
        }
    };
    let recover = |text: &str| if text == "первая больше" { [2., 0.] } else { [0., 2.] };
    for (state, expected_error) in [([2., 1.], 0.5), ([2., -1.], 0.5), ([2., 2.], 2.), ([2., 3.], 2.5)] {
        let text = describe(state);
        let output = recover(text);
        let error = state.iter().zip(output).map(|(value, estimate)| (value - estimate).powi(2)).sum::<f64>() / 2.;
        println!("{state:?} → {text} → {output:?}, ошибка {error}");
        assert_eq!(error, expected_error);
    }
}
