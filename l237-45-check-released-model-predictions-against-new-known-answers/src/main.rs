// Урок 237. Заново оценивать долю верных прогнозов, когда стали известны новые правильные ответы.
// Так качество выпущенной модели проверяется по свежим наблюдениям, а не только по результату
// обучения.

fn main() {
    let predicted: [bool; 3] = [true, true, true];
    // Задержка меток: во второй день исход второго запроса ещё не известен.
    let partial = [Some(true), None, Some(true)];
    let known = partial.iter().flatten().count();
    let correct_so_far = partial.iter().zip(predicted).filter(|(label, prediction)| **label == Some(*prediction)).count();
    println!("День 2: верных {correct_so_far}/{known} среди размеченных, меток {known}/{}", predicted.len());
    // В день 3 пришёл ответ false именно на второй запрос. Пропуски не заменяем нулями.
    let mut complete = partial;
    complete[1] = Some(false);
    let truth = complete.map(|label| label.expect("для полной оценки нужны все метки"));
    assert_eq!(truth.len(), predicted.len(), "число прогнозов должно совпадать с числом ответов");
    assert!(!truth.is_empty(), "для accuracy нужна хотя бы одна пара значений");
    let correct: usize = (0..truth.len()).filter(|&index| truth[index] == predicted[index]).count();
    let accuracy = correct as f64 / truth.len() as f64;
    println!(
        "Новые ответы={truth:?}; прогнозы={predicted:?}; верных={correct}/{}, точность={accuracy:.3}",
        truth.len()
    );
    assert_eq!(correct, 2);
}

// Чему учит этот урок:
// Учимся заново оценивать долю верных прогнозов, когда стали известны новые правильные ответы.
// Так качество выпущенной модели проверяется по свежим наблюдениям, а не только по результату
// обучения.
