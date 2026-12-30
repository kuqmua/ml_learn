//! Простой конвейера
fn main() {
    let batches = ['А', 'Б', 'В'];
    for stages in [2, 3, 4] {
        // Первая группа проходит все стадии. Затем за один такт выходит ещё одна группа.
        let ticks = batches.len() + stages - 1;
        let mut busy = 0;
        println!("Стадий: {stages}. По строкам — такты, по столбцам — стадии. Точка означает простой.");
        for tick in 0..ticks {
            print!("Такт {}:", tick + 1);
            for stage in 0..stages {
                // Стадия с индексом stage начинает работу на stage тактов позже первой.
                let batch = tick.checked_sub(stage).and_then(|index| batches.get(index));
                if let Some(name) = batch {
                    busy += 1;
                    print!(" {name}");
                } else {
                    print!(" ·");
                }
            }
            println!();
        }
        let capacity = ticks * stages;
        let utilization = busy as f64 / capacity as f64;
        println!(
            "Первый результат в конце такта {stages}, последний — {ticks}. Загрузка {busy}/{capacity} = {:.1}%",
            100.0 * utilization
        );
        assert_eq!(busy, batches.len() * stages);
        assert_eq!(capacity - busy, stages * (stages - 1));
    }
}
