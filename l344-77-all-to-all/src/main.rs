//! Пересылка токенов экспертам
fn main() {
    let inputs = [2., 4.];
    let mut queues = [Vec::new(), Vec::new()];
    for (token, value) in inputs.into_iter().enumerate() {
        for expert in [0, 2] {
            queues[l318_77_expert_parallelism::owner(expert)].push((token, expert, value));
        }
    }
    println!("Очереди {queues:?}");
    // На втором устройстве результаты приходят в обратном порядке.
    // Для сборки важен исходный номер токена, а не место в очереди.
    queues[1].reverse();
    let mut output = [0.; 2];
    for queue in queues {
        for (token, expert, input) in queue {
            let response = input * (expert + 1) as f64;
            println!("Эксперт {expert} → токен {token}, ответ {response}");
            output[token] += 0.5 * response;
        }
    }
    println!("Смесь {output:?}");
    assert_eq!(output, [4., 8.]);
}
