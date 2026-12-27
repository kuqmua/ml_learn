//! Когда награда расходится с целью
fn main() {
    let answers = ["9", "19", "9 или 8"];
    let weak = answers.map(|answer| answer.contains('9'));
    let exact = answers.map(|answer| answer.trim().parse::<i32>() == Ok(9));
    println!("Содержит 9 {weak:?}, ровно число 9 {exact:?}");
    assert_eq!(weak, [true; 3]);
    assert_eq!(exact, [true, false, false]);
}
