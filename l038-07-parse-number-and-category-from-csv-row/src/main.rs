// Урок 038. Разделять строку CSV на числовое поле и текстовую категорию.
// Проверяем наличие разделителя и возможность преобразовать первое поле в число.

// Учебный формат: ровно два поля без кавычек и запятых внутри значений.
fn parse_row(row: &str) -> Result<(f64, &str), &'static str> {
    let (number, category) = row.split_once(',').ok_or("нет разделителя")?;
    if category.contains(',') {
        return Err("лишнее поле");
    }
    let category = category.trim();
    if category.is_empty() {
        return Err("нет категории");
    }
    let value = number.trim().parse::<f64>().map_err(|_| "не число")?;
    if !value.is_finite() {
        return Err("нужно конечное число");
    }
    Ok((value, category))
}

fn main() {
    for (row, expected) in [
        ("3.5,red", Ok((3.5, "red"))),
        (" 2 , blue ", Ok((2.0, "blue"))),
        ("oops,blue", Err("не число")),
        ("нет запятой", Err("нет разделителя")),
        ("3.5, ", Err("нет категории")),
        ("3.5,red,blue", Err("лишнее поле")),
        ("NaN,red", Err("нужно конечное число")),
    ] {
        let parsed = parse_row(row);
        println!("Строка {row:?}: {parsed:?}");
        assert_eq!(parsed, expected);
    }
}

// Чему учит этот урок:
// Учимся разделять строку CSV на числовое поле и текстовую категорию.
// Проверяем наличие разделителя и возможность преобразовать первое поле в число.
