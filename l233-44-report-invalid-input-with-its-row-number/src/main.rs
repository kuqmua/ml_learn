// Урок 233. Обрабатывать ошибки разбора, сохраняя номер и исходное содержимое строки.
// Показываем корректные числа и понятное сообщение о неверной строке вместо молчаливого пропуска.

fn main() {
    let input = "feature\n1.0\noops\n3.0\n";
    let mut rows = input.lines();
    assert_eq!(rows.next(), Some("feature"));
    let mut errors = Vec::new();
    for (rows_index, row) in rows.enumerate() {
        let line_number = rows_index + 2; // Заголовок занимает первую строку, индекс начинается с нуля.
        match row.parse::<f64>() {
            Ok(value) => println!("Строка {line_number}: число={value}"),
            Err(_) => {
                let message = format!("строка {line_number}: не число: {row}");
                eprintln!("{message}");
                errors.push(message);
            }
        }
    }
    assert_eq!(errors, vec!["строка 3: не число: oops"]);
}

// Чему учит этот урок:
// Учимся обрабатывать ошибки разбора, сохраняя номер и исходное содержимое строки.
// Показываем корректные числа и понятное сообщение о неверной строке вместо молчаливого пропуска.
