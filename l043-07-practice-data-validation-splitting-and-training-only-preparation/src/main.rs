// Урок 043. Соединять разбор строк, разделение данных и вычисление статистики только по обучающей
// части.
// Вычитаем обучающее среднее из тестовых признаков, сохраняя независимость итоговой проверки.

fn main() {
    const SAMPLE_COMMA_SEPARATED_VALUES: &str = "feature,target\n1,0\n2,0\n3,1\n4,1\n5,0\n6,1\n7,0\n8,1\n9,1\n10,0\n";

    let mut lines = SAMPLE_COMMA_SEPARATED_VALUES.lines();
    assert_eq!(lines.next(), Some("feature,target"), "неверная схема CSV");
    let mut records = Vec::new();
    for (index, line) in lines.enumerate() {
        let row = index + 2; // Заголовок занимает первую строку.
        let (feature, target) = line.split_once(',').unwrap_or_else(|| panic!("строка {row}: нет разделителя"));
        let value = feature.trim().parse::<f64>().unwrap_or_else(|_| panic!("строка {row}: нужен числовой признак"));
        assert!(value.is_finite(), "строка {row}: нужен конечный признак");
        let label = target.trim().parse::<u8>().unwrap_or_else(|_| panic!("строка {row}: нужна целая метка"));
        assert!(label <= 1, "строка {row}: ожидается метка 0 или 1");
        records.push((value, label));
    }
    assert!(records.len() >= 9, "для разделения нужны строки train, validation и test");
    let training_records: &[(f64, u8)] = &records[..6];
    let validation_records: &[(f64, u8)] = &records[6..8];
    let test_records: &[(f64, u8)] = &records[8..];

    // fit: берём только обучающие признаки, метки для этого не нужны.
    let feature_sum: f64 = training_records.iter().map(|&(feature, _)| feature).sum();
    let training_mean = feature_sum / training_records.len() as f64;
    // transform: применяем одну и ту же точку отсчёта ко всем частям.
    let center = |rows: &[(f64, u8)]| rows.iter().map(|&(feature, _)| feature - training_mean).collect::<Vec<_>>();
    let training = center(training_records);
    let validation = center(validation_records);
    let test = center(test_records);
    println!(
        "Размеры: обучение={}, выбор={}, тест={}",
        training_records.len(),
        validation_records.len(),
        test_records.len()
    );
    println!("Среднее только обучения={training_mean}. После вычитания: обучение={training:?}, проверка={validation:?}, тест={test:?}");
    assert_eq!(training_mean, 3.5);
    assert_eq!(training.iter().sum::<f64>(), 0.0);
    assert_eq!(validation, [3.5, 4.5]);
    assert_eq!(test, [5.5, 6.5]);
}

// Чему учит этот урок:
// Учимся соединять разбор строк, разделение данных и вычисление статистики только по обучающей
// части.
// Вычитаем обучающее среднее из тестовых признаков, сохраняя независимость итоговой проверки.
