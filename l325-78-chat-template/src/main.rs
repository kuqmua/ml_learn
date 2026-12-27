//! Как роли становятся токенами
fn main() {
    let vocabulary = ["пусто", "начало", "пользователь", "конец", "ответ", "а", "б", "привет"];
    let message = "привет";
    let rendered = ["начало", "пользователь", message, "конец", "ответ"];
    let ids = rendered.map(|part| vocabulary.iter().position(|word| *word == part).unwrap());
    println!("Шаблон {rendered:?} → {ids:?}");
    assert_eq!(ids, [1, 2, 7, 3, 4]);
}
