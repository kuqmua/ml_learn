// Урок 226. Преобразовывать параметры модели в текст и читать их обратно в заданном порядке.
// В этом примере формат хранится в строке; запись на диск появится в следующей практике.

fn main() {
    let (weight, bias) = (2.0_f64, 1.0_f64);
    let saved = format!("{weight}\n{bias}\n");
    let values: Vec<f64> = saved.lines().map(|line| line.parse().unwrap()).collect();
    println!("Сохранённый текст={saved:?}");
    for input in [1.0, 0.0, 3.0] {
        let before = weight * input + bias;
        let after = values[0] * input + values[1];
        let swapped = values[1] * input + values[0];
        println!("Вход {input}: до записи {before}, после чтения {after}, при перестановке полей {swapped}");
        assert_eq!(before, after);
        assert_eq!(after == swapped, input == 1.0);
    }
    println!("При входе 1 проверили только сумму полей. Вход 0 отдельно проверяет смещение.");
}

// Чему учит этот урок:
// Учимся преобразовывать параметры модели в текст и читать их обратно в заданном порядке.
// В этом примере формат хранится в строке; запись на диск появится в следующей практике.
