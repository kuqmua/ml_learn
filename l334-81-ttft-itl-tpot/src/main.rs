//! Измеряем ожидание ответа
fn main() {
    let received = [120_u32, 150, 200];
    for tokens in [&received[..1], &received[..]] {
        let intervals: Vec<_> = tokens.windows(2).map(|pair| pair[1] - pair[0]).collect();
        let average = (!intervals.is_empty()).then(|| f64::from(intervals.iter().sum::<u32>()) / intervals.len() as f64);
        println!("TTFT {}, ITL {intervals:?}, TPOT {average:?}", tokens[0]);
        assert_eq!(average, if tokens.len() == 1 { None } else { Some(40.) });
    }
}
