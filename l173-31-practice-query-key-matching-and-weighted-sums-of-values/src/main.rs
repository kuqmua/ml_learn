// Урок 31.7. Собираем причинное внимание. Для простоты проекции Q, K и V единичные.
use l173_31_practice_query_key_matching_and_weighted_sums_of_values::attention_for_prefix;
use lesson_float_comparison::check_f64_eq_1e_minus_10;

fn main() {
    let sequence = [[1., 0., 0.5], [0., 1., 0.5], [1., 1., 0.5]];
    for (position, query_vector) in sequence.iter().enumerate() {
        // Будущие позиции исключены до нормировки. Их веса на диаграмме равны нулю.
        let visible = &sequence[..=position];
        let (weights, context) = attention_for_prefix(query_vector, visible, visible);
        let mut row = vec![0.0; sequence.len()];
        row[..=position].copy_from_slice(&weights);
        println!("Позиция {position}, запрос {query_vector:?} → веса {row:.4?} → контекст {context:.4?}");
        assert!(check_f64_eq_1e_minus_10(weights.iter().sum(), 1.0));
        assert!(weights.iter().all(|attention_weight| *attention_weight >= 0.0));
        if position == 0 {
            assert_eq!(context, sequence[0]);
        }
    }

    // У каждого ключа две координаты, но передаёт он три числа.
    let query = [1., 0.];
    let keys = [[1., 0.], [1., 1.]];
    let values = [[2., 0., 4.], [0., 6., 4.]];
    let (equal_weights, average) = attention_for_prefix(&query, &keys, &values);
    println!("Одинаковые оценки разных ключей: {equal_weights:?} → {average:?}");
    assert_eq!(average, [1., 3., 4.]);
    let (weights, context) = attention_for_prefix(&query, &[[1., 0.], [2., 1.]], &values);
    println!("Изменили только второй ключ: {weights:.4?} → {context:.4?}");
    assert!(context[0] < average[0] && context[1] > average[1]);
    assert!(check_f64_eq_1e_minus_10(context[2], 4.0));
}
