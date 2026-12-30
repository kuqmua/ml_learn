// Урок 045. Строить простое правило, которое всегда предсказывает самый частый обучающий класс.
// Его доля верных ответов задаёт исходный ориентир для сравнения с более сложной моделью.

fn main() {
    let targets: [bool; 5] = [false, false, true, false, true];
    assert!(!targets.is_empty(), "для простого прогноза нужна хотя бы одна метка");
    let positive_count: usize = targets.iter().filter(|&&target| target).count();
    let majority_class: bool = positive_count * 2 > targets.len();
    let accuracy = |labels: &[bool]| labels.iter().filter(|&&label| label == majority_class).count() as f64 / labels.len() as f64;
    let test = [true, false, true, true];
    println!(
        "Всегда отвечаем {majority_class}. На обучении верны {:.0}% ответов, на тесте {:.0}%.",
        accuracy(&targets) * 100.0,
        accuracy(&test) * 100.0
    );
    assert_eq!(accuracy(&targets), 0.6);
    assert_eq!(accuracy(&test), 0.25);
    println!("На тесте считаем совпадения, но не выбираем класс заново. Сравниваем модели на одних и тех же строках.");
}

// Чему учит этот урок:
// Учимся строить простое правило, которое всегда предсказывает самый частый обучающий класс.
// Его доля верных ответов задаёт исходный ориентир для сравнения с более сложной моделью.
