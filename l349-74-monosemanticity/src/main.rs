//! Что означает сильная активация
fn main() {
    let labels = ["город", "город", "код", "код"];
    for (scores, expected) in [([9, 8, 1, 0], 1), ([9, 1, 8, 0], 2)] {
        let groups: std::collections::BTreeSet<_> = labels.iter().zip(scores).filter_map(|(label, score)| (score >= 8).then_some(label)).collect();
        println!("Активации {scores:?}, группы {groups:?}");
        assert_eq!(groups.len(), expected);
    }
}
