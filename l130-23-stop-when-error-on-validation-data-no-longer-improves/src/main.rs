// Урок 23.6. Остановка обучения, когда ошибка на проверочных данных перестаёт улучшаться.
// Зачем здесь эта тема: Продолжение обучения после ухудшения validation может усилить переобучение.
// Почему код устроен так: Отслеживаем лучший результат и останавливаемся после нескольких эпох без
//   улучшения.
// Представь: Если validation перестала улучшаться несколько эпох, продолжать обучение уже
//   необязательно.
//
// Останавливаем обучение после двух эпох подряд, за которые ошибка на проверочных данных не уменьшилась.
// Улучшение сбрасывает счётчик; при постоянном улучшении остановки нет.

fn main() {
    let cases: [(&str, &[f64], Option<usize>); 4] = [
        ("два ухудшения подряд", &[0.8, 0.6, 0.5, 0.52, 0.55, 0.58], Some(5)),
        ("равенство не улучшает минимум", &[0.9, 0.5, 0.5, 0.5], Some(4)),
        ("улучшение сбрасывает счётчик", &[0.8, 0.9, 0.7, 0.8, 0.6], None),
        ("каждая эпоха лучше", &[0.8, 0.7, 0.6, 0.5], None),
    ];
    let allowed_non_improving_epochs_before_stopping: i32 = 2;
    for (description, validation_losses, expected_stop) in cases {
        let mut best: f64 = f64::INFINITY;
        let mut best_epoch = 0;
        let mut consecutive_epochs_without_lower_validation_error: i32 = 0;
        let mut stopped_at: Option<usize> = None;
        for (epoch_index, &prediction_loss) in validation_losses.iter().enumerate() {
            if prediction_loss < best {
                best = prediction_loss;
                best_epoch = epoch_index + 1;
                consecutive_epochs_without_lower_validation_error = 0;
            } else {
                consecutive_epochs_without_lower_validation_error += 1;
            }
            if consecutive_epochs_without_lower_validation_error >= allowed_non_improving_epochs_before_stopping {
                stopped_at = Some(epoch_index + 1);
                break;
            }
        }
        assert_eq!(stopped_at, expected_stop);

        let status = stopped_at.map_or_else(|| "досрочной остановки нет".to_string(), |epoch| format!("остановка на эпохе {epoch}"));
        println!("{description}: минимум {best} на эпохе {best_epoch}, {status}");
    }
}

// Чему учит этот урок:
// Учимся отслеживать лучшее значение проверочной ошибки и считать шаги без улучшения.
// На готовых последовательностях проверяем остановку и сброс счётчика после нового улучшения.
