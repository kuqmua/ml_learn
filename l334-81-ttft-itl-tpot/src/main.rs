//! Измеряем ожидание ответа
fn main() {
    let received = [120_u32, 150, 200];
    for (arrival, tokens) in [(0, &received[..1]), (0, &received[..]), (50, &received[..])] {
        let ttft = tokens[0] - arrival;
        let intervals: Vec<_> = tokens.windows(2).map(|pair| pair[1] - pair[0]).collect();
        let average = (!intervals.is_empty()).then(|| f64::from(intervals.iter().sum::<u32>()) / intervals.len() as f64);
        println!("Приход {arrival}, выдача {tokens:?} мс → TTFT {ttft}, ITL {intervals:?}, TPOT {average:?}");
        assert_eq!(ttft, if arrival == 0 { 120 } else { 70 });
        assert_eq!(average, if tokens.len() == 1 { None } else { Some(40.) });
    }
}
