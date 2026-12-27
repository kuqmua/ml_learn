// Урок 25.4. Состояние ячейки GRU: смешивание предыдущего состояния и нового кандидата с управляемыми долями.
// Зачем здесь эта тема: GRU решает похожую задачу памяти меньшим числом ворот.
// Почему код устроен так: Показываем, как update и reset смешивают старое состояние с новым
//   кандидатом.
// Представь: GRU решает, сколько старого состояния сохранить и сколько нового кандидата принять.
// Вентиль обновления задаёт, какую часть старого состояния сохранить и сколько нового добавить.

/// Сигмоида: 1 / (1 + e^(−score)); число от 0 до 1 — вероятность класса или доля пропускаемого сигнала.

fn sigmoid(input_value: f64) -> f64 {
    1.0 / (1.0 + (-input_value).exp())
}
// Оценка модели до преобразования в вероятность — обычное число, которое затем переводят в диапазон от 0 до 1.
/// Учебная ячейка GRU: (1−update)·previous + update·candidate; кандидат учитывает долю предыдущего состояния.
fn gru_step(input: f64, previous: f64, update_gate_raw_score: f64) -> f64 {
    let candidate_share: f64 = sigmoid(update_gate_raw_score);
    (1.0 - candidate_share) * previous + candidate_share * calculate_tanh(input + sigmoid(input) * previous)
}
fn main() {
    let previous: f64 = 0.8;

    let mostly_previous = gru_step(-0.2, previous, -5.0);
    let mostly_candidate = gru_step(-0.2, previous, 5.0);
    println!("Было {previous}, при малой доле кандидата {mostly_previous:.4}, при большой {mostly_candidate:.4}");
    assert!((mostly_previous - previous).abs() < (mostly_candidate - previous).abs());
}

/// tanh сохраняет знак, равен 0 при нулевом входе и насыщается к −1 или 1.
fn calculate_tanh(input: f64) -> f64 {
    input.tanh()
}

// Чему учит этот урок:
// Учимся смешивать прежнее состояние с новым кандидатом по управляемой доле в упрощённой ячейке
// GRU.
// Проверяем, что малая доля обновления оставляет состояние ближе к предыдущему.
