//! Урок 006. Сравниваем направления двух стрелок независимо от их длин.
//! Сначала умножаем соответствующие числа и складываем результаты, как в уроке 001.
//! Затем делим сумму на длину первой стрелки и на длину второй.
//! Результат 1 означает одно направление, 0 — угол 90°, −1 — противоположные направления.
//! Например, [1, 0] и [10, 0] дают 1: длины разные, но направления совпадают.
//! Для нулевой стрелки направления нет, поэтому функция возвращает ошибку.

use l001_01_multiply_matching_coords_then_add_results::dot_product;
use l003_01_calc_vec_len_as_square_root_of_sum_of_squared_coords::vector_length;

pub fn cosine_similarity(first_vector: &[f64], second_vector: &[f64]) -> Result<f64, &'static str> {
    let dot_product: f64 = dot_product(first_vector, second_vector)?;
    let product_of_lengths: f64 = vector_length(first_vector) * vector_length(second_vector);
    if product_of_lengths == 0.0 {
        return Err("у нулевого вектора нет направления");
    }
    Ok(dot_product / product_of_lengths)
}

#[cfg(test)]
mod tests {

    #[test]
    // Определяем вычисление `reuses_earlier_lessons_and_rejects_zero_vector` для этого примера.
    fn reuses_earlier_lessons_and_rejects_zero_vector() {
        assert_eq!(super::cosine_similarity(&[1.0, 0.0], &[0.0, 1.0]), Ok(0.0));
        assert_eq!(super::cosine_similarity(&[1.0, 0.0], &[-1.0, 0.0]), Ok(-1.0));
        assert!(super::cosine_similarity(&[1.0, 0.0], &[0.0, 0.0]).is_err());
    }
}
