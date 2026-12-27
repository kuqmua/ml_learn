// Урок 063. Считаем долю правильных ответов среди всех прогнозов.
// Если из 10 прогнозов верны 8, получаем 8/10 = 0.8, то есть 80%.
// Значение 1 означает, что верно всё; 0 — что всё неверно.
// Если прогнозов нет, долю посчитать нельзя: функция возвращает None.

use l061_11_count_binary_classification_outcomes_from_targets_and_predictions::BinaryClassificationCounts;
use l063_11_calc_prediction_accuracy_as_correct_predictions_divided_by_all_predictions::prediction_accuracy;

fn main() {
    let counts = BinaryClassificationCounts {
        true_positives: 0,
        false_positives: 0,
        true_negatives: 9,
        false_negatives: 1,
    };

    let accuracy = prediction_accuracy(counts);
    assert_eq!(accuracy, Some(0.9));

    let empty = BinaryClassificationCounts {
        true_positives: 0,
        false_positives: 0,
        true_negatives: 0,
        false_negatives: 0,
    };
    assert_eq!(prediction_accuracy(empty), None);
    println!("Доля верных ответов = {accuracy:?}");
}

// Чему учит этот урок:
// Учимся считать долю всех верных прогнозов и учитывать пустой набор.
// Пример с девятью верными отказами и одним пропуском показывает: высокая доля верных ответов
// может скрывать ненайденный класс.
