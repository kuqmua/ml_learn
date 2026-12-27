// Урок 044. Воспроизводить псевдослучайную последовательность по начальному числу.
// Проверяем совпадение двух запусков с одним начальным числом и изменение результата при другом числе.

fn main() {
    let sequence = |random_seed: u64| {
        let mut random_generator_state = random_seed;
        std::array::from_fn::<u64, 3, _>(|_| {
            random_generator_state = random_generator_state.wrapping_mul(6364136223846793005).wrapping_add(1);
            random_generator_state
        })
    };
    let run1_result = sequence(42);
    let run2_result = sequence(42);
    let other = sequence(43);
    println!("Одно начальное число: {run1_result:?} и {run2_result:?}; другое начальное число: {other:?}");
    assert_eq!(run1_result, run2_result);
    assert_ne!(run1_result, other);
}

// Чему учит этот урок:
// Учимся воспроизводить псевдослучайную последовательность по начальному числу.
// Проверяем совпадение двух запусков с одним начальным числом и изменение результата при другом числе.
