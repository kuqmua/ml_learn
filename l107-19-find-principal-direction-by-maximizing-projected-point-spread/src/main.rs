// Урок 107. Проецировать точки и сравнивать сохранённый разброс для двух кандидатных направлений.
// Проверяем, какое из этих направлений сохраняет информацию, а какое сводит все проекции к нулю.

use l001_01_multiply_matching_coords_then_add_results::dot_product;

fn main() {
    let centered_points: [[f64; 2]; 4] = [[-2.0, 0.0], [-1.0, 0.0], [1.0, 0.0], [2.0, 0.0]];
    let diagonal = std::f64::consts::FRAC_1_SQRT_2;
    let candidates = [[1.0, 0.0], [diagonal, diagonal], [0.0, 1.0]];
    let spreads = candidates.map(|direction| {
        let projections = centered_points.map(|point| dot_product(&point, &direction).unwrap());
        let spread = projections.iter().map(|coordinate| coordinate.powi(2)).sum::<f64>();
        println!("Ось {direction:.3?}: проекции {projections:.3?}, сумма квадратов {spread:.3}");
        spread
    });
    assert_eq!(spreads[0], 10.0);
    assert!((spreads[1] - 5.0).abs() < 1e-12);
    assert_eq!(spreads[2], 0.0);
    println!("Горизонтальная ось сохраняет весь разброс, диагональ — половину, вертикальная ось — ничего.");
}

// Чему учит этот урок:
// Учимся проецировать точки и сравнивать сохранённый разброс для двух кандидатных направлений.
// Проверяем, какое из этих направлений сохраняет информацию, а какое сводит все проекции к нулю.
