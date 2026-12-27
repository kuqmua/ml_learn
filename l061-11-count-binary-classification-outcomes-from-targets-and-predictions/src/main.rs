// Урок 11.1. Подсчёт верных и ошибочных положительных и отрицательных прогнозов.
// Зачем здесь эта тема: Одного accuracy мало: нужно различать четыре исхода бинарного прогноза.
// Почему код устроен так: Считаем TP, FP, TN и FN по парам меток, прежде чем выводить следующие
//   метрики.
// Представь: Из 100 верных ответов можно не заметить, что модель пропускает почти все редкие
//   положительные случаи.
//
// Каждая пара «истина, прогноз» попадает ровно в одну из четырёх ячеек.
// Эти счётчики затем повторно используются в precision, recall, F1 и сводной практике.

use l061_11_count_binary_classification_outcomes_from_targets_and_predictions::{BinaryClassificationCounts, count_classification_outcomes};

fn main() {
    let truth: [bool; 4] = [true, false, true, false];
    let predicted: [bool; 4] = [true, true, false, false];
    let counts: BinaryClassificationCounts = count_classification_outcomes(&truth, &predicted).expect("число ответов и прогнозов должно совпадать");
    for truth_index in 0..truth.len() {
        let outcome: &str = match (truth[truth_index], predicted[truth_index]) {
            (true, true) => "TP: верно найден положительный класс",

            (false, true) => "FP: ложная тревога",

            (true, false) => "FN: положительный класс пропущен",

            (false, false) => "TN: верно найден отрицательный класс",
        };
        println!("Метка {}, прогноз {} → {outcome}", truth[truth_index], predicted[truth_index]);
    }
    assert_eq!(
        (counts.true_positives, counts.false_positives, counts.false_negatives, counts.true_negatives),
        (1, 1, 1, 1)
    );
}

// Чему учит этот урок:
// Учимся разделять результаты классификации на верные находки, ложные тревоги, пропуски и верные
// отказы.
// Эти четыре счётчика позволяют понять характер ошибок и затем вычислять показатели качества.
