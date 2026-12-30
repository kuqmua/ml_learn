// Урок 156. Создаём словарь, получаем векторы по идентификаторам и обучаем строки таблицы.
// Учебная задача: отличать названия животных от действия; это не универсальные смысловые векторы.
fn main() {
    let mut vocabulary = std::collections::BTreeMap::from([("<unk>", 0_usize)]);
    for word in ["кот", "спит", "пёс"] {
        vocabulary.insert(word, vocabulary.len());
    }
    let mut embeddings = vec![[0.0_f64; 3]; vocabulary.len()];
    let training = [("кот", 1.0), ("пёс", 1.0), ("спит", 0.0)];
    let classification_weights = [0.7, -0.4, 0.2];
    let probability = |row: [f64; 3]| {
        let class_score = row.iter().zip(classification_weights).map(|(feature, weight)| feature * weight).sum::<f64>();
        1.0 / (1.0 + (-class_score).exp())
    };
    let prediction_loss = |table: &[[f64; 3]]| {
        training
            .iter()
            .map(|&(word, expected_output)| {
                let predicted_probability = probability(table[vocabulary[word]]);
                -(expected_output * predicted_probability.ln() + (1.0 - expected_output) * (1.0 - predicted_probability).ln())
            })
            .sum::<f64>()
            / training.len() as f64
    };
    let before = prediction_loss(&embeddings);
    for epoch in 1..=100 {
        for (word, expected_output) in training {
            let word_index = vocabulary[word];
            let derivative_by_score = probability(embeddings[word_index]) - expected_output;
            // Обновляется только строка текущего слова. Все три числа — параметры модели.
            for coordinate_index in 0..3 {
                embeddings[word_index][coordinate_index] -= 0.2 * derivative_by_score * classification_weights[coordinate_index];
            }
            if epoch == 1 {
                println!(
                    "Первый проход, «{word}»: производная по оценке {derivative_by_score}, строка {word_index} → {:.3?}",
                    embeddings[word_index]
                );
            }
        }
        if matches!(epoch, 1 | 10 | 100) {
            println!(
                "Проход {epoch}: средняя потеря {:.6}, P(животное | кот) = {:.4}",
                prediction_loss(&embeddings),
                probability(embeddings[vocabulary["кот"]])
            );
        }
    }
    let after = prediction_loss(&embeddings);
    assert_eq!(embeddings[vocabulary["кот"]], embeddings[vocabulary["пёс"]]);
    println!("Нулевой старт и одинаковая цель дали одинаковые векторы животных. Различать виды животных эта задача не требует.");
    assert!(after < before);
    println!("Ошибка задачи {before:.6} → {after:.6}; словарь={vocabulary:?}");
    for (word, expected_output) in training {
        let word_index = vocabulary[word];
        let predicted_probability = probability(embeddings[word_index]);
        assert_eq!(predicted_probability >= 0.5, expected_output == 1.0);
        println!(
            "{word}: номер строки={word_index}, вектор={:.4?}, вероятность животного={predicted_probability:.4}",
            embeddings[word_index]
        );
    }
    let word_indices: Vec<_> = "кот неизвестно кот"
        .split_whitespace()
        .map(|word| *vocabulary.get(word).unwrap_or(&0))
        .collect();
    assert_eq!(word_indices[0], word_indices[2]);
    assert_eq!(word_indices[1], 0);
    assert_eq!(embeddings[0], [0.0; 3]);
    println!("Новые слова: word_indices={word_indices:?}; неизвестное слово использует неизменённую строку 0");
    // Совпадение ответов на трёх обучающих словах не доказывает качество на новых словах.
}

// Чему учит этот урок:
// Различаем номер слова и обучаемый вектор, обновляем выбранную строку по ошибке задачи.
// Проверяем повторное использование идентификатора и отдельную строку неизвестных слов.
// Значение координат определяется учебной задачей; неизвестные слова автоматически не обучаются.
