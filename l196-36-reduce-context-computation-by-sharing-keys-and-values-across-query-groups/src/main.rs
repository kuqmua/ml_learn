// Урок 36.3. Общее представление контекста: использование одних ключей и значений для нескольких групп запросов.
// Зачем здесь эта тема: Для многих голов Q хранение отдельных K и V дорого.
// Почему код устроен так: Несколько голов запросов используют общие группы K/V; сравниваем число
//   векторов и выход.
// Представь: Четыре головы Q могут обращаться к меньшему числу общих наборов K/V, экономя хранение.
// Несколько Q-голов совместно используют меньшее число K/V-голов.

use l186_35_calc_softmax_probability_weights_by_exponentiating_shifted_scores_then_dividing_by_sum::calc_softmax_probability_weights_by_exponentiating_shifted_scores_then_dividing_by_sum;

fn main() {
    let queries: [[f64; 2]; 4] = [[1.0, 0.0], [0.0, 1.0], [1.0, 1.0], [-1.0, 1.0]];
    let keys: [[[f64; 2]; 2]; 2] = [[[1.0, 0.0], [0.0, 1.0]], [[0.0, 1.0], [1.0, 0.0]]];
    let values: [[[f64; 2]; 2]; 2] = [[[1.0, 0.0], [0.0, 1.0]], [[0.2, 0.8], [0.8, 0.2]]];
    let heads_per_group = queries.len() / keys.len();
    assert_eq!(queries.len() % keys.len(), 0);
    let scale = (keys[0][0].len() as f64).sqrt();
    for (head, query) in queries.iter().enumerate() {
        let group = head / heads_per_group;
        let scores = keys[group].map(|key| (query[0] * key[0] + query[1] * key[1]) / scale);
        let weights = calc_softmax_probability_weights_by_exponentiating_shifted_scores_then_dividing_by_sum(&scores);
        let context: [f64; 2] = std::array::from_fn(|coordinate| weights[0] * values[group][0][coordinate] + weights[1] * values[group][1][coordinate]);
        println!("Голова {head}, группа K/V {group}, веса {weights:.4?}, контекст {context:.4?}");
        // У третьего запроса обе оценки равны, значит получаем среднее двух V.
        if head == 2 {
            assert_eq!(context, [0.5, 0.5]);
        }
        if head == 0 {
            assert!((context[0] - 0.6697615493266569).abs() < 1e-12);
        }
    }

    // В примере K и V имеют одинаковые размеры. Считаем оба массива.
    let numbers_per_group = 2 * keys[0].len() * keys[0][0].len();
    let separate = queries.len() * numbers_per_group;
    let shared = keys.len() * numbers_per_group;
    println!("Чисел в кэше K/V для тех же двух позиций при MHA {separate}, при GQA {shared}");
    assert_eq!(separate, 2 * shared);
}
