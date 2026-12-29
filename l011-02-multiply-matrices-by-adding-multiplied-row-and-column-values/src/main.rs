// Урок 011. Строим новую таблицу из двух исходных таблиц чисел.
// Для каждой ячейки берём строку левой матрицы и столбец правой. Перемножаем их элементы попарно и складываем.
// Умножаем числа на одинаковых местах и складываем результаты.
// Поэтому второе измерение первого массива должно совпадать с первым измерением второго.
// Например, таблицы 3×4 и 4×5 дают результат 3×5.

use l001_01_multiply_matching_coords_then_add_results::dot_product;

fn main() {
    let matrix1: [[f64; 3]; 3] = [[1.0, 2.0, 2.0], [3.0, 4.0, 1.0], [2.0, 1.0, 3.0]];
    let identity: [[f64; 3]; 3] = [[1.0, 0.0, 0.0], [0.0, 1.0, 0.0], [0.0, 0.0, 1.0]];
    let matrix2: [[f64; 3]; 3] = [[5.0, 6.0, 1.0], [7.0, 8.0, 2.0], [1.0, 2.0, 3.0]];
    for (_description, matrix_on_left, matrix_on_right, expected) in [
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
        for first_dimension_index in 0..matrix_on_left.len() {
            for second_dimension_index in 0..matrix_on_right[0].len() {
                let column_values: [f64; 3] = matrix_on_right.map(|row| row[second_dimension_index]);
                multiplied_matrix[first_dimension_index][second_dimension_index] =
                    dot_product(&matrix_on_left[first_dimension_index], &column_values).expect("внутренние размеры матриц должны совпадать");
            }
        }
        assert_eq!(multiplied_matrix, expected);
        println!("{_description}: результат={multiplied_matrix:?}");
    }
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
