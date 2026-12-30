// Урок 076. Умножать исходную вероятность класса на вероятности наблюдаемых слов внутри этого класса.
// Получаем оценку для сравнения классов при допущении условной независимости слов, ещё без
// нормализации по классам.

use lesson_float_comparison::check_f64_eq_1e_minus_12;

fn main() {
    let initial_class_probabilities = [0.5, 0.5];
    let word1_probabilities_by_class = [0.6, 0.2];
    let word2_probabilities_by_class = [0.4, 0.2];
    // Для каждого класса учитываем оба слова из сообщения.
    let joint_probabilities: [f64; 2] = std::array::from_fn(|class_index| {
        let words_probability = word1_probabilities_by_class[class_index] * word2_probabilities_by_class[class_index];
        initial_class_probabilities[class_index] * words_probability
    });
    let total_probability = joint_probabilities.iter().sum::<f64>();
    let class_probabilities_given_words = joint_probabilities.map(|joint_probability| joint_probability / total_probability);
    println!(
        "До слов: {initial_class_probabilities:?}; вероятности класса и обоих слов: {joint_probabilities:?}; после нормализации: {class_probabilities_given_words:?}"
    );
    assert!(check_f64_eq_1e_minus_12(class_probabilities_given_words[0], 6.0 / 7.0));
    assert!(class_probabilities_given_words[0] > initial_class_probabilities[0]);
    assert!(check_f64_eq_1e_minus_12(class_probabilities_given_words.iter().sum::<f64>(), 1.0));
    println!("Произведение предполагает независимость слов при известном классе.");
}

// Чему учит этот урок:
// Учимся умножать исходную вероятность класса на вероятности наблюдаемых слов внутри этого класса.
// Получаем оценку для сравнения классов при допущении условной независимости слов, ещё без
// нормализации по классам.
