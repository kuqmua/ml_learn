//! Вмешательство в активацию
fn main() {
    let state = [1., 2.];
    for shift in [-1., 0., 1., 2.] {
        let modified = [state[0] + shift, state[1]];
        let chance = l300_71_temperature::distribution(&modified, 1.)[0];
        println!("Сдвиг {shift}, разрыв {}, шанс первого {chance:.3}", modified[0] - modified[1]);
        assert_eq!(chance > 0.5, shift > 1.);
        // Контроль той же длины: сдвигаем обе оценки поровну, не меняя их разность.
        let offset = shift / 2_f64.sqrt();
        let control = state.map(|value| value + offset);
        let control_chance = l300_71_temperature::distribution(&control, 1.)[0];
        println!("Контроль [{offset:.3}, {offset:.3}], шанс первого {control_chance:.3}");
        assert!((control_chance - 1. / (1. + 1_f64.exp())).abs() < 1e-12);
    }
    assert_eq!(state, [1., 2.]);
}
