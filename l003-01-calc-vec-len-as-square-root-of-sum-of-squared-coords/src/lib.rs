//! Урок 003. Считаем длину стрелки от начала координат до заданной точки.
//! Каждое число умножаем само на себя, складываем результаты и берём квадратный корень.
//! Для [3, 4]: 3×3 + 4×4 = 25, корень из 25 равен 5, потому что 5×5 = 25.
//! Смена знака координаты меняет направление, но не длину.

use l001_01_multiply_matching_coords_then_add_results::dot_product;

fn approximate_square_root_by_repeated_averaging(value: f64) -> f64 {
    debug_assert!(value.is_finite() && value > 0.0);
    // У прямоугольника площади value стороны estimate и value / estimate.
    // Начинаем с длинной стороны. Среднее приближает её к стороне квадрата.
    let mut estimate = value.max(1.0);
    loop {
        let next_estimate = (estimate + value / estimate) / 2.0;
        if next_estimate >= estimate {
            return estimate;
        }
        estimate = next_estimate;
    }
}

/// Берём квадратный корень из суммы квадратов координат: sqrt(v₁² + v₂² + …).
/// Получаем длину вектора — в математике это евклидова норма (норма L2).
/// По теореме Пифагора это расстояние от начала координат до конца вектора.
/// Например, для [3, 4]: sqrt(9 + 16) = 5.
pub fn vector_length(vector: &[f64]) -> f64 {
    let squared_length = dot_product(vector, vector).expect("у вектора и его копии одинаковая длина");
    if squared_length.is_normal() {
        return approximate_square_root_by_repeated_averaging(squared_length);
    }

    // У [1e200] длина помещается в f64, а её квадрат — нет.
    // У [1e-200] квадрат округляется до нуля. hypot учитывает масштаб до возведения в квадрат.
    vector.iter().fold(0.0, |length, &coordinate| length.hypot(coordinate))
}

#[cfg(test)]
mod tests {
    #[test]
    fn length_tracks_the_scale_even_if_the_square_does_not_fit() {
        for scale in [1e-200, 1e-30, 1.0, 1e30, 1e200] {
            let length = super::vector_length(&[3.0 * scale, 4.0 * scale]);
            assert!((length / scale - 5.0).abs() < 1e-12);
        }
        assert_eq!(super::vector_length(&[0.0, 0.0]), 0.0);
    }
}
