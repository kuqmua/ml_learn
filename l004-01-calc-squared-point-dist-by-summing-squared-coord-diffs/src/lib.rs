//! Урок 004. Измеряем, насколько далеко друг от друга две точки, пока без извлечения корня.
//! Вычитаем числа на одинаковых местах, умножаем каждую разницу саму на себя и складываем.
//! Для [1, 2] и [4, 6] получаем 3×3 + 4×4 = 25.
//! Ноль означает одну и ту же точку. Чем больше результат, тем дальше точки друг от друга.
//! Чтобы получить обычное расстояние, из этого результата нужно взять квадратный корень.

pub fn squared_distance<const DIMENSION: usize>(point1: &[f64; DIMENSION], point2: &[f64; DIMENSION]) -> Result<f64, &'static str> {
    if DIMENSION == 0 || point1.iter().chain(point2).any(|value| !value.is_finite()) {
        return Err("точки должны быть непустыми и содержать только конечные координаты");
    }
    let mut squared_sum: f64 = 0.0;
    for coordinate_index in 0..point1.len() {
        let difference: f64 = point1[coordinate_index] - point2[coordinate_index];
        squared_sum += difference * difference;
    }
    if !squared_sum.is_finite() {
        return Err("квадрат расстояния выходит за пределы f64");
    }
    if squared_sum == 0.0 && point1 != point2 {
        return Err("квадрат ненулевого расстояния слишком мал для f64");
    }
    Ok(squared_sum)
}

#[cfg(test)]
mod tests {
    #[test]
    fn underflow_does_not_turn_different_points_into_a_match() {
        assert!(super::squared_distance(&[0.0], &[1e-200]).is_err());
        assert_eq!(super::squared_distance(&[1e-200], &[1e-200]), Ok(0.0));
    }
}
