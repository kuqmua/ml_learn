//! Примеры в контексте
fn main() {
    let lookup = |examples: &[(&str, char)]| examples.iter().find(|row| row.0 == "синий").map_or('?', |row| row.1);
    let context = [("красный", 'R'), ("синий", 'B')];
    let outputs = [lookup(&[]), lookup(&context), lookup(&[])];
    println!("Без примеров, с ними, после удаления {outputs:?}");
    assert_eq!(outputs, ['?', 'B', '?']);
}
