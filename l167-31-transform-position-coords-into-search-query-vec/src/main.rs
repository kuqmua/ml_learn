// Урок 167. Преобразовывать представление позиции в вектор запроса с помощью матрицы весов.
// Так задаём числовые признаки, по которым эта позиция будет искать подходящую информацию.

fn main() {
    let text_unit = [1.0, 2.0, 3.0];
    let query_weights = [[1., 0., 0.], [0., 0.5, 0.], [1., 0., 1.]];
    let query_vector = query_weights.map(|row| row.iter().zip(text_unit).map(|(weight, feature)| weight * feature).sum::<f64>());
    println!("Позиция={text_unit:?}; матрица Q={query_weights:?}; запрос={query_vector:?}");
    assert_eq!(query_vector, [1., 1., 4.]);
    let score = |vector: [f64; 3]| vector[0] + vector[1] - vector[2];
    println!("Совпадение с ключом [1,1,−1]: до={}, после={}", score(text_unit), score(query_vector));
    assert_ne!(score(text_unit), score(query_vector));
}

// Чему учит этот урок:
// Учимся преобразовывать представление позиции в вектор запроса с помощью матрицы весов.
// Так задаём числовые признаки, по которым эта позиция будет искать подходящую информацию.
