// Урок 36.3. Общее представление контекста: использование одних ключей и значений для нескольких групп запросов.
// Зачем здесь эта тема: Для многих голов Q хранение отдельных K и V дорого.
// Почему код устроен так: Несколько голов запросов используют общие группы K/V; сравниваем число
//   векторов и выход.
// Представь: Четыре головы Q могут обращаться к меньшему числу общих наборов K/V, экономя хранение.
// Несколько Q-голов совместно используют меньшее число K/V-голов.

use l186_35_calc_softmax_probability_weights_by_exponentiating_shifted_scores_then_dividing_by_sum::softmax_probabilities;

fn main() {
    let queries = [[1., 0., 0.], [0., 1., 0.], [1., 1., 1.], [-1., 1., 0.]];
    let keys = [[[1., 0., 0.], [0., 1., 0.], [0., 0., 1.]], [[0., 1., 0.], [1., 0., 0.], [0., 0., 1.]]];
    let values = [keys[0], [[0.2, 0.8, 0.], [0.8, 0.2, 0.], [0., 0., 1.]]];
    let heads_per_group = queries.len() / keys.len();
    assert_eq!(queries.len() % keys.len(), 0);
    let attention_score_divisor = (keys[0][0].len() as f64).sqrt();
    for (head, query_vector) in queries.iter().enumerate() {
        let group = head / heads_per_group;
        let attention_scores =
            keys[group].map(|key_vector| query_vector.iter().zip(key_vector).map(|(query, key)| query * key).sum::<f64>() / attention_score_divisor);
        let weights = softmax_probabilities(&attention_scores);
        let context: [f64; 3] = std::array::from_fn(|coordinate| weights.iter().zip(values[group]).map(|(weight, value)| weight * value[coordinate]).sum());
        println!("Голова {head}, группа K/V {group}, веса {weights:.4?}, контекст {context:.4?}");
        // У третьего запроса три оценки равны, значит получаем среднее трёх V.
        if head == 2 {
            assert_eq!(context, [1. / 3.; 3]);
        }
        if head == 0 {
            assert!((context[0] - 1. / (1. + 2. * (-1. / attention_score_divisor).exp())).abs() < 1e-12);
        }
    }

    // В примере K и V имеют одинаковые размеры. Считаем оба массива.
    let numbers_per_group = 2 * keys[0].len() * keys[0][0].len();
    let separate = queries.len() * numbers_per_group;
    let shared = keys.len() * numbers_per_group;
    println!("Чисел в кэше K/V для тех же трёх позиций при MHA {separate}, при GQA {shared}");
    assert_eq!(separate, 2 * shared);
}
