//! Что означает сильная активация
fn main() {
    let labels = ["город", "город", "код", "код"];
    for (scores, expected) in [([9, 8, 1, 0], 1), ([9, 1, 8, 0], 2)] {
        for threshold in [8, 9] {
            let groups: std::collections::BTreeSet<_> = labels
                .iter()
                .zip(scores)
                .filter_map(|(label, score)| (score >= threshold).then_some(label))
                .collect();
            println!("Активации {scores:?}, порог {threshold}, группы {groups:?}");
            assert_eq!(groups.len(), if threshold == 8 { expected } else { 1 });
        }
    }
}
