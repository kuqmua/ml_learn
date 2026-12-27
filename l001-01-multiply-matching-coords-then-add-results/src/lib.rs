//! Урок 001. Умножаем числа на одинаковых местах в двух списках и складываем результаты.
//! Например, для [1, 2] и [3, 4] получаем 1×3 + 2×4 = 11.
//! Так можно посчитать сумму признаков, каждый из которых умножен на свой вес.
//! Если представить списки как стрелки, знак результата говорит об угле между ними:
//! плюс — угол меньше 90°, минус — больше 90°, ноль — угол 90° или нулевая стрелка.
//! Величина результата зависит и от направлений, и от длин стрелок.
//! Списки должны содержать одинаковое количество чисел.

pub fn dot_product(first_vector: &[f64], second_vector: &[f64]) -> Result<f64, &'static str> {
    if first_vector.len() != second_vector.len() {
        return Err("векторы должны иметь одинаковое число координат");
    }
    let mut dot_product: f64 = 0.0;
    for coordinate_index in 0..first_vector.len() {
        dot_product += first_vector[coordinate_index] * second_vector[coordinate_index];
    }
    Ok(dot_product)
}

#[cfg(test)]
mod tests {

    #[test]
    // Определяем вычисление `handles_perpendicular_and_mismatched_vectors` для этого примера.
    fn handles_perpendicular_and_mismatched_vectors() {
        assert_eq!(super::dot_product(&[1.0, 2.0], &[-2.0, 1.0]), Ok(0.0));
        assert!(super::dot_product(&[1.0], &[1.0, 2.0]).is_err());
    }
}
