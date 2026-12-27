//! Ключ — пара (слово, документ). false означает метку удаления.
use std::collections::BTreeMap;
type Posting = (&'static str, usize);
type Run = BTreeMap<Posting, bool>;
fn lookup(runs: &[Run], key: Posting) -> bool {
    runs.iter().rev().find_map(|run| run.get(&key)).copied().unwrap_or(false)
}
fn main() {
    let key = ("кот", 1);
    let mut memory = Run::from([(key, true), (("кот", 3), true)]);
    let mut runs = vec![std::mem::take(&mut memory)];
    println!("Сброс на условный диск {:?}, виден {}", runs, lookup(&runs, key));
    memory.insert(key, false);
    runs.push(std::mem::take(&mut memory));
    println!("Два отсортированных файла {runs:?}, виден {}", lookup(&runs, key));
    assert!(!lookup(&runs, key));
    // Полное слияние от старых к новым. Снимков и более старых уровней нет.
    let mut merged = Run::new();
    for run in runs {
        merged.extend(run);
    }
    merged.retain(|_, present| *present);
    println!("После полного слияния {merged:?}");
    assert_eq!(merged, Run::from([(("кот", 3), true)]));
}
#[test]
fn insertion_after_delete() {
    let key = ("кот", 1);
    assert!(lookup(&[Run::from([(key, false)]), Run::from([(key, true)])], key));
}
