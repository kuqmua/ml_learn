//! Как вход меняет время хранения
fn main() {
    let mut state = 0.;
    let trajectory = [(4., 0), (0., 1), (0., 2)].map(|(signal, control)| {
        let retention = match control {
            0 => 0.,
            1 => 0.75,
            _ => 0.25,
        };
        state = retention * state + signal;
        state
    });
    println!("Память {trajectory:?}");
    assert_eq!(trajectory, [4., 3., 0.75]);
}
