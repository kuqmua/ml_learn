// Урок 25.3. Память и выход ячейки LSTM: сохранение старой информации, добавление новой и управление выходом.
// Зачем здесь эта тема: Обычная RNN может быстро терять раннюю информацию; LSTM разделяет память и
//   управляющие ворота.
// Почему код устроен так: Считаем забывание, запись и чтение отдельно для одного шага и малого
//   состояния.
// Представь: LSTM может оставить старую память через ворота забывания и добавить новую через ворота
//   записи.
// Forget/input/output gates отдельно управляют памятью и наблюдаемым состоянием.

/// Сигмоида: 1 / (1 + e^(−score)); число от 0 до 1 — вероятность класса или доля пропускаемого сигнала.

fn sigmoid(input_value: f64) -> f64 {
    1.0 / (1.0 + (-input_value).exp())
}
/// Учебная ячейка LSTM: сохраняем долю старой памяти, добавляем долю кандидата и ограничиваем выход отдельным множителем.
fn lstm_step(input: f64, previous_cell: f64, forget_score: f64, write_score: f64, read_score: f64) -> (f64, f64) {
    let retained = sigmoid(forget_score) * previous_cell;
    let written = sigmoid(write_score) * calculate_tanh(input);
    let cell = retained + written;
    let output = sigmoid(read_score) * calculate_tanh(cell);
    (cell, output)
}
fn main() {
    let remembered = lstm_step(0.0, 1.0, 5.0, 0.0, 0.0).0;
    let forgotten = lstm_step(0.0, 1.0, -5.0, 0.0, 0.0).0;
    assert!(remembered > forgotten);
    println!("Сохранение памяти {remembered:.4}, забывание {forgotten:.4}");
    let open = lstm_step(1.0, 1.0, 5.0, 5.0, 5.0);
    let hidden = lstm_step(1.0, 1.0, 5.0, 5.0, -5.0);
    let no_write = lstm_step(1.0, 1.0, 5.0, -5.0, 5.0);
    for (mode, (cell, output)) in [("Открыты запись и чтение", open), ("Прикрыли чтение", hidden), ("Прикрыли запись", no_write)]
    {
        println!("{mode}: память {cell:.4}, выход {output:.4}");
    }
    assert_eq!(open.0, hidden.0);
    assert!(hidden.1 < 0.01 && open.1 > 0.9);
    assert!(no_write.0 < open.0);
}

/// tanh сохраняет знак, равен 0 при нулевом входе и насыщается к −1 или 1.
fn calculate_tanh(input: f64) -> f64 {
    input.tanh()
}

// Чему учит этот урок:
// Учимся управлять долями старой памяти, нового содержимого и выдаваемого сигнала в упрощённой
// ячейке LSTM.
// Изменяя управление забыванием, проверяем, сколько прежней памяти остаётся после шага.
