// Урок 011. Вычисляем стоимость каждой корзины в каждом магазине.
// В первой матрице строки — корзины, столбцы — товары. Во второй строки — товары, столбцы — магазины.
// Общая ось товаров нужна для попарного умножения. После сложения остаются корзины и магазины.
// Например, три корзины с четырьмя видами товаров и пять прайсов дают (3×4) × (4×5) → 3×5 чеков.

use l001_01_multiply_matching_coords_then_add_results::dot_product;

fn main() {
    let matrix1: [[f64; 3]; 3] = [[1.0, 2.0, 2.0], [3.0, 4.0, 1.0], [2.0, 1.0, 3.0]];
    let identity: [[f64; 3]; 3] = [[1.0, 0.0, 0.0], [0.0, 1.0, 0.0], [0.0, 0.0, 1.0]];
    let matrix2: [[f64; 3]; 3] = [[5.0, 6.0, 1.0], [7.0, 8.0, 2.0], [1.0, 2.0, 3.0]];
    for (description, matrix_on_left, matrix_on_right, expected) in [
        (
            "обычный порядок",
            matrix1,
            matrix2,
            [[21.0, 26.0, 11.0], [44.0, 52.0, 14.0], [20.0, 26.0, 13.0]],
        ),
        (
            "обратный порядок",
            matrix2,
            matrix1,
            [[25.0, 35.0, 19.0], [35.0, 48.0, 28.0], [13.0, 13.0, 13.0]],
        ),
        ("единичная справа", matrix1, identity, matrix1),
        ("единичная слева", identity, matrix1, matrix1),
    ] {
        assert_eq!(matrix_on_left[0].len(), matrix_on_right.len(), "внутренние размеры матриц должны совпадать");
        let mut multiplied_matrix: [[f64; 3]; 3] = [[0.0; 3]; 3];
        for column in 0..matrix_on_right[0].len() {
            // Собираем столбец один раз. В обычном порядке это цены одного магазина.
            let column_values: [f64; 3] = matrix_on_right.map(|row| row[column]);
            for row in 0..matrix_on_left.len() {
                multiplied_matrix[row][column] = dot_product(&matrix_on_left[row], &column_values).expect("внутренние размеры матриц должны совпадать");
            }
        }
        assert_eq!(multiplied_matrix, expected);
        println!("{description}: {multiplied_matrix:?}");
    }
    println!("В обычном порядке первая корзина стоит 21, 26 и 11. В обратном порядке формы совместимы, но это уже не чеки.");
    let incompatible_left_shape: (i32, i32) = (3, 4);
    let incompatible_right_shape: (i32, i32) = (3, 3);
    assert_ne!(incompatible_left_shape.1, incompatible_right_shape.0);
    println!(
        "Матрицы {:?} и {:?} нельзя умножить: внутренние размеры {} и {} различаются",
        incompatible_left_shape, incompatible_right_shape, incompatible_left_shape.1, incompatible_right_shape.0
    );
}

// Чему учит этот урок:
// Учимся вычислять каждый элемент произведения матриц суммированием по общему измерению.
// Проверяем, что порядок умножения влияет на ответ, а умножение на единичную матрицу сохраняет
// значения.
