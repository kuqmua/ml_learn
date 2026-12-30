// Урок 40.2. Управляемое забывание памяти: выбор сохраняемой доли прошлого состояния по текущему входу.
// Зачем здесь эта тема: Постоянная память одинаково забывает всё; полезность прошлого зависит от
//   текущего входа.
// Почему код устроен так: Флаг начала новой записи поступает вместе с числом.
// Представь: Датчик начал новую серию. Старые измерения нужно забыть, но первое новое оставить.
// Вход управляет коэффициентом забывания; это учебная идея selective SSM, не реализация Mamba.

/// Избирательное забывание: прибавляем вход к сохранённой доле состояния; по флагу сброса оставляем только текущий вход.

fn memory_with_resets<const STEP_COUNT: usize>(input: &[(f64, bool); STEP_COUNT]) -> [f64; STEP_COUNT] {
    let mut state: f64 = 0.0;
    std::array::from_fn(|index| {
        let (value, reset) = input[index];
        let previous_state_share_kept: f64 = if reset { 0.0 } else { 0.9 };
        state = previous_state_share_kept * state + value;
        state
    })
}
fn main() {
    let values = [1.0, 0.0, 2.0, 0.0];
    for (reset_step, expected) in [(0, 2.529), (1, 2.529), (2, 1.8), (3, 1.8), (4, 0.0)] {
        let sequence: [_; 4] = std::array::from_fn(|index| (values[index], index + 1 == reset_step));
        let states = memory_with_resets(&sequence);
        let label = if reset_step == 0 {
            "без сброса".to_string()
        } else {
            format!("сброс перед шагом {reset_step}")
        };
        println!("Входы {values:?}, {label}: {states:.3?}");
        assert!((states[3] - expected).abs() < 1e-12);
        if reset_step > 0 {
            assert_eq!(states[reset_step - 1], values[reset_step - 1]);
        }
    }
}

// Чему учит этот урок:
// Учимся управлять сохранением памяти отдельным признаком сброса.
// При сбросе новое состояние зависит только от текущего входа, что позволяет отделять одну историю
// от другой.
