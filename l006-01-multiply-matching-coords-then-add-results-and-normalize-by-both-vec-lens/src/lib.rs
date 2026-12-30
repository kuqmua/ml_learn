//! Урок 006. Сравниваем направления двух стрелок независимо от их длин.
//! Сначала умножаем соответствующие числа и складываем результаты, как в уроке 001.
//! Затем делим сумму на длину первой стрелки и на длину второй.
//! Результат 1 означает одно направление, 0 — угол 90°, −1 — противоположные направления.
//! Например, [1, 0] и [10, 0] дают 1: длины разные, но направления совпадают.
//! Для нулевой стрелки направления нет, поэтому функция возвращает ошибку.

use l001_01_multiply_matching_coords_then_add_results::dot_product;
use l003_01_calc_vec_len_as_square_root_of_sum_of_squared_coords::vector_length;

// Деление всех координат на одно положительное число не меняет направления.
// После него самая большая по модулю координата равна 1: произведения не переполнятся.
fn rescale(vector: &[f64]) -> Result<Vec<f64>, &'static str> {
    if vector.iter().any(|coordinate| !coordinate.is_finite()) {
        return Err("для сравнения направлений нужны конечные координаты");
    }
    let scale = vector.iter().map(|coordinate| coordinate.abs()).fold(0.0, f64::max);
    if scale == 0.0 {
        return Err("у нулевого вектора нет направления");
    }
    Ok(vector.iter().map(|coordinate| coordinate / scale).collect())
}

pub fn cosine_similarity(first_vector: &[f64], second_vector: &[f64]) -> Result<f64, &'static str> {
    let first = rescale(first_vector)?;
    let second = rescale(second_vector)?;
    let numerator = dot_product(&first, &second)?;
    let product_of_lengths = vector_length(&first) * vector_length(&second);
    // Последнее округление иногда даёт число на один разряд за границей.
    Ok((numerator / product_of_lengths).clamp(-1.0, 1.0))
}

#[cfg(test)]
mod tests {

    #[test]
    fn reuses_earlier_lessons_and_rejects_zero_vector() {
        assert_eq!(super::cosine_similarity(&[1.0, 0.0], &[0.0, 1.0]), Ok(0.0));
        assert_eq!(super::cosine_similarity(&[1.0, 0.0], &[-1.0, 0.0]), Ok(-1.0));
        assert!(super::cosine_similarity(&[1.0, 0.0], &[0.0, 0.0]).is_err());
        assert!(super::cosine_similarity(&[f64::NAN], &[1.0]).is_err());
    }

    #[test]
    fn changing_units_preserves_the_angle() {
        for scale in [1e-200, 1.0, 1e200] {
            let cosine = super::cosine_similarity(&[3.0 * scale, 4.0 * scale], &[scale, 0.0]).unwrap();
            assert!((cosine - 0.6).abs() < 1e-12);
        }
    }
}
