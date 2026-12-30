//! Скорость сервера под нагрузкой
fn main() {
    // Время выдачи каждого токена относительно прихода его запроса, в мс.
    let first = [120_u32, 150, 200, 2000];
    let second = [300_u32, 600, 900, 1200, 1500, 2000];
    for delay in [0, 2000] {
        let responses = [(0, &first[..]), (delay, &second[..])];
        let start = responses.iter().map(|row| row.0).min().unwrap();
        let end = responses.iter().map(|(arrival, times)| arrival + times.last().unwrap()).max().unwrap();
        let tokens = responses.iter().map(|row| row.1.len()).sum::<usize>();
        let throughput = 1000. * tokens as f64 / f64::from(end - start);
        println!(
            "Приход второго запроса {delay} мс: {tokens} выходных токенов за {} мс → {throughput} токенов/с",
            end - start
        );
        assert_eq!(throughput, if delay == 0 { 5. } else { 2.5 });
    }
}
