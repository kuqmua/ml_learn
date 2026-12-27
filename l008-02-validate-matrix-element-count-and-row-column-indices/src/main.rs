// Урок 008. Проверять размеры матрицы и границы индексов до чтения элемента.
// Переводим строку и столбец в индекс плоского списка, чтобы безопасно находить нужную ячейку.

fn main() {
    let elements: [i32; 6] = [1, 2, 3, 4, 5, 6];
    for (description, rows, columns, row, column, expected) in [
        ("допустимая ячейка", 2_usize, 3, 1, 2, Ok(6)),
        ("лишний столбец", 2, 4, 1, 2, Err("размеры не соответствуют числу элементов")),
        ("строка вне матрицы", 2, 3, 2, 0, Err("ячейка вне матрицы")),
        ("столбец вне матрицы", 2, 3, 1, 3, Err("ячейка вне матрицы")),
    ] {
        let result = if rows.checked_mul(columns) != Some(elements.len()) {
            Err("размеры не соответствуют числу элементов")
        } else if row >= rows || column >= columns {
            Err("ячейка вне матрицы")
        } else {
            Ok(elements[row * columns + column])
        };
        println!("{description}, матрица {rows}×{columns}, ячейка ({row},{column}) → {result:?}");
        assert_eq!(result, expected);
    }
}
