// Урок 122. Прибавлять один вектор постоянных значений по второму измерению для каждого первого индекса.
// Так одинаковые поправки применяются сразу ко всем примерам в группе.

fn main() {
    let matrix: [[f64; 3]; 3] = [[1.0, 2.0, 2.0], [3.0, 4.0, 1.0], [2.0, 1.0, 3.0]];
    let mut matrix_after_adding_constant_weight: [[f64; 3]; 3] = matrix;
    let constant_input_weight: [f64; 3] = [10.0, 20.0, 30.0];
    for first_dimension_index in 0..3 {
        for second_dimension_index in 0..3 {
            matrix_after_adding_constant_weight[first_dimension_index][second_dimension_index] += constant_input_weight[second_dimension_index];
        }
    }

    println!("До={matrix:?}; общая прибавка={constant_input_weight:?}; после={matrix_after_adding_constant_weight:?}");
    assert_eq!(
        matrix_after_adding_constant_weight,
        [[11.0, 22.0, 32.0], [13.0, 24.0, 31.0], [12.0, 21.0, 33.0]]
    );

    // В обратном проходе у каждого смещения три пути — по одному на строку.
    let incoming = [[1.0, 2.0, 3.0], [4.0, 5.0, 6.0], [0.0, 0.0, 0.0]];
    let bias_gradient: [f64; 3] = std::array::from_fn(|column| incoming.iter().map(|row| row[column]).sum());
    println!("Градиенты по выходам={incoming:?}; по общему смещению={bias_gradient:?}");
    assert_eq!(bias_gradient, [5.0, 7.0, 9.0]);
}

// Чему учит этот урок:
// Учимся прибавлять один вектор постоянных значений по второму измерению для каждого первого индекса.
// Так одинаковые поправки применяются сразу ко всем примерам в группе.
