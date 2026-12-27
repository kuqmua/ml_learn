//! Совпадения теста с обучением
fn main() {
    let normalize = |text: &str| text.to_lowercase().chars().filter(|letter| letter.is_alphanumeric()).collect::<String>();
    let training = normalize("кот спит");
    let test = [("Кот спит!", true), ("Пёс бежит", true), ("Снег идёт", false)];
    let mut clean = Vec::new();
    for (text, correct) in test {
        if normalize(text) != training {
            clean.push(correct);
        }
    }
    println!(
        "До {}/3, после {}/{}",
        test.iter().filter(|row| row.1).count(),
        clean.iter().filter(|&&ok| ok).count(),
        clean.len()
    );
    assert_eq!(clean, [true, false]);
}
