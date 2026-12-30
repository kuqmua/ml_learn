// Урок 138. Обновлять состояние последовательности по текущему входу и предыдущему состоянию.
// На одном импульсе и следующих нулях прослеживаем, как информация о прошлом сохраняется и
// ослабевает.

use l138_25_calc_memory_states_by_applying_tanh_to_weighted_input_plus_weighted_previous_state::recurrent_states;

fn main() {
    let input: [f64; 4] = [1.0, 0.0, 0.0, 0.0];

    let remembered = recurrent_states(&input, 0.8, 0.7);
    assert_eq!(remembered.len(), input.len());
    let forgotten = recurrent_states(&input, 0.8, 0.0);
    println!("Вход={input:?}; с прошлым={remembered:?}; без прошлого={forgotten:?}");
    assert!(remembered[1] > 0.0);
    assert_eq!(forgotten[1], 0.0);
    // Увеличение веса памяти может сохранить сигнал, но одновременно насытить tanh.
    for recurrent_weight in [0.7, 3.0] {
        let states = recurrent_states(&input, 0.8, recurrent_weight);
        let mut sensitivity = 1.0;
        for &state in &states[1..] {
            sensitivity *= recurrent_weight * (1.0 - state * state);
        }
        println!(
            "Вес {recurrent_weight}: последнее состояние {:.6}, его производная по первому состоянию {sensitivity:.6}",
            states[3]
        );
    }
}

// Чему учит этот урок:
// Учимся обновлять состояние последовательности по текущему входу и предыдущему состоянию.
// На одном импульсе и следующих нулях прослеживаем, как информация о прошлом сохраняется и
// ослабевает.
