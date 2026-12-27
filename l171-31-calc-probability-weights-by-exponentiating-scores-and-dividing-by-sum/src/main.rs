// Урок 31.5. Веса вероятностей (softmax): вычисление экспонент оценок и деление каждой на их сумму.
// Зачем здесь эта тема: Сырые оценки внимания могут быть отрицательными и не суммируются в единицу.
// Почему код устроен так: Применяем softmax, чтобы получить неотрицательные веса с суммой один.
// Представь: Для оценок [2, 1] softmax даёт два положительных веса, которые вместе составляют 1.
//
// Большая оценка получает больший вес. Равные оценки дают равные веса.
// Прибавление одной константы к обеим оценкам не меняет веса, а сумма весов равна 1.

use lesson_float_comparison::check_f64_eq_1e_minus_10;

fn main() {
    let cases: [(&str, [f64; 2]); 4] = [
        ("равные оценки", [0.0, 0.0]),
        ("вторая оценка выше", [0.0, 1.0]),
        ("первая оценка выше", [1.0, 0.0]),
        ("к обеим прибавили 1", [1.0, 2.0]),
    ];
    let mut reference_weights: [f64; 2] = [0.0; 2];
    for (description, raw_model_scores) in cases {
        // Общий сдвиг сокращается при делении. Все показатели теперь ≤ 0.
        let maximum = raw_model_scores[0].max(raw_model_scores[1]);
        let exponentials = raw_model_scores.map(|attention_score| (attention_score - maximum).exp());
        let sum_of_exponentials: f64 = exponentials[0] + exponentials[1];
        assert!(sum_of_exponentials > 0.0, "сумма экспонент должна быть положительной");
        let attention_shares_summing_to_1: [f64; 2] = [exponentials[0] / sum_of_exponentials, exponentials[1] / sum_of_exponentials];
        assert!(check_f64_eq_1e_minus_10(
            attention_shares_summing_to_1[0] + attention_shares_summing_to_1[1],
            1.0
        ));
        assert!(attention_shares_summing_to_1.iter().all(|&weight| (0.0..=1.0).contains(&weight)));
        match description {
            "равные оценки" => assert!(check_f64_eq_1e_minus_10(attention_shares_summing_to_1[0], attention_shares_summing_to_1[1])),

            "вторая оценка выше" => {
                assert!(attention_shares_summing_to_1[1] > attention_shares_summing_to_1[0]);
                reference_weights = attention_shares_summing_to_1;
            }

            "первая оценка выше" => {
                assert!(attention_shares_summing_to_1[0] > attention_shares_summing_to_1[1])
            }

            "к обеим прибавили 1" => {
                assert!(check_f64_eq_1e_minus_10(attention_shares_summing_to_1[0], reference_weights[0]));
                assert!(check_f64_eq_1e_minus_10(attention_shares_summing_to_1[1], reference_weights[1]));
            }

            _ => unreachable!(),
        }
        println!("оценки {raw_model_scores:?} → веса внимания {attention_shares_summing_to_1:.4?}");
    }
}

// Чему учит этот урок:
// Учимся превращать оценки в положительные доли с суммой 1 через экспоненты и деление на их сумму.
// Проверяем равные оценки, преимущество большей оценки и неизменность долей при общей прибавке.
