//! Замена запроса между шагами
fn main() {
    let requests = [('А', 1), ('Б', 3), ('В', 2)];
    let mut waiting = requests.into_iter();
    let mut slots = [None, None];
    let mut ticks = 0;
    loop {
        for slot in &mut slots {
            if slot.is_none() {
                *slot = waiting.next();
            }
        }
        if slots.iter().all(Option::is_none) {
            break;
        }
        ticks += 1;
        println!("Такт {ticks}: {slots:?}");
        for slot in &mut slots {
            if let Some((request_index, left)) = *slot {
                *slot = (left > 1).then_some((request_index, left - 1));
            }
        }
    }
    let fixed = requests.chunks(2).map(|batch| batch.iter().map(|row| row.1).max().unwrap()).sum::<i32>();
    let useful = requests.iter().map(|row| row.1).sum::<i32>();
    for duration in [fixed, ticks] {
        let capacity = duration * slots.len() as i32;
        println!("{duration} тактов: занято {useful} из {capacity} мест, простой {}", capacity - useful);
    }
    println!("Фиксированный батч {fixed}, динамический {ticks}");
    assert_eq!((fixed, ticks), (5, 3));
}
