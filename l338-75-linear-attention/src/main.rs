//! Исправляем память по ключу
fn main() {
    let mut state = [0.; 3];
    for target in [4., 6.] {
        state = l338_75_linear_attention::write(state, [1., 0., 0.], target, 0.5);
        println!("Цель {target} → память {state:?}");
    }
    assert_eq!(state, [4., 0., 0.]);
}
