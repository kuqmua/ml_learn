//! Когда награда расходится с целью
fn main() {
    let answers = ["9", "19", "9 или 8"];
    let contains_digit9 = answers.map(|answer| answer.contains('9'));
    let equals_number9 = answers.map(|answer| answer.trim().parse::<i32>() == Ok(9));
    println!("Содержит 9 {contains_digit9:?}, ровно число 9 {equals_number9:?}");
    assert_eq!(contains_digit9, [true; 3]);
    assert_eq!(equals_number9, [true, false, false]);
}
