use lesson_float_comparison::check_f64_eq_1e_minus_12;

use l191_35_calc_text_context_vecs_by_adding_position_and_weighted_past_context::text_context_vectors;

#[test]
fn single_token_adds_its_own_context_and_empty_text_has_no_states() {
    assert!(text_context_vectors(&[]).is_empty());
    assert_eq!(text_context_vectors(&[0]), vec![[2.0, 0.0, 0.0]]);
    assert_eq!(text_context_vectors(&[1]), vec![[0.0, 2.0, 0.0]]);
    assert_eq!(text_context_vectors(&[2]), vec![[1.0, 1.0, 2.0]]);
}

#[test]
fn two_tokens_use_position_and_softmax_weighted_past() {
    let states = text_context_vectors(&[0, 1]);
    assert_eq!(states.len(), 2);
    assert_eq!(states[0], [2.0, 0.0, 0.0]);
    // Для второй позиции q=[0.1,1,0]: q·k0=0.1, q·k1=1.01; масштаб sqrt(3).
    let weight1 = 1.0 / (1.0 + ((1.01_f64 - 0.1) / 3.0_f64.sqrt()).exp());
    let expected = [0.2 + 0.9 * weight1, 2.0 - weight1, 0.0];
    for coordinate in 0..3 {
        assert!(check_f64_eq_1e_minus_12(states[1][coordinate], expected[coordinate]));
    }
}

#[test]
fn future_tokens_do_not_change_any_previous_state() {
    let text = [0, 1, 2, 0];
    let all_states = text_context_vectors(&text);
    for len in 0..=text.len() {
        assert_eq!(text_context_vectors(&text[..len]).as_slice(), &all_states[..len]);
    }
}
