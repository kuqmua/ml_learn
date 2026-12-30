use l257_60_compress_and_select_memory::{pool_pairs, select_positions};
// Урок 60.3. Сжатие создаёт записи, индексатор выбирает их номера.
fn main() {
    let entries = [(2., 0.), (6., 0.), (1., 0.), (9., 3_f64.ln()), (9., 0.)];
    let pooled = pool_pairs(&entries);
    let indices = select_positions(&[0.3, 0.8], 1);
    println!("Полные пары {pooled:.3?}, последняя позиция ждёт соседнюю");
    println!("Индексатор выбрал {indices:?}, читаем {:.3}", pooled[indices[0]]);
    let mut extended = entries.to_vec();
    extended.push((3., 0.));
    let completed = pool_pairs(&extended);
    println!("Пришла тройка: ждавшая девятка образовала пару [9, 3] → {completed:?}");
    assert_eq!(&completed[..2], pooled);
    assert_eq!(completed[2], 6.);
}
