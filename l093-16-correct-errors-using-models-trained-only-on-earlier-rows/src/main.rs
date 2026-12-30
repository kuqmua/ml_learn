// Урок 16.4. Исправление ошибок моделями, обученными только на предыдущих строках.
// Зачем здесь эта тема: Последовательный бустинг категорий должен избегать просмотра будущих меток
//   во время обучения.
// Почему код устроен так: Считаем прогноз по предыдущим строкам в фиксированном порядке, затем
//   обновляем статистику.
// Представь: Когда обрабатываем третью строку, её прогноз опирается только на информацию предыдущих
//   строк.
// Упорядоченный бустинг исключает собственную метку из предсказания, по которому считают её градиент.

fn main() {
    let targets: [f64; 4] = [1.0, 0.0, 1.0, 1.0];
    let initial_target_average: f64 = 0.5;

    // Начальное среднее имеет вес одного условного ответа.
    fn residuals_from_past(targets: &[f64], initial_target_average: f64) -> Vec<f64> {
        let mut previous_target_sum = 0.0;
        targets
            .iter()
            .enumerate()
            .map(|(example_index, &target)| {
                let prediction = (previous_target_sum + initial_target_average) / (example_index + 1) as f64;
                let residual = target - prediction;
                previous_target_sum += target;
                residual
            })
            .collect()
    }
    let original = residuals_from_past(&targets, initial_target_average);
    assert_eq!(original, [0.5, -0.75, 0.5, 0.375]);
    let mut changed = targets;
    changed[3] = 0.0;
    let after = residuals_from_past(&changed, initial_target_average);
    println!("Остатки (цель минус прогноз)={original:?}; после изменения последней метки={after:?}");
    assert_eq!(original[..3], after[..3]);
    assert_ne!(original[3], after[3]);
    println!("Будущий ответ не изменил прошлые оценки.");
}

// Чему учит этот урок:
// Учимся вычислять прогноз для строки по накопленной сумме только предыдущих ответов.
// Сначала считаем ошибку текущего прогноза, затем добавляем текущий ответ в историю для следующих
// строк.
