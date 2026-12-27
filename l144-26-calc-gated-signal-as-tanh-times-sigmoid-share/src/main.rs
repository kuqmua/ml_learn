// Урок 26.3. Управляемый выход сигнала: умножение ограниченного сигнала на долю, задаваемую второй ветвью.
// Зачем здесь эта тема: Сигналу может требоваться пропускать или подавлять найденный фильтром
//   признак.
// Почему код устроен так: Умножаем сигнал tanh на долю, которую пропускает сигмоида.
// Представь: Если эта доля близка к нулю, выход ветки фильтра почти подавляется.
// Одна ветка tanh создаёт сигнал, другая sigmoid управляет его пропусканием.

/// Сигмоида: 1 / (1 + e^(−score)); число от 0 до 1 — вероятность класса или доля пропускаемого сигнала.

fn sigmoid(value: f64) -> f64 {
    1.0 / (1.0 + (-value).exp())
}
/// Управляемая активация WaveNet: tanh(filter_input)·sigmoid(raw_gate_score).
fn gated_signal(filter_input: f64, raw_gate_score: f64) -> f64 {
    calculate_tanh(filter_input) * sigmoid(raw_gate_score)
}
fn main() {
    let filter_input: f64 = 1.5;

    let signal_with_gate_almost_closed: f64 = gated_signal(filter_input, -5.0);
    assert!(gated_signal(filter_input, 5.0,) > signal_with_gate_almost_closed);
    assert!(signal_with_gate_almost_closed >= 0.0);

    println!("При почти закрытом вентиле сигнал {signal_with_gate_almost_closed:.5}");
}

/// tanh сохраняет знак, равен 0 при нулевом входе и насыщается к −1 или 1.
fn calculate_tanh(input: f64) -> f64 {
    input.tanh()
}

// Чему учит этот урок:
// Учимся умножать ограниченный сигнал на долю пропускания между 0 и 1.
// Так можно ослаблять или почти полностью пропускать сигнал, управляя отдельной числовой оценкой.
