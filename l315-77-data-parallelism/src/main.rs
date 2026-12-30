//! Делим батч между репликами
fn main() {
    let gradients = [1., 3., 5., 7.];
    let (batches, remainder) = gradients.as_chunks::<2>();
    // Убедимся, что ни один пример не остался за пределами полных пар.
    assert!(remainder.is_empty());
    let local: Vec<_> = batches.iter().map(|batch| batch.iter().sum::<f64>() / batch.len() as f64).collect();
    let common = local.iter().sum::<f64>() / local.len() as f64;
    let replicas = [1.; 2].map(|weight| weight - 0.1 * common);
    println!("Средние {local:?}, синхронный градиент {common}, веса {replicas:?}");
    assert_eq!(common, gradients.iter().sum::<f64>() / 4.);
    assert_eq!(replicas[0], replicas[1]);
    // Те же примеры, но одной реплике достался один объект, а другой три.
    let (first, second) = gradients.split_at(1);
    let first_mean = first.iter().sum::<f64>() / first.len() as f64;
    let second_mean = second.iter().sum::<f64>() / second.len() as f64;
    let naive = (first_mean + second_mean) / 2.0;
    let weighted = (first_mean * first.len() as f64 + second_mean * second.len() as f64) / gradients.len() as f64;
    println!("Группы {first:?} и {second:?}: средние {first_mean} и {second_mean}");
    println!("Поровну между репликами: градиент {naive}, вес {}", 1.0 - 0.1 * naive);
    println!("Поровну между примерами: градиент {weighted}, вес {}", 1.0 - 0.1 * weighted);
    assert_eq!(weighted, common);
    assert_ne!(naive, common);
}
