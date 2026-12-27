// Урок 068. Проверяем порядок оценок модели без выбора одного порога.
// Сравниваем каждую оценку примера с правильным ответом «да» с каждой оценкой примера «нет».
// Если оценка для «да» выше, добавляем 1; если они равны — 0.5; иначе — 0.
// Делим сумму на число пар. Значение 1 означает верный порядок всех пар, 0 — обратный.
// Значение 0.5 означает отсутствие преимущества в таком попарном сравнении.

fn main() {
    let cases: [(&str, &[f64], &[f64], f64); 4] = [
        ("идеальный порядок", &[0.9, 0.7], &[0.6, 0.2], 1.0),
        ("обратный порядок", &[0.1, 0.2], &[0.8, 0.9], 0.0),
        ("одинаковые оценки", &[0.5, 0.5], &[0.5, 0.5], 0.5),
        ("смешанный порядок", &[0.8, 0.2], &[0.6, 0.4], 0.5),
    ];
    for (description, positive_scores, negative_scores, expected) in cases {
        assert!(!positive_scores.is_empty() && !negative_scores.is_empty(), "для ROC-AUC нужны оба класса");
        let mut ordered_pairs: f64 = 0.0;
        for &positive_score in positive_scores {
            for &negative_score in negative_scores {
                ordered_pairs += if positive_score > negative_score {
                    1.0
                } else if positive_score == negative_score {
                    0.5
                } else {
                    0.0
                };
            }
        }
        let pair_count: f64 = (positive_scores.len() * negative_scores.len()) as f64;
        let roc_auc: f64 = ordered_pairs / pair_count;
        assert_eq!(roc_auc, expected);

        println!("{description} — ROC AUC = {roc_auc}");
    }
}

// Чему учит этот урок:
// Учимся оценивать порядок прогнозов сравнением каждой положительной оценки с каждой
// отрицательной.
// Так получаем ROC-AUC без выбора одного порога; одинаковые оценки дают половину балла.
