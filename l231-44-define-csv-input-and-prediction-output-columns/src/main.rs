// Урок 231. Проверять схему входного CSV и формировать выходной CSV с собственным заголовком.
// Проверяем, что каждая входная строка получила соответствующий числовой прогноз.

// Учебный формат: один столбец, одно число в строке, без кавычек.
fn predict_csv(input: &str) -> Result<String, String> {
    let mut lines = input.lines();
    if lines.next() != Some("feature") {
        return Err("строка 1: ожидается заголовок feature".into());
    }
    let mut output = String::from("prediction\n");
    for (index, line) in lines.enumerate() {
        let line_number = index + 2;
        let Some(feature) = line.parse::<f64>().ok().filter(|value| value.is_finite()) else {
            return Err(format!("строка {line_number}: требуется одно конечное число"));
        };
        let prediction = 2.0 * feature + 1.0;
        if !prediction.is_finite() {
            return Err(format!("строка {line_number}: переполнение при прогнозе"));
        }
        output.push_str(&format!("{prediction}\n"));
    }
    Ok(output)
}

fn main() {
    for (input, expected) in [
        ("feature\n1\n2\n", "prediction\n3\n5\n"),
        ("feature\n", "prediction\n"),
        ("feature\n0\n", "prediction\n1\n"),
    ] {
        let output = predict_csv(input).unwrap();
        println!("Вход:\n{input}Выход:\n{output}");
        assert_eq!(output, expected);
    }
    for input in ["id\n1\n", "feature\n\n", "feature\n1e308\n"] {
        println!("Вход {input:?}: {}", predict_csv(input).unwrap_err());
    }
}

// Чему учит этот урок:
// Учимся проверять схему входного CSV и формировать выходной CSV с собственным заголовком.
// Проверяем, что каждая входная строка получила соответствующий числовой прогноз.
