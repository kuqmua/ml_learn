//! Как роли становятся токенами
fn main() {
    let vocabulary = ["пусто", "начало", "пользователь", "конец", "ответ", "а", "б", "привет", "да", "нет"];
    let message = "привет";
    let rendered = ["начало", "пользователь", message, "конец", "ответ"];
    let token_indices = rendered.map(|part| vocabulary.iter().position(|word| *word == part).unwrap());
    println!("Шаблон {rendered:?} → {token_indices:?}");
    assert_eq!(token_indices, [1, 2, 7, 3, 4]);
}
