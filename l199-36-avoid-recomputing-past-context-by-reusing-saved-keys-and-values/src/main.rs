// Урок 36.6. KV-cache одной головы причинного внимания.
// Каждый шаг добавляет одну пару K/V. Все предыдущие ключи по-прежнему
// участвуют в сравнении с новым запросом. Старые запросы больше не нужны.
use lesson_float_comparison::check_f64_eq_1e_minus_12;

use l173_31_practice_query_key_matching_and_weighted_sums_of_values::attention_for_prefix;
use l187_35_calc_past_context_by_summing_current_and_past_values_weighted_by_query_key_matches::calc_past_context_by_summing_current_and_past_values_weighted_by_query_key_matches;

fn main() {
    // Здесь Q, K и V уже вычислены. Строка соответствует одной позиции.
    let queries = [[1.0, 0.0], [0.0, 1.0], [1.0, 1.0]];
    let keys = [[1.0, 0.0], [0.0, 1.0], [0.0, 0.0]];
    let values = [[2.0, 0.0], [0.0, 4.0], [1.0, 2.0]];
    check_cached_attention(&queries, &keys, &values);
}

#[derive(Default)]
struct AttentionCache<const DIMENSION: usize> {
    keys: Vec<[f64; DIMENSION]>,
    values: Vec<[f64; DIMENSION]>,
}

impl<const DIMENSION: usize> AttentionCache<DIMENSION> {
    fn step(&mut self, query: [f64; DIMENSION], key: [f64; DIMENSION], value: [f64; DIMENSION]) -> [f64; DIMENSION] {
        assert!(DIMENSION > 0);
        // Позиция видит и саму себя, поэтому добавляем пару до softmax.
        self.keys.push(key);
        self.values.push(value);
        // Урок 173 вычисляет ровно одну строку внимания. Историю Q хранить не нужно.
        let (_, context) = attention_for_prefix(&query, &self.keys, &self.values);
        context
    }
}

fn check_cached_attention<const DIMENSION: usize>(queries: &[[f64; DIMENSION]], keys: &[[f64; DIMENSION]], values: &[[f64; DIMENSION]]) {
    let mut cache = AttentionCache::default();
    for position in 0..queries.len() {
        let context = cache.step(queries[position], keys[position], values[position]);
        // Эталон из урока 187 нужен только для проверки. Пересчитываем весь доступный префикс.
        let reference =
            calc_past_context_by_summing_current_and_past_values_weighted_by_query_key_matches(&queries[..=position], &keys[..=position], &values[..=position])
                .unwrap();
        assert_eq!(cache.keys.len(), position + 1);
        assert_eq!(cache.values.len(), position + 1);
        for (actual, expected) in context.iter().zip(reference[position]) {
            assert!(check_f64_eq_1e_minus_12(*actual, expected));
        }
        println!(
            "Позиция {position}, пар K/V в кэше {}, контекст {context:.4?}, полный пересчёт {:.4?}",
            cache.keys.len(),
            reference[position]
        );
    }
}

#[test]
fn three_coordinates_and_two_positions() {
    let states = [[1.0, 0.0, 2.0], [0.0, 1.0, -1.0]];
    check_cached_attention(&states, &states, &states);
}

#[test]
fn equal_scores_average_values_including_current_position() {
    let mut cache = AttentionCache::default();
    assert_eq!(cache.step([0.0], [1.0], [2.0]), [2.0]);
    assert_eq!(cache.step([0.0], [9.0], [6.0]), [4.0]);
}
