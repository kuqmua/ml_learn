//! Делим матрицу по столбцам
fn main() {
    let matrix = [[1, 2], [3, 4]];
    let input = [5, 6];
    let partials: [[_; 2]; 2] = std::array::from_fn(|column| matrix.map(|row| row[column] * input[column]));
    let result: [i32; 2] = std::array::from_fn(|row| partials[0][row] + partials[1][row]);
    println!("Части {partials:?} → сумма {result:?}");
    assert_eq!(result, matrix.map(|row| row[0] * input[0] + row[1] * input[1]));
}
