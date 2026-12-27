//! Урок 005. Считаем расстояние между двумя точками по прямой.
//! Берём сумму квадратов разниц из предыдущего урока и извлекаем квадратный корень.
//! Например, для разниц 3 и 4 получаем корень из 25, то есть расстояние 5.
//! Число координат у обеих точек должно совпадать; это проверяет тип массива.
//! Бесконечные и неопределённые координаты, а также переполнение дают ошибку.

use l004_01_calc_squared_point_dist_by_summing_squared_coord_diffs::squared_distance;

pub fn distance_between_points(point1: &[f64; 2], point2: &[f64; 2]) -> Result<f64, &'static str> {
    let squared_sum = squared_distance(point1, point2)?;

    Ok(squared_sum.sqrt())
}
