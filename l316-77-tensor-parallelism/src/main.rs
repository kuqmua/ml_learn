//! Делим матрицу по столбцам
fn main() {
    let matrix = [[1, 2, 2], [3, 4, 1], [2, 1, 3]];
    let input = [5, 6, 2];
    let partials: [[_; 3]; 3] = std::array::from_fn(|column| matrix.map(|row| row[column] * input[column]));
    let result: [i32; 3] = std::array::from_fn(|row| partials.iter().map(|part| part[row]).sum());
    println!("Части {partials:?} → сумма {result:?}");
    assert_eq!(
        result,
        matrix.map(|row| row.iter().zip(input).map(|(weight, feature)| weight * feature).sum::<i32>())
    );
}
