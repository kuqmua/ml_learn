//! Накопление по микробатчам
fn main() {
    // Все четыре производные измерены при одном весе. Меняется только граница пакетов.
    let gradients = [2.0, 4.0, 6.0, 8.0];
    for boundary in 1..gradients.len() {
        let (first, second) = gradients.split_at(boundary);
        println!("Микропакеты {first:?} и {second:?}");
        let mut sum = 0.0;
        let mut count = 0;
        let mut local_means = Vec::new();
        for batch in [first, second] {
            let batch_sum = batch.iter().sum::<f64>();
            sum += batch_sum;
            count += batch.len();
            local_means.push(batch_sum / batch.len() as f64);
            println!("  Накопленная сумма: {sum}, число целей: {count}");
        }

        // Только теперь делим на число целей и делаем один шаг.
        let gradient = sum / count as f64;
        let unweighted = local_means.iter().sum::<f64>() / local_means.len() as f64;
        let updated_weight = 1.0 - 0.1 * gradient;
        println!("Среднее по целям: {gradient}, среднее по пакетам: {unweighted}, новый вес: {updated_weight}");
        assert_eq!(unweighted, [4.0, 5.0, 6.0][boundary - 1]);
        assert_eq!(gradient, 5.0);
        assert_eq!(updated_weight, 0.5);
    }
    println!("Граница меняет вес отдельного примера только при усреднении по пакетам.");
}
