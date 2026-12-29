// Урок 013. Хранить матрицу в структуре: размеры измерений отдельно, элементы последовательно в Vec.
// Проверяем размеры, извлекаем вложенные массивы, умножаем матрицу на вектор и переставляем измерения.
// Соединяем операции, вычисляя произведение транспонированной матрицы на исходную.
// Решаем систему Ax=b для этой матрицы и проверяем ответ обратным умножением.

use l001_01_multiply_matching_coords_then_add_results::dot_product;

fn main() {
    #[derive(Debug, PartialEq)]
    struct Matrix {
        first_dimension_length: usize,

        second_dimension_length: usize,

        data: Vec<f64>,
    }

    impl Matrix {
        /// Создаём матрицу из плоского массива: сначала перебирается второе измерение, затем первое.
        fn create_matrix_from_elements_listed_row_by_row(
            first_dimension_length: usize,

            second_dimension_length: usize,

            data: Vec<f64>,
        ) -> Result<Self, &'static str> {
            if first_dimension_length * second_dimension_length != data.len() {
                return Err("число элементов должно равняться произведению размеров двух измерений");
            }
            Ok(Self {
                first_dimension_length,
                second_dimension_length,
                data,
            })
        }

        fn value_at_row_and_column(&self, first_dimension_index: usize, second_dimension_index: usize) -> f64 {
            self.data[first_dimension_index * self.second_dimension_length + second_dimension_index]
        }
    }

    let left_matrix: Matrix = Matrix::create_matrix_from_elements_listed_row_by_row(3, 3, vec![1.0, 2.0, 2.0, 3.0, 4.0, 1.0, 2.0, 1.0, 3.0]).unwrap();
    let input_vector: [f64; 3] = [1.0; 3];
    assert_eq!(left_matrix.second_dimension_length, input_vector.len(), "несовместимые формы");
    let mut output_vector: Vec<f64> = Vec::with_capacity(left_matrix.first_dimension_length);
    for first_dimension_index in 0..left_matrix.first_dimension_length {
        let row_start: usize = first_dimension_index * left_matrix.second_dimension_length;
        let row_end: usize = row_start + left_matrix.second_dimension_length;

        output_vector.push(
            dot_product(&left_matrix.data[row_start..row_end], &input_vector).expect("размер второго измерения должен совпадать с числом координат вектора"),
        );
    }
    let mut transposed_elements: Vec<f64> = Vec::with_capacity(left_matrix.data.len());
    for second_dimension_index in 0..left_matrix.second_dimension_length {
        for first_dimension_index in 0..left_matrix.first_dimension_length {
            transposed_elements.push(left_matrix.value_at_row_and_column(first_dimension_index, second_dimension_index));
        }
    }
    let transposed_matrix: Matrix = Matrix {
        first_dimension_length: left_matrix.second_dimension_length,

        second_dimension_length: left_matrix.first_dimension_length,

        data: transposed_elements,
    };
    assert_eq!(
        transposed_matrix.second_dimension_length, left_matrix.first_dimension_length,
        "несовместимые формы"
    );
    let mut result_elements: Vec<f64> = Vec::with_capacity(transposed_matrix.first_dimension_length * left_matrix.second_dimension_length);
    for first_dimension_index in 0..transposed_matrix.first_dimension_length {
        for second_dimension_index in 0..left_matrix.second_dimension_length {
            let row_start: usize = first_dimension_index * transposed_matrix.second_dimension_length;
            let row_end: usize = row_start + transposed_matrix.second_dimension_length;

            result_elements.push(
                dot_product(
                    &transposed_matrix.data[row_start..row_end],
                    &(0..left_matrix.first_dimension_length)
                        .map(|shared_index| left_matrix.value_at_row_and_column(shared_index, second_dimension_index))
                        .collect::<Vec<_>>(),
                )
                .expect("внутренние размеры матриц должны совпадать"),
            );
        }
    }
    let result_matrix: Matrix =
        Matrix::create_matrix_from_elements_listed_row_by_row(transposed_matrix.first_dimension_length, left_matrix.second_dimension_length, result_elements)
            .unwrap();

    assert_eq!(output_vector, vec![5.0, 8.0, 6.0]);
    assert_eq!(transposed_matrix.data, vec![1.0, 3.0, 2.0, 2.0, 4.0, 1.0, 2.0, 1.0, 3.0]);
    // Значения с фиксированным вторым индексом сравниваем с собой или с другим таким набором.
    // В результате A^T*A для каждой пары вторых индексов суммируем произведения по первому измерению.
    println!("Исходная матрица: {:?}; умножение на [1,1,1]: {output_vector:?}", left_matrix.data);
    println!("Транспонированная: {:?}", transposed_matrix.data);

    assert_eq!(result_matrix.data, vec![14.0, 16.0, 11.0, 16.0, 21.0, 11.0, 11.0, 11.0, 14.0]);
    println!("Суммы произведений по первому измерению, A^T*A: {:?}", result_matrix.data);
    // Обратная задача: исключаем по одной неизвестной из остальных строк.
    let right_hand_side = [11.0, 14.0, 13.0];
    let mut coefficients = left_matrix.data.clone();
    let mut solution = right_hand_side;
    for pivot in 0..3 {
        let divisor = coefficients[3 * pivot + pivot];
        assert_ne!(divisor, 0.0, "для этого примера перестановка строк не требуется");
        for col in 0..3 {
            coefficients[3 * pivot + col] /= divisor;
        }
        solution[pivot] /= divisor;
        for row in 0..3 {
            if row == pivot {
                continue;
            }
            let factor = coefficients[3 * row + pivot];
            for col in 0..3 {
                coefficients[3 * row + col] -= factor * coefficients[3 * pivot + col];
            }
            solution[row] -= factor * solution[pivot];
        }
    }
    assert_eq!(solution, [1.0, 2.0, 3.0]);
    // Проверяем все три уравнения.
    for first_dimension_index in 0..left_matrix.first_dimension_length {
        let start = first_dimension_index * left_matrix.second_dimension_length;
        let restored = dot_product(&left_matrix.data[start..start + left_matrix.second_dimension_length], &solution).unwrap();
        assert_eq!(restored, right_hand_side[first_dimension_index]);
        println!("Строка {first_dimension_index}: найденный вход {solution:?} даёт {restored}");
    }
    assert!(Matrix::create_matrix_from_elements_listed_row_by_row(3, 4, vec![1.0; 9]).is_err());
}

// Чему учит этот урок:
// Учимся хранить матрицу в структуре: размеры измерений отдельно, элементы последовательно в Vec.
// Проверяем размеры, извлекаем вложенные массивы, умножаем матрицу на вектор и переставляем измерения.
// Соединяем операции, вычисляя произведение транспонированной матрицы на исходную.
// Решаем систему Ax=b для этой матрицы и проверяем ответ обратным умножением.
