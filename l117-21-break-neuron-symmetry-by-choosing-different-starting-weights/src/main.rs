// Урок 21.4. Различие нейронов при обучении: назначение разных начальных весов.
// Зачем здесь эта тема: Одинаковые стартовые веса нейронов сохраняют симметрию и мешают учить
//   разные признаки.
// Почему код устроен так: Задаём разные начальные веса и сравниваем их дальнейшие выходы.
// Представь: Если два нейрона начали с одинаковых весов и получают одинаковые градиенты, они
//   останутся одинаковыми.
//
// Нейроны с одинаковыми весами дают одинаковый ответ на один вход.
// Разные веса позволяют нейронам начать обучение с разных ответов.

fn main() {
    let input = [1., 2., 1.];
    let same = [[0.2, -0.3, 0.1]; 3];
    let different = [same[0], [-0.1, 0.4, 0.1], [0.3, 0.1, -0.1]];
    for (description, weights, should_match) in [("одинаковые веса", same, true), ("разные веса", different, false)] {
        let outputs = weights.map(|row| row.iter().zip(input).map(|(weight, feature)| weight * feature).sum::<f64>());
        assert_eq!(outputs.iter().all(|&output| output == outputs[0]), should_match);
        println!("{description} — выходы нейронов {outputs:.2?}");
    }

    // Два линейных нейрона с одинаковым входным весом 1. Выход — взвешенная сумма их ответов.
    for outgoing in [[1.0, 1.0], [1.0, 0.5]] {
        let mut incoming = [1.0, 1.0];
        let batch = [(1.0, 0.0), (2.0, 1.0)];
        let mut gradients = [0.0; 2];
        for (feature, target) in batch {
            let prediction = feature * (incoming[0] * outgoing[0] + incoming[1] * outgoing[1]);
            for unit in 0..2 {
                gradients[unit] += (prediction - target) * outgoing[unit] * feature / batch.len() as f64;
            }
        }
        for unit in 0..2 {
            incoming[unit] -= 0.1 * gradients[unit];
        }
        println!("Выходные веса {outgoing:?}: средние градиенты {gradients:?}, новые входные веса {incoming:?}");
        assert_eq!(incoming[0] == incoming[1], outgoing[0] == outgoing[1]);
    }
}

// Чему учит этот урок:
// Учимся проверять влияние начальных весов на ответы нейронов.
// Одинаковые веса дают одинаковую обработку входа; разные веса позволяют нейронам начинать с
// разных ответов.
