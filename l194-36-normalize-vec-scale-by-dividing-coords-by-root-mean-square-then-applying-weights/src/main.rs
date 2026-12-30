// Урок 194. Выравнивать масштаб вектора делением на корень из среднего квадратов координат.
// Проверяем средний квадрат нормализованных координат и почти одинаковый результат для исходного и
// удвоенного входа.

use lesson_float_comparison::check_f64_eq_1e_minus_8;

use l194_36_normalize_vec_scale_by_dividing_coords_by_root_mean_square_then_applying_weights::root_mean_square_normalization;

fn main() {
    let input_component: [f64; 2] = [3.0, 4.0];
    let normalized = root_mean_square_normalization(&input_component, &[1.0, 1.0], 1e-8).unwrap();
    let doubled = root_mean_square_normalization(&[6.0, 8.0], &[1.0, 1.0], 1e-8).unwrap();
    let constant = root_mean_square_normalization(&[3., 3.], &[1., 1.], 1e-8).unwrap();
    println!("Обе координаты равны 3: RMSNorm даёт {constant:.6?}, LayerNorm из урока 176 дал нули.");
    assert!(check_f64_eq_1e_minus_8(constant[0], 1.0));
    let large = root_mean_square_normalization(&[3e200, 4e200], &[1.; 2], 1e-8).unwrap();
    println!("Вход={input_component:?}; после={normalized:.7?}; удвоенный вход после={doubled:.7?}");
    println!("При масштабе 1e200 результат {large:.7?}. Квадраты исходных координат не поместились бы в f64.");
    for coordinate_index in 0..2 {
        assert!(check_f64_eq_1e_minus_8(normalized[coordinate_index], doubled[coordinate_index]));
        assert!(check_f64_eq_1e_minus_8(normalized[coordinate_index], large[coordinate_index]));
    }
    assert!(check_f64_eq_1e_minus_8(
        normalized.iter().map(|coordinate| coordinate * coordinate).sum::<f64>() / 2.0,
        1.0
    ));
}

// Чему учит этот урок:
// Учимся выравнивать масштаб вектора делением на корень из среднего квадратов координат.
// Проверяем средний квадрат нормализованных координат и почти одинаковый результат для исходного и
// удвоенного входа.
