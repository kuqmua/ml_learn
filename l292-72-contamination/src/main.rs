//! Совпадения теста с обучением
fn main() {
    // Убираем пунктуацию, но сохраняем границы слов: «а б» и «аб» различны.
    let normalize = |text: &str| {
        text.to_lowercase()
            .split(|letter: char| !letter.is_alphanumeric())
            .filter(|word| !word.is_empty())
            .collect::<Vec<_>>()
            .join(" ")
    };
    assert_ne!(normalize("а б"), normalize("аб"));
    let training = normalize("кот спит");
    let test = [("Кот спит!", true), ("Пёс бежит", true), ("Снег идёт", false)];
    let mut clean = Vec::new();
    for (text, correct) in test {
        let normalized = normalize(text);
        println!("{text:?} → {normalized:?}, есть в обучении: {}", normalized == training);
        if normalized != training {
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
