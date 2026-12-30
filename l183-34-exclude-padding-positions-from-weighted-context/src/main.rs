// Урок 34.2. Исключение добавленных пустых позиций из взвешенного контекста.
// Зачем здесь эта тема: PAD выравнивает длины последовательностей, но не несёт смысла текста.
// Почему код устроен так: Исключаем PAD из оценок внимания до softmax, чтобы он не менял реальные
//   выходы.
// Представь: Добавленные PAD-позиции не должны менять смысл настоящих слов при внимании.
// Добавленные PAD позиции не должны влиять на реальные выходные токены.

use l182_34_calc_visible_context_by_summing_states_weighted_by_exponentiated_coord_scores::visible_context;

fn main() {
    let real = [[1., 0., 0.], [0., 1., 0.], [0., 0., 1.]];
    let context = visible_context(&real, &[true; 3]).unwrap();
    for padding in [0., 100.] {
        let padded = [real[0], real[1], real[2], [padding; 3]];
        let masked = visible_context(&padded, &[true, true, true, false]).unwrap();
        let unmasked = visible_context(&padded, &[true; 4]).unwrap();
        println!("PAD={padding}: первый контекст с маской {:.4?}, без маски {:.4?}", masked[0], unmasked[0]);
        assert_eq!(context, masked[..3]);
        assert_ne!(context[0], unmasked[0]);
    }
}

// Чему учит этот урок:
// Учимся исключать добавленные для выравнивания позиции из расчёта внимания.
// Проверяем, что даже большие числа в замаскированной позиции не меняют ответы для настоящих
// элементов.
