//! Делим батч между репликами
fn main() {
    let gradients = [1., 3., 5., 7.];
    let local: Vec<_> = gradients.as_chunks::<2>().0.iter().map(|batch| batch.iter().sum::<f64>() / 2.).collect();
    let common = local.iter().sum::<f64>() / local.len() as f64;
    let replicas = [1.; 2].map(|weight| weight - 0.1 * common);
    println!("Средние {local:?}, синхронный градиент {common}, веса {replicas:?}");
    assert_eq!(common, gradients.iter().sum::<f64>() / 4.);
    assert_eq!(replicas[0], replicas[1]);
}
