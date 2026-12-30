// Урок 205. Сначала упорядочивать фрагменты по оценке, затем выбирать ограниченное число лучших.
// Проверяем нулевой и положительный лимиты; это ограничение числа фрагментов, не числа токенов.

fn main() {
    let mut passages = [("слабый фрагмент", 0.1_f64), ("важный фрагмент", 0.9), ("дополнительный", 0.5)];
    passages.sort_by(|left, right| right.1.total_cmp(&left.1));
    for capacity in [0, 1, 2, 4] {
        let selected: Vec<_> = passages.iter().take(capacity).map(|passage| passage.0).collect();
        println!("Лимит фрагментов={capacity}: {selected:?}");
        // Лимит — верхняя граница. При четырёх местах и трёх находках четвёртой строки не будет.
        assert_eq!(selected.len(), capacity.min(passages.len()));
        if capacity > 0 {
            assert_eq!(selected[0], "важный фрагмент");
        }
    }

    // Теперь у тех же трёх фрагментов разные длины в токенах, уже в порядке выдачи.
    // Берём только целый префикс: не режем фрагменты и не пропускаем их ради следующих.
    let lengths = [90, 40, 10];
    for (budget, expected) in [(89, 0), (90, 1), (100, 1), (130, 2), (140, 3)] {
        let mut remaining = budget;
        let mut selected = Vec::new();
        for ((text, _), tokens) in passages.iter().zip(lengths) {
            if tokens > remaining {
                break;
            }
            selected.push(text);
            remaining -= tokens;
        }
        println!("На источники: {budget} токенов. Взяли {selected:?}, осталось {remaining}");
        assert_eq!(selected.len(), expected);
    }
}

// Чему учит этот урок:
// Учимся сначала упорядочивать фрагменты по оценке, затем выбирать ограниченное число лучших.
// Проверяем нулевой и положительный лимиты; это ограничение числа фрагментов, не числа токенов.
