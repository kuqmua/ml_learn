// Урок 137. Соединять нулевую рамку, проход фильтра и уменьшение карты выбором локальных максимумов.
// Прослеживаем размеры 5×5 → 7×7 → 5×5 → 3×3 и проверяем конкретные значения промежуточного и
// конечного результатов.

fn main() {
    let image = std::array::from_fn::<_, 5, _>(|r| std::array::from_fn::<_, 5, _>(|c| (5 * r + c + 1) as f64));
    let filter = [[1., 0., 0.], [0.; 3], [0., 0., -1.]];
    let mut padded = [[0.0; 7]; 7];
    for first_dimension_index in 0..5 {
        for second_dimension_index in 0..5 {
            padded[first_dimension_index + 1][second_dimension_index + 1] = image[first_dimension_index][second_dimension_index];
        }
    }
    let mut responses = [[0.0_f64; 5]; 5];
    for first_dimension_index in 0..5 {
        for second_dimension_index in 0..5 {
            for window_first_dimension_index in 0..3 {
                for window_second_dimension_index in 0..3 {
                    responses[first_dimension_index][second_dimension_index] += padded[first_dimension_index + window_first_dimension_index]
                        [second_dimension_index + window_second_dimension_index]
                        * filter[window_first_dimension_index][window_second_dimension_index];
                }
            }
        }
    }
    let mut pooled = [[f64::NEG_INFINITY; 3]; 3];
    for first_dimension_index in 0..3 {
        for second_dimension_index in 0..3 {
            for window_first_dimension_index in 0..3 {
                for window_second_dimension_index in 0..3 {
                    pooled[first_dimension_index][second_dimension_index] = pooled[first_dimension_index][second_dimension_index]
                        .max(responses[first_dimension_index + window_first_dimension_index][second_dimension_index + window_second_dimension_index]);
                }
            }
        }
    }
    println!("Изображение 5×5={image:?}\nС рамкой 7×7={padded:?}\nОтклики 5×5={responses:?}\nМаксимумы 3×3={pooled:?}");
    assert_eq!(responses[1][1], -12.0);
    assert_eq!(pooled, [[-7., -8., 9.], [-12., -12., 14.], [17., 18., 19.]]);
}

// Чему учит этот урок:
// Учимся соединять нулевую рамку, проход фильтра и уменьшение карты выбором локальных максимумов.
// Прослеживаем размеры 5×5 → 7×7 → 5×5 → 3×3 и проверяем конкретные значения промежуточного и
// конечного результатов.
