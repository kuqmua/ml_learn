// Урок 35.4. Объединение контекстов от нескольких способов сравнения запросов и ключей.
// Зачем здесь эта тема: Одна голова внимания даёт один набор связей; несколько голов могут выделять
//   разные отношения.
// Почему код устроен так: Считаем головы отдельно и объединяем их выходы в исходную размерность.
// Представь: Одна голова может выделить соседнее слово, другая — более далёкую связь; затем их
//   результаты объединяются.
// Разные головы получают собственные проекции и соединяются перед выходной проекцией.

use l187_35_calc_past_context_by_summing_current_and_past_values_weighted_by_query_key_matches::causal_context;

fn main() {
    let input: [[f64; 3]; 3] = [[1.0, 2.0, 0.5], [3.0, 1.0, 0.5], [2.0, 4.0, 0.5]];
    let attention_head1: [[f64; 3]; 3] = input.map(|input_value| [input_value[0], 0.0, input_value[2]]);
    let attention_head2: [[f64; 3]; 3] = input.map(|input_value| [0.0, input_value[1], 0.]);
    let attention_head1_output: [[f64; 3]; 3] = causal_context(&attention_head1, &attention_head1, &attention_head1)
        .unwrap()
        .try_into()
        .expect("ожидался один выход на каждую из трёх позиций");
    let attention_head2_output: [[f64; 3]; 3] = causal_context(&attention_head2, &attention_head2, &attention_head2)
        .unwrap()
        .try_into()
        .expect("ожидался один выход на каждую из трёх позиций");
    // У каждой головы три координаты, но часть из них принудительно занулена.
    // Оставляем две координаты первой головы и одну второй.
    let combined: [[f64; 3]; 3] = std::array::from_fn(|index| {
        [
            attention_head1_output[index][0],
            attention_head2_output[index][1],
            attention_head1_output[index][2],
        ]
    });
    assert_eq!(combined[0], input[0]);
    println!("Первая голова {attention_head1_output:.3?}\nВторая голова {attention_head2_output:.3?}");
    println!("После объединения {combined:.3?}");
}

// Чему учит этот урок:
// Учимся получать несколько контекстов из разных представлений одних и тех же входов.
// Соединяем результаты двух голов внимания, чтобы сохранить информацию от разных способов
// сравнения.
