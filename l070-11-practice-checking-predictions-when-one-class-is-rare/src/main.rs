// Урок 11.10. Практика: оценка прогнозов, когда один класс встречается редко.
// Зачем здесь эта тема: Для несбалансированных классов accuracy, precision, recall и AUC отвечают
//   на разные вопросы.
// Почему код устроен так: Считаем их рядом на одних прогнозах, чтобы не выбирать метрику по
//   удобному числу.
// Представь: Модель «всегда отрицательно» может иметь высокую accuracy, но нулевой recall редкого
//   класса.
//
// Объединяем четыре исхода, precision, recall и F1 из уроков 11.1–11.4.
// При редком положительном классе высокая accuracy может скрывать бесполезную модель.

use l061_11_count_binary_classification_outcomes_from_targets_and_predictions::BinaryClassificationCounts;
use l062_11_count_binary_classification_outcomes_from_targets_and_scores_at_threshold::count_outcomes_at_threshold;
use l063_11_calc_prediction_accuracy_as_correct_predictions_divided_by_all_predictions::prediction_accuracy;
use l064_11_calc_pos_prediction_precision_as_true_poss_divided_by_pos_predictions::positive_prediction_precision;
use l065_11_calc_pos_detection_recall_as_true_poss_divided_by_actual_poss::positive_class_recall;
use l066_11_calc_f1_score_as_twice_precision_times_recall_divided_by_their_sum::f1_from_precision_and_recall;

fn main() {
    let targets: [bool; 10] = [false, false, false, false, false, false, false, false, false, true];
    let scores: [f64; 10] = [0.1, 0.2, 0.3, 0.1, 0.2, 0.4, 0.1, 0.3, 0.2, 0.8];
    let counts: BinaryClassificationCounts = count_outcomes_at_threshold(&targets, &scores, 0.5).unwrap();
    let precision: Option<f64> = positive_prediction_precision(counts);
    let recall: Option<f64> = positive_class_recall(counts);
    let f1_score: Option<f64> = f1_from_precision_and_recall(precision, recall);

    let all_negative_scores: [f64; 10] = [0.0; 10];
    let useless: BinaryClassificationCounts = count_outcomes_at_threshold(&targets, &all_negative_scores, 0.5).unwrap();

    assert!(prediction_accuracy(useless).unwrap() > 0.8);
    assert_eq!(positive_class_recall(useless), Some(0.0));

    println!("Precision {precision:?}, recall {recall:?}, F1 {f1_score:?}");
    println!("Если всегда отвечать «нет», accuracy = {:?}, recall = 0", prediction_accuracy(useless));
}

// Чему учит этот урок:
// Учимся оценивать классификацию редкого класса сразу несколькими показателями.
// Проверяем, что постоянный отрицательный ответ может иметь высокую общую точность и при этом
// пропускать все нужные объекты.
