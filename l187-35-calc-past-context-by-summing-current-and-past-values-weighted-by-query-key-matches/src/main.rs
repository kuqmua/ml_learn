// Урок 35.3. Контекст без будущих данных: сложение текущих и прошлых значений с весами совпадений запроса и ключей.
// Зачем здесь эта тема: Decoder предсказывает продолжение по уже известному префиксу.
// Почему код устроен так: Ограничиваем внимание текущей и прошлыми позициями и проверяем
//   независимость от будущего.
// Представь: При прогнозе слова после «добрый» decoder не должен использовать ещё неизвестное
//   продолжение.
// Для позиции i softmax вычисляется только по позициям 0..=i.

use l187_35_calc_past_context_by_summing_current_and_past_values_weighted_by_query_key_matches::causal_context;

fn main() {
    let states: [[f64; 3]; 3] = [[1.0, 0.0, 0.5], [0.0, 1.0, 0.5], [1.0, 1.0, 0.5]];
    let context: [[f64; 3]; 3] = causal_context(&states, &states, &states)
        .unwrap()
        .try_into()
        .expect("ожидался один контекст на каждую из трёх позиций");
    assert_eq!(context[0], states[0]);

    for (context_index, state) in context.iter().enumerate() {
        println!("Позиция {context_index}: доступны 0..={context_index}, контекст={state:.5?}");
    }
    let mut changed = states;
    changed[2] = [9., 9., 0.5];
    let updated = causal_context(&changed, &changed, &changed).unwrap();
    assert_eq!(updated[..2], context[..2]);
    assert_ne!(updated[2], context[2]);
    println!(
        "Заменили последнюю строку на {:?}. Первые два выхода прежние, последний стал {:.5?}.",
        changed[2], updated[2]
    );
}

// Чему учит этот урок:
// Учимся строить контекст каждой позиции только из неё самой и предшествующих позиций.
// Проверяем первую позицию: без доступного прошлого её контекст совпадает с её собственным
// значением.
