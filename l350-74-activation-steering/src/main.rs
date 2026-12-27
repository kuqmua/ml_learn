//! Вмешательство в активацию
fn main() {
    let state = [1., 2.];
    for shift in [-1., 0., 2.] {
        let modified = [state[0] + shift, state[1]];
        let chance = l300_71_temperature::distribution(&modified, 1.)[0];
        println!("Сдвиг {shift}, разрыв {}, шанс первого {chance:.3}", modified[0] - modified[1]);
        assert_eq!(chance > 0.5, shift > 1.);
    }
    assert_eq!(state, [1., 2.]);
}
