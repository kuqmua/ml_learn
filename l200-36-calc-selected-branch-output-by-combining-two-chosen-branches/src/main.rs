// Урок 200. Выбирать две вычислительные ветви по оценкам и смешивать их ответы с нормализованными
// весами.
// Так вход обрабатывают только выбранные ветви, а не все возможные варианты.

use l186_35_calc_softmax_probability_weights_by_exponentiating_shifted_scores_then_dividing_by_sum::calc_softmax_probability_weights_by_exponentiating_shifted_scores_then_dividing_by_sum;

fn main() {
    let input: [f64; 2] = [0.8, 0.2];
    let scores: [f64; 4] = [input[0], input[1], -input[0], -input[1]];
    let mut order: [usize; 4] = [0, 1, 2, 3];
    order.sort_by(|&candidate1, &candidate2| scores[candidate2].total_cmp(&scores[candidate1]));
    let selected: [usize; 2] = [order[0], order[1]];
    let expert_gain: [f64; 4] = [1.0, 2.0, -1.0, 0.5];
    assert_eq!(selected, [0, 1]);

    let selected_weights = calc_softmax_probability_weights_by_exponentiating_shifted_scores_then_dividing_by_sum(&[scores[selected[0]], scores[selected[1]]]);
    let output = selected
        .iter()
        .zip(&selected_weights)
        .map(|(&expert, &weight)| weight * expert_gain[expert] * input[0])
        .sum::<f64>();
    println!("Оценки ветвей={scores:?}; выбраны={selected:?}; доли={selected_weights:?}; ответ={output}");
    assert!((0.8..=1.6).contains(&output));
}

// Чему учит этот урок:
// Учимся выбирать две вычислительные ветви по оценкам и смешивать их ответы с нормализованными
// весами.
// Так вход обрабатывают только выбранные ветви, а не все возможные варианты.
