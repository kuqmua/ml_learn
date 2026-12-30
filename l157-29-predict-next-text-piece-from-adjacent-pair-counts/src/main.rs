// Урок 157. Выбирать следующее слово по наибольшему счётчику пары с текущим словом.
// Так получаем простейшее продолжение текста, учитывающее только один предыдущий элемент.

fn main() {
    let transitions = [("я", "учу", 3), ("я", "пишу", 1), ("учу", "rust", 2)];
    for (current, expected) in [("я", Some("учу")), ("учу", Some("rust")), ("неизвестно", None)] {
        let candidates: Vec<_> = transitions.into_iter().filter(|entry| entry.0 == current).collect();
        let total: usize = candidates.iter().map(|entry| entry.2).sum();
        println!("После «{current}» наблюдений: {total}");
        for &(_, word, count) in &candidates {
            let probability = count as f64 / total as f64;
            println!("  «{word}»: {count}/{total} = {probability:.2}");
        }
        // Делитель у всех кандидатов один. Максимум можно искать по счётчику.
        // При равенстве max_by_key оставит последнюю из одинаково частых пар.
        let best = candidates.iter().max_by_key(|entry| entry.2).map(|entry| entry.1);
        match best {
            Some(word) => println!("Выбираем «{word}»."),
            None => println!("Переходов нет: делить на ноль нельзя, продолжение не выбрано."),
        }
        assert_eq!(best, expected);
    }
}

// Чему учит этот урок:
// Учимся выбирать следующее слово по наибольшему счётчику пары с текущим словом.
// Так получаем простейшее продолжение текста, учитывающее только один предыдущий элемент.
