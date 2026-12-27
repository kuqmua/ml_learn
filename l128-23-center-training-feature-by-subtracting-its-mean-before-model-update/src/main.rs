// Урок 128. Центрируем признак и сравниваем один шаг обучения до и после подготовки.
// Вычитаем среднее, рассчитанное только по обучающим данным.
use l030_06_calc_mean_by_summing_values_and_dividing_by_count::arithmetic_mean;

fn main() {
    let inputs = [10.0_f64, 20.0, 30.0];
    let targets = [-10.0, 0.0, 10.0];
    let average_value = arithmetic_mean(&inputs).unwrap();
    let centered = inputs.map(|feature| feature - average_value);
    assert_eq!(centered, [-10.0, 0.0, 10.0]);
    println!("Входы={inputs:?}; среднее={average_value}; после центрирования={centered:?}");
    // В обеих системах координат начальный прогноз одинаков: input_weight=0, output_bias=0.
    let mut losses = Vec::new();
    for (label, features) in [("исходные", inputs), ("центрированные", centered)] {
        let mut input_weight = 0.0;
        let mut output_bias = 0.0;
        let prediction_loss = |input_weight: f64, output_bias: f64| {
            features
                .iter()
                .zip(targets)
                .map(|(&feature, expected_output)| (input_weight * feature + output_bias - expected_output).powi(2))
                .sum::<f64>()
                / 3.0
        };
        let before = prediction_loss(input_weight, output_bias);
        let gradient_weight = features
            .iter()
            .zip(targets)
            .map(|(&feature, expected_output)| 2.0 * (input_weight * feature + output_bias - expected_output) * feature)
            .sum::<f64>()
            / 3.0;
        let gradient_bias = features
            .iter()
            .zip(targets)
            .map(|(&feature, expected_output)| 2.0 * (input_weight * feature + output_bias - expected_output))
            .sum::<f64>()
            / 3.0;
        input_weight -= 0.005 * gradient_weight;
        output_bias -= 0.005 * gradient_bias;
        let after = prediction_loss(input_weight, output_bias);
        println!("{label}: вес={input_weight}, прибавка={output_bias}, ошибка {before} -> {after}");
        losses.push((before, after));
    }
    assert_eq!(losses[0].0, losses[1].0);
    assert!(losses[0].1 > losses[0].0);
    assert!(losses[1].1 < losses[1].0);
    // Это результат выбранного примера и скорости, не гарантия для любого шага.
    let new_input = 40.0;
    assert_eq!(new_input - average_value, 20.0);
    println!("Новый вход {new_input} преобразуем прежним обучающим средним: {}", new_input - average_value);
}

// Чему учит этот урок:
// Сравниваем одинаковый начальный прогноз и размер шага при разных представлениях признака.
// Видим, как центрирование меняет поведение обновления, и применяем обучающее среднее к новым входам.
// Центрирование не заменяет выбор скорости обучения и не гарантирует сходимость само по себе.
