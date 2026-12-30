// Урок 054. Определять прямую по двум обучающим точкам и оценивать её на отдельных примерах.
// Разделяем подбор параметров и проверку прогноза на данных, не использованных для подбора.

use l050_09_calc_mean_squared_error_by_summing_squared_errors_and_dividing_by_count::mean_squared_error;

fn main() {
    let training: [(f64, f64); 2] = [(1.0, 3.0), (2.0, 5.0)];
    assert!(training.len() >= 2, "для прямой нужны хотя бы две обучающие точки");
    assert_ne!(training[0].0, training[1].0, "обучающие точки должны иметь разные значения x");
    let input_weight: f64 = (training[1].1 - training[0].1) / (training[1].0 - training[0].0);
    let constant_input_weight: f64 = training[0].1 - input_weight * training[0].0;

    // Зафиксировали параметры. В обоих сценариях прогнозы одни и те же.
    let predictions = [3.0, 4.0].map(|feature| input_weight * feature + constant_input_weight);
    println!("Из обучающих точек нашли y={input_weight}*x+{constant_input_weight}; прогнозы теста={predictions:?}");
    assert_eq!(predictions, [7.0, 9.0]);
    for (description, targets, expected_error) in [("рост продолжается", [7.0, 9.0], 0.0), ("рост остановился", [7.0, 7.0], 2.0)]
    {
        let error = mean_squared_error(&targets, &predictions).unwrap();
        println!("{description}: цели={targets:?}, MSE={error}");
        assert_eq!(error, expected_error);
    }
}

// Чему учит этот урок:
// Учимся определять прямую по двум обучающим точкам и оценивать её на отдельных примерах.
// Разделяем подбор параметров и проверку прогноза на данных, не использованных для подбора.
