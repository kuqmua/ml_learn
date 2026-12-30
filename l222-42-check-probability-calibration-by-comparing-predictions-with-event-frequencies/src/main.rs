// Урок 42.2. Проверка вероятностей: сравнение прогнозов с наблюдаемой частотой событий.
// Зачем здесь эта тема: Вероятность 0,8 полезна лишь если среди таких прогнозов событие происходит
//   примерно в 80% случаев.
// Почему код устроен так: Сначала сравниваем несколько прогнозов с одной частотой,
//   затем разбиваем одинаковые прогнозы по группам и проверяем каждую отдельно.
// Представь: Среди прогнозов около 0,8 событие должно встречаться примерно в 8 случаях из 10.
//
// Если модель сообщает 0.8 многим объектам, событие должно происходить примерно в 80% случаев.
// Сравниваем совпадение прогноза с наблюдаемой частотой и чрезмерную уверенность.

use lesson_float_comparison::check_f64_eq_1e_minus_10;

fn main() {
    let observed_targets: [bool; 5] = [true, true, true, false, true];
    assert!(!observed_targets.is_empty(), "для частоты нужна хотя бы одна метка");
    let observed_frequency: f64 = observed_targets.iter().filter(|&&target| target).count() as f64 / observed_targets.len() as f64;
    for (description, predicted_probability, expected_gap) in [
        ("совпадение на пяти примерах", 0.8, 0.0),
        ("слишком уверенный", 1.0, 0.2),
        ("недооценка", 0.6, 0.2),
    ] {
        assert!((0.0..=1.0).contains(&predicted_probability));

        let gap = predicted_probability - observed_frequency;
        println!("{description}: прогноз {predicted_probability}, частота {observed_frequency}, разность {gap:+.2}");
        assert!(check_f64_eq_1e_minus_10(gap.abs(), expected_gap));
    }

    // Все двадцать прогнозов одинаковы. Ошибки разных знаков могут погаситься.
    let groups = [("A", 10, 10), ("B", 6, 10)];
    let total_events = groups.iter().map(|row| row.1).sum::<usize>();
    let total_count = groups.iter().map(|row| row.2).sum::<usize>();
    for (group, events, count) in groups.into_iter().chain([("вместе", total_events, total_count)]) {
        let frequency = events as f64 / count as f64;
        println!("{group}: {events}/{count}, прогноз 0.8, разность {:+.2}", 0.8 - frequency);
    }
    println!("Вместе прогноз совпал с частотой, потому что равные по размеру группы дали разности противоположных знаков.");
}

// Чему учит этот урок:
// Учимся сопоставлять заявленную вероятность с наблюдаемой долей событий.
// На маленьком готовом наборе считаем разрыв; совпадение на пяти наблюдениях не доказывает
// калибровку модели в целом.
