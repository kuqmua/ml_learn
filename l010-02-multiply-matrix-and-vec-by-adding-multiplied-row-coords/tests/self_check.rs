// Сначала умножь каждую строку матрицы на вектор вручную.
#[test]
#[ignore = "заполни ответы и запусти тест с --ignored"]
fn multiply_matrix_by_vector() {
    let result: Option<[i32; 3]> = None; // [[1, 2, 2], [3, 4, 1], [2, 1, 3]] · [5, 6, 2]
    let result: [i32; 3] = result.expect("впиши три числа в Some([..., ..., ...])");
    assert_eq!(result, [21, 41, 22]);

    // Почему умножение матрицы 3×3 на вектор из двух чисел недопустимо?
    let compatible_with_two_values: Option<bool> = None;
    assert_eq!(compatible_with_two_values, Some(false));
}
