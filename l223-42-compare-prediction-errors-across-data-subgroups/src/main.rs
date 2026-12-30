// Урок 223. Считать качество отдельно по подгруппам данных.
// Так можно заметить, что общая оценка скрывает разное число ошибок в разных группах.

fn main() {
    let groups: [(&str, bool, bool); 4] = [("A", true, true), ("A", false, false), ("B", true, false), ("B", false, false)];
    let mut total_correct = 0;
    for group_name in ["A", "B"] {
        let matching: Vec<&(&str, bool, bool)> = groups.iter().filter(|&&(name, _, _)| name == group_name).collect();
        assert!(!matching.is_empty(), "для оценки группы нужен хотя бы один пример");

        let correct = matching.iter().filter(|sample| sample.1 == sample.2).count();
        total_correct += correct;
        println!(
            "Группа {group_name}: {correct}/{} = {:.2}",
            matching.len(),
            correct as f64 / matching.len() as f64
        );
    }

    println!("Вместе: {total_correct}/{} = {:.2}", groups.len(), total_correct as f64 / groups.len() as f64);
    assert_eq!(total_correct, 3);
}

// Чему учит этот урок:
// Учимся считать качество отдельно по подгруппам данных.
// Так можно заметить, что общая оценка скрывает разное число ошибок в разных группах.
