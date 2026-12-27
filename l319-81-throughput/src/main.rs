//! Скорость сервера под нагрузкой
fn main() {
    let responses = [(0, 2000, 4), (0, 2000, 6)];
    let start = responses.iter().map(|row| row.0).min().unwrap();
    let end = responses.iter().map(|row| row.1).max().unwrap();
    let tokens = responses.iter().map(|row| row.2).sum::<u32>();
    let throughput = 1000. * f64::from(tokens) / f64::from(end - start);
    println!("{tokens} выходных токенов за {} мс → {throughput} токенов/с", end - start);
    assert_eq!(throughput, 5.);
}
