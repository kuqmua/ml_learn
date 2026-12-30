//! Примеры в контексте
fn main() {
    let lookup = |examples: &[(&str, char)]| examples.iter().find(|row| row.0 == "синий").map_or('?', |row| row.1);
    let context = [("красный", 'R'), ("синий", 'B')];
    let outputs = [lookup(&[]), lookup(&context), lookup(&[])];
    println!("Без примеров, с ними, после удаления {outputs:?}");
    assert_eq!(outputs, ['?', 'B', '?']);
    let mut conflicting = [("синий", 'B'), ("синий", 'С')];
    for expected in ['B', 'С'] {
        let answer = lookup(&conflicting);
        println!("Примеры {conflicting:?} → {answer}: берём первое совпадение.");
        assert_eq!(answer, expected);
        conflicting.reverse();
    }
}
