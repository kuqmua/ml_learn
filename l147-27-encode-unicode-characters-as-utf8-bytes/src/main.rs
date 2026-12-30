// Урок 27.1. Представление символов текста байтами UTF-8.
// Зачем здесь эта тема: Токенизатор сначала должен получить однозначное представление любого
//   символа.
// Почему код устроен так: Показываем UTF-8 байты, включая символы вне ASCII, чтобы дальнейшие
//   слияния имели полное покрытие.
// Представь: Буква «я» представляется несколькими байтами UTF-8, а не одним ASCII-байтом.
// UTF-8 кодирует символы несколькими байтами; байт не обязан быть целым символом.

fn main() {
    let text: &str = "кот 🐈";
    let bytes: &[u8] = text.as_bytes();
    assert_eq!(String::from_utf8(bytes.to_vec()).unwrap(), text);
    let characters: Vec<char> = text.chars().collect();
    assert!(bytes.len() > characters.len());
    println!("Текст {text:?}, значений char: {}, байтов UTF-8: {}", characters.len(), bytes.len());
    for (start, character) in text.char_indices() {
        let end = start + character.len_utf8();
        println!("{character:?}: байты [{start}..{end}] = {:?}", &bytes[start..end]);
    }
    assert!(text.get(..1).is_none());
    assert_eq!(text.get(..2), Some("к"));

    // У одинаково выглядящих букв может быть разная последовательность кодовых точек.
    let composed = "ё";
    let decomposed = "е\u{308}";
    for spelling in [composed, decomposed] {
        println!("{spelling}: значений char: {}, байты: {:?}", spelling.chars().count(), spelling.as_bytes());
    }
    assert_ne!(composed, decomposed);
    println!("Во второй записи над буквой е стоит отдельный знак из двух точек. Rust сравнивает строки без нормализации.");
}

// Чему учит этот урок:
// Учимся различать символы Unicode и байты UTF-8.
// Проверяем восстановление текста из байтов и видим, почему число байтов может быть больше числа
// символов.
