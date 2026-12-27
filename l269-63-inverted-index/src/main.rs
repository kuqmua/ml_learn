//! Документы уже упорядочены по ID. Каждое слово добавляет ID один раз.
use std::collections::{BTreeMap, BTreeSet};
fn intersect(left: &[usize], right: &[usize]) -> Vec<usize> {
    let mut matches = Vec::new();
    let (mut first, mut second) = (0, 0);
    while first < left.len() && second < right.len() {
        match left[first].cmp(&right[second]) {
            std::cmp::Ordering::Less => first += 1,
            std::cmp::Ordering::Greater => second += 1,
            std::cmp::Ordering::Equal => {
                matches.push(left[first]);
                first += 1;
                second += 1
            }
        }
    }
    matches
}
fn main() {
    let documents = ["кот кот", "кот спит", "пёс спит", "рыжий кот спит"];
    let mut index = BTreeMap::new();
    for (document_index, text) in documents.iter().enumerate() {
        for word in text.split_whitespace().collect::<BTreeSet<_>>() {
            index.entry(word).or_insert_with(Vec::new).push(document_index);
        }
    }
    println!("Словарь {index:?}");
    let matches = intersect(&index["кот"], &index["спит"]);
    for &document_index in &matches {
        println!("{document_index} → {}", documents[document_index]);
    }
    assert_eq!(matches, [1, 3]);
}
#[test]
fn no_overlap() {
    assert!(intersect(&[1, 3], &[0, 2]).is_empty());
}
