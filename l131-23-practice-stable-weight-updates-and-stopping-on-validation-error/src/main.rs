// Урок 131. Соединять инерцию, ограничение производной и остановку по отдельной проверочной выборке.
// Сохраняем лучший вес по проверочной ошибке, чтобы не возвращать автоматически вес последнего
// шага.

fn main() {
    // Два отдельных набора: подбираем вес по training, останавливаем по validation.
    let training = [(1.0_f64, 3.0_f64)];
    let validation = [(1.0_f64, 2.5_f64)];
    let error = |input_weight: f64, rows: &[(f64, f64)]| {
        rows.iter()
            .map(|(feature, expected_output)| (input_weight * feature - expected_output).powi(2))
            .sum::<f64>()
            / rows.len() as f64
    };
    for gradient_momentum in [0.0, 0.8] {
        let mut input_weight = 8.0;
        let mut velocity = 0.0;
        let mut best_weight = input_weight;
        let mut best_loss = error(input_weight, &validation);
        let mut epochs_without_improvement = 0;
        for epoch_index in 0..200 {
            let loss_derivative = training
                .iter()
                .map(|(feature, expected_output)| 2.0 * (input_weight * feature - expected_output) * feature)
                .sum::<f64>()
                / training.len() as f64;
            let clipped_gradient = loss_derivative.clamp(-1.0, 1.0);
            velocity = gradient_momentum * velocity + clipped_gradient;
            input_weight -= 0.1 * velocity;
            let validation_error = error(input_weight, &validation);
            if validation_error < best_loss {
                best_loss = validation_error;
                best_weight = input_weight;
                epochs_without_improvement = 0;
            } else {
                epochs_without_improvement += 1;
            }
            if epoch_index % 10 == 0 {
                println!(
                    "Инерция={gradient_momentum}, шаг={epoch_index}: вес={input_weight:.4}, ошибка обучения={:.4}, проверки={validation_error:.4}",
                    error(input_weight, &training)
                );
            }
            if epochs_without_improvement >= 12 {
                println!("Остановка после 12 шагов без улучшения проверки");
                break;
            }
        }
        println!("Возвращаем лучший вес={best_weight}, ошибка проверки={best_loss}");
        assert!(best_loss < error(8.0, &validation));
        assert!(best_loss <= error(input_weight, &validation));
    }
}

// Чему учит этот урок:
// Учимся соединять инерцию, ограничение производной и остановку по отдельной проверочной выборке.
// Сохраняем лучший вес по проверочной ошибке, чтобы не возвращать автоматически вес последнего
// шага.
