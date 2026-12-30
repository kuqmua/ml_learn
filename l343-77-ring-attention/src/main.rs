//! Внимание по кольцу устройств
fn main() {
    let keys = [0., 3_f64.ln()];
    let values = [2., 6.];
    for (node, query) in [1., -1.].into_iter().enumerate() {
        let mut maximum = f64::NEG_INFINITY;
        let mut sum = 0.;
        let mut numerator = 0.;
        for round in 0..keys.len() {
            let owner = (node + round) % keys.len();
            let attention_score = keys[owner] * query;
            let next = maximum.max(attention_score);
            let correction = (maximum - next).exp();
            let weight = (attention_score - next).exp();
            sum = sum * correction + weight;
            numerator = numerator * correction + weight * values[owner];
            maximum = next;
            println!("Узел {node}, запрос {query}, блок {owner}, максимум {maximum:.3}, числитель {numerator:.3}, сумма {sum:.3}");
        }
        let output = numerator / sum;
        let ratio = 3_f64.powf(query);
        let reference = (values[0] + ratio * values[1]) / (1. + ratio);
        println!("Выход {output:.3}, обычное внимание {reference:.3}, среднее локальных ответов 4");
        assert!((output - reference).abs() < 1e-12);
    }
}
