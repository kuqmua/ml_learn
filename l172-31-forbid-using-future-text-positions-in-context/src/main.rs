// Урок 31.6. Запрет использования будущих позиций текста при сборе контекста.
// Зачем здесь эта тема: При генерации токена модель не должна видеть продолжение, которое ещё
//   предстоит предсказать.
// Здесь уже даны доли. Сначала разбираем их перенормировку, затем проверяем,
// почему для исходных оценок надёжнее исключать будущее до softmax.
// Предсказывая третье слово по первым двум, нельзя видеть даже само третье слово.
//
// На позиции 0 виден только первый токен, на позиции 1 — первые два,
// на последней позиции — все. Вес будущих позиций всегда равен нулю.

use lesson_float_comparison::check_f64_eq_1e_minus_10;

fn main() {
    let raw_weights: [f64; 3] = [0.2, 0.3, 0.5];
    for current_position in 0..raw_weights.len() {
        let mut future_position_filtered_weights: [f64; 3] = [0.0; 3];
        let sum_of_allowed_weights: f64 = raw_weights[..=current_position].iter().sum();
        assert!(sum_of_allowed_weights > 0.0, "доступные позиции должны иметь положительную сумму весов");
        for allowed_position_index in 0..=current_position {
            future_position_filtered_weights[allowed_position_index] = raw_weights[allowed_position_index] / sum_of_allowed_weights;
        }
        assert!(check_f64_eq_1e_minus_10(future_position_filtered_weights.iter().sum::<f64>(), 1.0));
        assert!(future_position_filtered_weights[current_position + 1..].iter().all(|&weight| weight == 0.0));
        println!("позиция {current_position}, веса после маски {future_position_filtered_weights:.3?}");
        // Если все V равны 10, их взвешенное среднее должно остаться равным 10.
        let without_normalization = 10.0 * sum_of_allowed_weights;
        let context = future_position_filtered_weights.iter().map(|weight| weight * 10.0).sum::<f64>();
        println!("Только обнуление: {without_normalization:.1}, с перенормировкой: {context:.1}");
        assert!(check_f64_eq_1e_minus_10(context, 10.0));
    }

    // У позиции 1 видны оценки 0 и 1. У будущей позиции оценка 1000.
    // После вычитания общего максимума обе доступные экспоненты потеряны.
    let scores = [0_f64, 1., 1000.];
    let visible = &scores[..=1];
    for window in [&scores[..], visible] {
        let maximum = window.iter().copied().fold(f64::NEG_INFINITY, f64::max);
        let terms = [visible[0], visible[1]].map(|score| (score - maximum).exp());
        let total = terms.iter().sum::<f64>();
        if total == 0.0 {
            println!("Максимум {maximum}: обе разрешённые экспоненты равны нулю, перенормировка невозможна.");
            assert_eq!(maximum, 1000.);
        } else {
            let weights = terms.map(|term| term / total);
            println!("Максимум видимых оценок {maximum}: доли {weights:.4?}");
            assert!(check_f64_eq_1e_minus_10(weights[1], 0.73105857863));
        }
    }
}

// Чему учит этот урок:
// Учимся исключать будущие позиции и заново нормализовать веса разрешённых позиций.
// Так текущий контекст не использует ещё не доступную информацию.
