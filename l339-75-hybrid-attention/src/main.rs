//! Как растёт память гибрида
fn main() {
    let mut states = [[0.; 3]; 3];
    let mut history = Vec::new();
    for value in [4., 6., 8.] {
        for state in &mut states {
            *state = l338_75_linear_attention::write(*state, [1., 0., 0.], value, 0.5);
        }
        history.push([value, value / 2.]);
        let size = states.iter().map(|state| state.len()).sum::<usize>() + history.len() * 2;
        println!("Состояния {states:?}, записей {}, чисел {size}", history.len());
        assert_eq!(size, 9 + 2 * history.len());
    }
}
