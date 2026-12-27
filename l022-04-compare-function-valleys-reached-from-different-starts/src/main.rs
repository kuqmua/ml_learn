// Урок 022. Запускать уменьшение ошибки из разных начальных точек.
// На функции с двумя впадинами видим, что итоговый параметр зависит от старта.

fn main() {
    let loss = |parameter: f64| parameter.powi(4) - 2.0 * parameter * parameter;
    let mut results = Vec::new();
    for start in [-0.5_f64, 0.5] {
        let mut parameter = start;
        for _ in 0..100 {
            parameter -= 0.1 * (4.0 * parameter * parameter * parameter - 4.0 * parameter);
        }
        println!("Начали с {start}, пришли к {parameter}; ошибка {} -> {}", loss(start), loss(parameter));
        assert!(loss(parameter) < loss(start));
        results.push(parameter);
    }
    assert!(results[0] < 0.0 && results[1] > 0.0);
    println!("Получили разные параметры. В этой симметричной функции обе впадины одинаково глубоки.");
}

// Чему учит этот урок:
// Учимся запускать уменьшение ошибки из разных начальных точек.
// На функции с двумя впадинами видим, что итоговый параметр зависит от старта.
