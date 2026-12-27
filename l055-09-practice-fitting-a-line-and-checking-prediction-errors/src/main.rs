// Урок 055. Многократно обновлять вес и постоянную прибавку по средней производной ошибки.
// Считаем ошибку на отдельных примерах и ошибку постоянного прогноза, получая основу для сравнения
// моделей.

use l050_09_calc_mean_squared_error_by_summing_squared_errors_and_dividing_by_count::calc_mean_squared_error_by_summing_squared_errors_and_dividing_by_count;

fn main() {
    const TRAINING_EXAMPLES: [(f64, f64); 5] = [(0.0, 1.0), (1.0, 3.0), (2.0, 5.0), (3.0, 7.0), (4.0, 9.0)];
    let mut weight = 0.0;
    let mut bias = 0.0;
    let learning_rate = 0.02;
    let sample_count = TRAINING_EXAMPLES.len() as f64;

    for _ in 0..3000 {
        // Для MSE производная по прогнозу равна 2 · (прогноз − цель) / число примеров.
        let mut weight_gradient = 0.0;
        let mut bias_gradient = 0.0;
        for (feature, target) in TRAINING_EXAMPLES {
            let prediction = weight * feature + bias;
            let prediction_gradient = 2.0 * (prediction - target) / sample_count;
            weight_gradient += prediction_gradient * feature;
            bias_gradient += prediction_gradient;
        }
        // Обе производные вычислены при одних и тех же параметрах.
        weight -= learning_rate * weight_gradient;
        bias -= learning_rate * bias_gradient;
    }

    let training_mean = TRAINING_EXAMPLES.iter().map(|(_, target)| target).sum::<f64>() / sample_count;
    let test = [(5.0, 11.0), (6.0, 13.0)];
    let targets = test.map(|(_, target)| target);
    let baseline_predictions = test.map(|_| training_mean);
    let predictions = test.map(|(feature, _)| weight * feature + bias);
    let model_error = calc_mean_squared_error_by_summing_squared_errors_and_dividing_by_count(&targets, &predictions).unwrap();
    let baseline_error = calc_mean_squared_error_by_summing_squared_errors_and_dividing_by_count(&targets, &baseline_predictions).unwrap();
    println!("Выученные параметры: вес={weight:.6}, прибавка={bias:.6}");
    println!("Тест: прогнозы={predictions:?}, ошибка={model_error:.6}; постоянный ответ: ошибка={baseline_error}");
    assert!(model_error < baseline_error);
    assert!(model_error < 1e-6);
}

// Чему учит этот урок:
// Учимся многократно обновлять вес и постоянную прибавку по средней производной ошибки.
// Считаем ошибку на отдельных примерах и ошибку постоянного прогноза, получая основу для сравнения
// моделей.
