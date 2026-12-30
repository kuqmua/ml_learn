// Урок 219. Иногда выбирать случайное действие, а в остальных случаях использовать известное лучшее.
// На воспроизводимой последовательности проверяем, что исследование пробует оба направления.

fn simulate(epsilon: f64) -> (usize, [usize; 2]) {
    let mut state = 42_u64;
    let mut explore_count = 0;
    let mut explored = [0; 2];
    let mut random = || {
        state = state.wrapping_mul(6364136223846793005).wrapping_add(1);
        (state >> 11) as f64 / (1_u64 << 53) as f64
    };
    for _ in 0..1000 {
        let explore = random() < epsilon;
        let action = if explore {
            explore_count += 1;
            let choice = usize::from(random() >= 0.5);
            explored[choice] += 1;
            choice
        } else {
            1
        };
        if !explore {
            assert_eq!(action, 1);
        }
    }
    let greedy = 1000 - explore_count;
    println!("ε={epsilon}: исследование {explore_count} из 1000, случайно влево/вправо {explored:?}");
    println!("Всего вправо: {greedy} жадных + {} случайных = {}", explored[1], greedy + explored[1]);
    assert_eq!(explore_count, explored.iter().sum());
    (explore_count, explored)
}

fn main() {
    // Каждый запуск начинается с seed 42. Вторая проба нужна только при исследовании.
    assert_eq!(simulate(0.0), (0, [0, 0]));
    assert_eq!(simulate(0.1), (100, [56, 44]));
    let (explore_count, explored) = simulate(1.0);
    assert_eq!(explore_count, 1000);
    assert!(explored.iter().all(|&visit_count| visit_count > 0));
    println!("Исследование может выбрать любое действие, включая уже известное лучшее.");
}

// Чему учит этот урок:
// Учимся иногда выбирать случайное действие, а в остальных случаях использовать известное лучшее.
// На воспроизводимой последовательности проверяем, что исследование пробует оба направления.
