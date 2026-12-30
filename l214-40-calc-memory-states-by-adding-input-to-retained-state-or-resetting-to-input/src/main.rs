// Урок 40.3. Сравнение постоянной и управляемой входом доли сохраняемой памяти.
// Зачем здесь эта тема: Чтобы понять пользу избирательности, нужен одинаковый сигнал для двух
//   правил памяти.
// Почему код устроен так: Сравниваем фиксированное и зависящее от входа забывание на одной
//   последовательности.
// Представь: Одинаковая последовательность покажет, где гибкое забывание ведёт себя иначе, чем
//   постоянное.
// Сравниваем фиксированное затухание с входозависимым забыванием.

/// Избирательное забывание: прибавляем вход к сохранённой доле состояния; по флагу сброса оставляем только текущий вход.
use l212_40_calc_memory_states_by_repeatedly_adding_weighted_input_to_retained_previous_state::memory_with_decay;

fn memory_with_resets<const STEP_COUNT: usize>(values: &[f64; STEP_COUNT], reset: &[bool; STEP_COUNT]) -> [f64; STEP_COUNT] {
    let mut state: f64 = 0.0;
    std::array::from_fn(|index| {
        let input_value = values[index];
        state = if reset[index] { input_value } else { 0.8 * state + input_value };
        state
    })
}
fn main() {
    let values: [f64; 4] = [1.0, 0.0, 2.0, 0.0];
    let fixed: [f64; 4] = memory_with_decay(&values, 0.8, 1.0);
    let reset: [bool; 4] = [false, false, true, false];
    let dynamic: [f64; 4] = memory_with_resets(&values, &reset);
    assert!(fixed[2] > dynamic[2]);

    println!("Постоянное затухание {fixed:?}, со сбросом по отдельному флагу {dynamic:?}");
    let changed = [9.0, 0.0, 2.0, 0.0];
    let changed_fixed = memory_with_decay(&changed, 0.8, 1.0);
    let changed_dynamic = memory_with_resets(&changed, &reset);
    let difference = |after: [f64; 4], before: [f64; 4]| std::array::from_fn::<_, 4, _>(|index| after[index] - before[index]);
    println!(
        "После замены первого входа 1 на 9 разность без сброса {:.3?}, со сбросом {:.3?}",
        difference(changed_fixed, fixed),
        difference(changed_dynamic, dynamic)
    );
    assert_eq!(changed_dynamic[2..], dynamic[2..]);
    assert_ne!(changed_fixed[3], fixed[3]);
}

// Чему учит этот урок:
// Учимся сравнивать постоянное сохранение прошлого с управляемым сбросом на одном входном сигнале.
// Проверяем, что после сброса старая информация перестаёт добавляться к текущему значению.
