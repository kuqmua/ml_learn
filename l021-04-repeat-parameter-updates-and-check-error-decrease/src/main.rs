// Урок 021. Повторять обновление параметра и останавливаться, когда производная близка к нулю.
// На простой функции приближаем параметр к значению 3, где ошибка минимальна.

use lesson_float_comparison::check_f64_eq_1e_minus_6;

fn main() {
    let mut parameter: f64 = 0.0;
    let mut previous_loss: f64 = (parameter - 3.0).powi(2);
    for epoch_index in 0..100 {
        let loss_derivative = 2.0 * (parameter - 3.0);
        if check_f64_eq_1e_minus_6(loss_derivative, 0.0) {
            println!("Остановка на шаге {epoch_index}: производная={loss_derivative:e}");
            break;
        }
        parameter -= 0.2 * loss_derivative;
        let prediction_loss = (parameter - 3.0).powi(2);
        assert!(prediction_loss < previous_loss);
        if epoch_index < 3 || epoch_index % 10 == 0 {
            println!("Шаг {epoch_index}: параметр={parameter:.6}, ошибка={prediction_loss:.9}");
        }
        previous_loss = prediction_loss;
    }
    assert!(check_f64_eq_1e_minus_6(parameter, 3.0));
}

// Чему учит этот урок:
// Учимся повторять обновление параметра и останавливаться, когда производная близка к нулю.
// На простой функции приближаем параметр к значению 3, где ошибка минимальна.
