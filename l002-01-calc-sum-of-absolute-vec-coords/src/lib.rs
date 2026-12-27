//! Урок 002. Складываем величины чисел, не учитывая их знаки.
//! Для [-3, 4] получаем 3 + 4 = 7. Минус не уменьшает результат.
//! Это длина пути, если двигаться только вдоль осей: сначала на 3, затем на 4.
//! Длина прямого пути считается иначе — в следующем уроке.

pub fn sum_of_absolute_coordinates(vector: &[f64]) -> f64 {
    let mut sum_of_absolute_coordinates: f64 = 0.0;
    for &coordinate in vector {
        sum_of_absolute_coordinates += if coordinate < 0.0 { -coordinate } else { coordinate };
    }
    sum_of_absolute_coordinates
}
