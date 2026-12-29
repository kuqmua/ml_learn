// Урок 132. Получать отклик фильтра как сумму попарных произведений весов и пикселей участка.
// Один результат описывает локальный рисунок, на который реагируют выбранные веса.

fn main() {
    let patch: [[f64; 3]; 3] = [[1., 2., 3.], [4., 5., 6.], [7., 8., 9.]];
    let filter_weights: [[f64; 3]; 3] = [[1., 0., 0.], [0., 0., 0.], [0., 0., -1.]];
    let mut response: f64 = 0.0;
    for first_dimension_index in 0..3 {
        for second_dimension_index in 0..3 {
            response += patch[first_dimension_index][second_dimension_index] * filter_weights[first_dimension_index][second_dimension_index];
        }
    }

    println!("Участок={patch:?}; фильтр={filter_weights:?}; отклик={response}");
    assert_eq!(response, -8.0);
    let uniform = [[4.0_f64; 3]; 3];
    let uniform_response = (0..3)
        .flat_map(|first_dimension_index| {
            (0..3).map(move |second_dimension_index| {
                uniform[first_dimension_index][second_dimension_index] * filter_weights[first_dimension_index][second_dimension_index]
            })
        })
        .sum::<f64>();
    assert_eq!(uniform_response, 0.0);
    println!("На одинаковых пикселях отклик={uniform_response}: фильтр реагирует на разницу.");
}

// Чему учит этот урок:
// Учимся получать отклик фильтра как сумму попарных произведений весов и пикселей участка.
// Один результат описывает локальный рисунок, на который реагируют выбранные веса.
