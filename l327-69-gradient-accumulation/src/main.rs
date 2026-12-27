//! Накопление по микробатчам
fn main() {
    let batches: &[&[f64]] = &[&[2.], &[4., 6., 8.]];
    let mut sum = 0.;
    let mut count = 0;
    for batch in batches {
        sum += batch.iter().sum::<f64>();
        count += batch.len();
        println!("Накоплено {sum} по {count} целям");
    }
    let gradient = sum / count as f64;
    println!("Градиент {gradient}, вес {}", 1. - 0.1 * gradient);
    assert_eq!(gradient, 5.);
}
