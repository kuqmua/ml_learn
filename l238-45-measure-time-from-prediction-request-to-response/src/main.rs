// Урок 238. Собирать серию замеров прогноза и выбирать медиану и верхний процентиль.
// Для очень короткой операции стоимость измерения существенна; пример не измеряет задержку
// сетевого сервиса.

fn main() {
    let mut durations = Vec::new();
    for _ in 0..100 {
        let start = std::time::Instant::now();
        let input = std::hint::black_box(3.0_f64);
        let prediction = std::hint::black_box(2.0 * input + 1.0);
        durations.push(start.elapsed());
        assert_eq!(prediction, 7.0);
    }
    durations.sort();
    println!(
        "100 вызовов: верхняя медиана={:?}, p95={:?}, максимум={:?}",
        durations[50], durations[94], durations[99]
    );
    println!("Для настолько короткой операции заметна стоимость самого измерения; это не замер сетевого сервиса.");
    // Фиксированный пример: 90 быстрых запросов, затем граница 40 нс и медленный хвост.
    for (slow, tail_time) in [(5, 80), (5, 800), (6, 80)] {
        let mut sample = [22; 100];
        sample[90..].fill(40);
        sample[100 - slow..].fill(tail_time);
        let late = sample.iter().filter(|&&time| time > 40).count();
        println!(
            "Превышений 40 нс: {late}, места 94–96: {:?} нс, p95={} нс, максимум={} нс",
            &sample[93..96],
            sample[94],
            sample[99]
        );
        assert_eq!(sample[94], if slow == 5 { 40 } else { tail_time });
        assert_eq!(sample[99], tail_time);
    }
}

// Чему учит этот урок:
// Учимся собирать серию замеров прогноза и выбирать медиану и верхний процентиль.
// Для очень короткой операции стоимость измерения существенна; пример не измеряет задержку
// сетевого сервиса.
