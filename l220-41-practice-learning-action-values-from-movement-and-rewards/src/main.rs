// Урок 220. Обновлять оценки действий по награде и лучшей оценке следующего состояния.
// Соединяем движение, исследование и повторные эпизоды, затем используем выученные оценки для
// движения к цели.

fn main() {
    fn move_agent_in_bounded_world_and_calculate_reward(current_state: usize, action: usize) -> (usize, f64) {
        assert!(current_state < 4 && action < 2);
        let next_state = if action == 0 { current_state.saturating_sub(1) } else { current_state + 1 };
        (next_state, if next_state == 4 { 1.0 } else { -0.01 })
    }

    fn learn_step(values: &mut [[f64; 2]; 5], state: usize, action: usize) -> usize {
        let (next, reward) = move_agent_in_bounded_world_and_calculate_reward(state, action);
        let best_future = if next == 4 { 0.0 } else { values[next][0].max(values[next][1]) };
        let target = reward + 0.95 * best_future;
        values[state][action] += 0.2 * (target - values[state][action]);
        next
    }

    // Идём от 0 к 4. При обновлении ещё не видим, что узнаем на следующем шаге.
    // Влево не ходим, поэтому в этом опыте его оценка остаётся нулевой.
    let mut trace = [[0.0; 2]; 5];
    for pass in 1..=6 {
        for state in 0..4 {
            learn_step(&mut trace, state, 1);
        }
        println!("Проход {pass}, оценки вправо по клеткам 0…3: {:.4?}", &trace.map(|row| row[1])[..4]);
        assert!(trace[3][1] > 0.0);
        assert_eq!(trace[2][1] > 0.0, pass >= 2);
        assert_eq!(trace[0][1] > 0.0, pass >= 6);
        assert!(trace.iter().all(|row| row[0] == 0.0));
    }

    let mut action_values = [[0.0; 2]; 5];
    let mut generator_state: u64 = 42u64;
    for episode in 0..2000 {
        let mut current_state: usize = 0;
        for _ in 0..30 {
            generator_state = generator_state.wrapping_mul(6364136223846793005).wrapping_add(1);
            let explore: bool = episode < 500 && generator_state % 5 == 0;
            let action: usize = if explore {
                (generator_state >> 8) as usize % 2
            } else if action_values[current_state][1] >= action_values[current_state][0] {
                1
            } else {
                0
            };
            current_state = learn_step(&mut action_values, current_state, action);
            if current_state == 4 {
                break;
            }
        }
    }
    let mut current_state: usize = 0;
    // Для кратчайшего пути от нуля достаточно четырёх шагов.
    for _ in 0..4 {
        let (next_state, _): (usize, f64) =
            move_agent_in_bounded_world_and_calculate_reward(current_state, usize::from(action_values[current_state][1] >= action_values[current_state][0]));

        current_state = next_state;
    }

    println!("После обучения с исследованием (при равных оценках выбираем вправо):");
    for (state, [left, right]) in action_values[..4].iter().enumerate() {
        println!("Клетка {state}: влево {left:.5}, вправо {right:.5}");
    }
    println!("Достигнута ячейка {current_state}. Для неё не выбираем следующее действие.");
    assert_eq!(current_state, 4);
}

// Чему учит этот урок:
// Учимся обновлять оценки действий по награде и лучшей оценке следующего состояния.
// Соединяем движение, исследование и повторные эпизоды, затем используем выученные оценки для
// движения к цели.
