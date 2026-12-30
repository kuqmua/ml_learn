// Урок 013. Считаем суммы строк, сравниваем столбцы и восстанавливаем вход.
// В каждой строке A записано, сколько товаров трёх видов взяли в одну корзину.
// При цене 1 за штуку A × [1, 1, 1] даёт число товаров в каждой корзине.
// Затем по известным суммам чеков b решаем обратную задачу: какие были цены?

use l001_01_multiply_matching_coords_then_add_results::dot_product;

fn main() {
    #[derive(Debug, PartialEq)]
    struct Matrix {
        rows: usize,
        columns: usize,
        data: Vec<f64>,
    }

    impl Matrix {
        /// В буфере подряд лежат все элементы первой строки, затем второй и так далее.
        fn from_rows(rows: usize, columns: usize, data: Vec<f64>) -> Result<Self, &'static str> {
            if rows.checked_mul(columns) != Some(data.len()) {
                return Err("число элементов должно равняться числу строк, умноженному на число столбцов");
            }
            Ok(Self { rows, columns, data })
        }

        fn row(&self, index: usize) -> &[f64] {
            assert!(index < self.rows, "строка вне матрицы");
            let start = index * self.columns;
            &self.data[start..start + self.columns]
        }
    }

    let left_matrix = Matrix::from_rows(3, 3, vec![1.0, 2.0, 2.0, 3.0, 4.0, 1.0, 2.0, 1.0, 3.0]).unwrap();
    let input_vector: [f64; 3] = [1.0; 3];
    let mut output_vector = Vec::with_capacity(left_matrix.rows);
    for row in 0..left_matrix.rows {
        output_vector.push(dot_product(left_matrix.row(row), &input_vector).expect("каждому товару нужна цена"));
    }
    // У первого товара количества по корзинам равны 1, 3 и 2.
    // Соберём их в первую строку Aᵀ, затем повторим для других товаров.
    let mut transposed_elements: Vec<f64> = Vec::with_capacity(left_matrix.data.len());
    for column in 0..left_matrix.columns {
        for row in 0..left_matrix.rows {
            transposed_elements.push(left_matrix.row(row)[column]);
        }
    }
    let transposed_matrix = Matrix::from_rows(left_matrix.columns, left_matrix.rows, transposed_elements).unwrap();
    // Для AᵀA нужны строка Aᵀ и столбец A. Столбец уже хранится как строка Aᵀ.
    // Например, для товаров 0 и 1 получим 1×2 + 3×4 + 2×1 = 16.
    let mut result_elements = Vec::new();
    for first_product in 0..left_matrix.columns {
        for second_product in 0..left_matrix.columns {
            let first = transposed_matrix.row(first_product);
            let second = transposed_matrix.row(second_product);
            result_elements.push(dot_product(first, second).expect("оба столбца описывают одни и те же корзины"));
        }
    }
    let result_matrix = Matrix::from_rows(left_matrix.columns, left_matrix.columns, result_elements).unwrap();

    assert_eq!(output_vector, vec![5.0, 8.0, 6.0]);
    assert_eq!(transposed_matrix.data, vec![1.0, 3.0, 2.0, 2.0, 4.0, 1.0, 2.0, 1.0, 3.0]);
    println!("Число товаров в каждой корзине, A × [1, 1, 1]: {output_vector:?}");

    assert_eq!(result_matrix.data, vec![14.0, 16.0, 11.0, 16.0, 21.0, 11.0, 11.0, 11.0, 14.0]);
    for product in 0..left_matrix.columns {
        println!(
            "Товар {product}: количества по корзинам {:?}, строка AᵀA {:?}",
            transposed_matrix.row(product),
            result_matrix.row(product)
        );
    }
    // Для поиска цен снова нужна исходная A, а не таблица сравнений AᵀA.
    // Первая корзина даёт уравнение: цена₀ + 2 × цена₁ + 2 × цена₂ = 11.
    let right_hand_side = [11.0, 14.0, 13.0];
    let mut coefficients = left_matrix.data.clone();
    let mut solution = right_hand_side;
    for pivot in 0..3 {
        let divisor = coefficients[3 * pivot + pivot];
        assert_ne!(divisor, 0.0, "для этого примера перестановка строк не требуется");
        // Делим обе стороны уравнения, чтобы коэффициент выбранной цены стал единицей.
        for col in 0..3 {
            coefficients[3 * pivot + col] /= divisor;
        }
        solution[pivot] /= divisor;
        for row in 0..3 {
            if row == pivot {
                continue;
            }
            let factor = coefficients[3 * row + pivot];
            // Например, в строке 1 коэффициент первой цены равен 3.
            // Вычитаем три копии строки 0: коэффициент станет 0, справа будет 14 − 3 × 11.
            for col in 0..3 {
                coefficients[3 * row + col] -= factor * coefficients[3 * pivot + col];
            }
            solution[row] -= factor * solution[pivot];
        }
    }
    assert_eq!(solution, [1.0, 2.0, 3.0]);
    // Проверяем все три уравнения.
    println!("Восстановленные цены: {solution:?}");
    for row in 0..left_matrix.rows {
        let restored = dot_product(left_matrix.row(row), &solution).unwrap();
        assert_eq!(restored, right_hand_side[row]);
        println!("Корзина {row}: количества {:?}, сумма чека {restored}", left_matrix.row(row));
    }
    assert!(Matrix::from_rows(3, 4, vec![1.0; 9]).is_err());
    assert!(Matrix::from_rows(usize::MAX, 2, vec![]).is_err());
}

// Чему учит этот урок:
// В A каждая строка описывает корзину, в Aᵀ — один товар, а в AᵀA сопоставлены пары товаров.
// Проверяем найденные цены на исходных корзинах, чтобы убедиться в совпадении всех трёх чеков.
