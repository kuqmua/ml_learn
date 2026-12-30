// Урок 234. Делать повторные замеры пакетного прогноза при разных размерах входа.
// Показываем медиану времени, защищаем вычисление от удаления оптимизатором и не требуем строгой
// пропорциональности шумных замеров.

fn main() {
    for size in [10, 100, 1000, 100_000] {
        let features = vec![1.0_f64; size];
        let mut timings = Vec::new();
        for _ in 0..5 {
            let start = std::time::Instant::now();
            let predictions: Vec<_> = std::hint::black_box(&features).iter().map(|&feature| 2.0 * feature + 1.0).collect();
            std::hint::black_box(&predictions);
            timings.push(start.elapsed());
            assert_eq!(predictions.len(), size);
        }
        timings.sort();
        let median = timings[timings.len() / 2];
        println!("Строк={size}, замеры по возрастанию {timings:?}, медиана {median:?}");
        if median.is_zero() {
            println!("Длительность ниже разрешения таймера. Увеличь объём работы перед расчётом скорости.");
        } else {
            let rows_per_second = size as f64 / median.as_secs_f64();
            println!("При медианном времени: {rows_per_second:.0} строк/с без чтения и записи CSV");
        }
    }
    println!("Замеры зависят от машины и нагрузки; строгую пропорциональность времени не предполагаем.");
}

// Чему учит этот урок:
// Учимся делать повторные замеры пакетного прогноза при разных размерах входа.
// Показываем медиану времени, защищаем вычисление от удаления оптимизатором и не требуем строгой
// пропорциональности шумных замеров.
