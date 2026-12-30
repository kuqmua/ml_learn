// Урок 07.4. Заполнение пропусков серединой отсортированных обучающих значений.
// Зачем здесь эта тема: После разбиения пропуски нужно заполнить; медиана validation или test
//   внесла бы в обучение чужую информацию.
// Почему код устроен так: Считаем медиану только на train и применяем её к остальным частям без
//   пересчёта.
// Представь: Если в validation появился пропуск, подставляем медиану train; изменение validation не
//   должно менять эту медиану.
// Медиану вычисляем только по train, затем применяем к validation.

/// Медиана для нечётного числа значений: сортируем и берём середину. При чётном числе эта реализация берёт верхний средний элемент.

fn upper_median_for_missing_values(values: &[f64]) -> Option<f64> {
    let mut sorted: Vec<f64> = values.to_vec();
    sorted.sort_by(f64::total_cmp);
    sorted.get(sorted.len() / 2).copied()
}
fn main() {
    let training_data: [Option<f64>; 4] = [Some(1.0), None, Some(3.0), Some(5.0)];
    let validation: [Option<f64>; 2] = [None, Some(100.0)];

    let known: Vec<f64> = training_data.iter().flatten().copied().collect();
    let replacement = upper_median_for_missing_values(&known).expect("в обучении нет известных значений");
    let filled_training = training_data.map(|value| value.unwrap_or(replacement));
    let filled_validation = validation.map(|value| value.unwrap_or(replacement));
    assert_eq!(replacement, 3.0);
    assert_eq!(filled_training, [1.0, 3.0, 3.0, 5.0]);
    assert_eq!(filled_validation, [3.0, 100.0]);
    assert_eq!(upper_median_for_missing_values(&[2.0, 8.0]), Some(8.0));
    assert_eq!(upper_median_for_missing_values(&[]), None);
    println!("Известные значения обучения: {known:?}. Верхняя медиана: {replacement}");
    println!("Обучение: {filled_training:?}. Проверка: {filled_validation:?}");
}

// Чему учит этот урок:
// Учимся выбирать замену пропусков только по известным значениям обучающего набора.
// Применяем одну замену к обучению и проверке, чтобы проверочные данные не влияли на подготовку
// модели.
