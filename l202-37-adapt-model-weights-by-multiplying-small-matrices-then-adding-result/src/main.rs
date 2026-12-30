// Урок 202. Обучаем поправку малого ранга, сохраняя исходную матрицу.
// Сначала down_projection сводит четыре координаты к одному числу.
// Затем up_projection превращает это число в четыре поправки к исходному ответу.
// Обучаем только восемь весов этих двух преобразований. Исходные 16 весов сохраняем.

use l018_03_estimate_derivative_from_two_nearby_function_values::estimate_derivative_from_two_nearby_function_values;
use lesson_float_comparison::check_f64_eq_1e_minus_7;

fn main() {
    let frozen = [[1.0, 0.0, 0.0, 0.0], [0.0, 1.0, 0.0, 0.0], [0.0, 0.0, 1.0, 0.0], [0.0, 0.0, 0.0, 1.0]];
    let original = frozen;
    let predict = |input: [f64; 4], down_projection: [f64; 4], up_projection: [f64; 4]| {
        let projected = down_projection.iter().zip(input).map(|(weight, coordinate)| weight * coordinate).sum::<f64>();
        std::array::from_fn::<f64, 4, _>(|first_dimension_index| {
            let base = frozen[first_dimension_index]
                .iter()
                .zip(input)
                .map(|(weight, coordinate)| weight * coordinate)
                .sum::<f64>();
            base + up_projection[first_dimension_index] * projected
        })
    };
    // Новая задача требует добавлять разные доли первой координаты к каждому выходу.
    let expected_output = |features: [f64; 4]| {
        [
            2.0 * features[0],
            features[1] + 0.5 * features[0],
            features[2] - 0.25 * features[0],
            features[3] + features[0],
        ]
    };
    let training = [[1.0, 0.0, 0.0, 0.0], [0.0, 1.0, 0.0, 0.0], [0.0, 0.0, 1.0, 0.0], [0.0, 0.0, 0.0, 1.0]];
    let prediction_loss = |down_projection, up_projection| {
        training
            .iter()
            .map(|&input| {
                let prediction = predict(input, down_projection, up_projection);
                let expected = expected_output(input);
                (0..4)
                    .map(|first_dimension_index| (prediction[first_dimension_index] - expected[first_dimension_index]).powi(2))
                    .sum::<f64>()
            })
            .sum::<f64>()
            / 16.0
    };
    // Обе части нельзя начинать с нулей: тогда обе производные останутся нулевыми.
    let initial_down_projection = [0.1, 0.2, -0.1, 0.05];
    let mut down_projection = initial_down_projection;
    let mut up_projection = [0.0; 4];
    let before = prediction_loss(down_projection, up_projection);
    let gradients = |down_projection: [f64; 4], up_projection: [f64; 4]| {
        let mut down_gradient = [0.0; 4];
        let mut up_gradient = [0.0; 4];
        for input in training {
            let projected = down_projection.iter().zip(input).map(|(weight, coordinate)| weight * coordinate).sum::<f64>();
            let prediction = predict(input, down_projection, up_projection);
            let expected = expected_output(input);
            for first_dimension_index in 0..4 {
                let output_derivative = 2.0 * (prediction[first_dimension_index] - expected[first_dimension_index]) / 16.0;
                up_gradient[first_dimension_index] += output_derivative * projected;
                for second_dimension_index in 0..4 {
                    down_gradient[second_dimension_index] += output_derivative * up_projection[first_dimension_index] * input[second_dimension_index];
                }
            }
        }
        (down_gradient, up_gradient)
    };
    // Проверяем все 8 производных численно общей функцией из урока 018.
    let sample_up_projection = [0.2, -0.1, 0.3, 0.4];
    let (down_derivatives, up_derivatives) = gradients(initial_down_projection, sample_up_projection);
    for weights_index in 0..4 {
        let numerical_down_gradient = estimate_derivative_from_two_nearby_function_values(
            |value| {
                let mut changed = initial_down_projection;
                changed[weights_index] = value;
                prediction_loss(changed, sample_up_projection)
            },
            initial_down_projection[weights_index],
            1e-4,
        );
        let numerical_up_gradient = estimate_derivative_from_two_nearby_function_values(
            |value| {
                let mut changed = sample_up_projection;
                changed[weights_index] = value;
                prediction_loss(initial_down_projection, changed)
            },
            sample_up_projection[weights_index],
            1e-4,
        );
        assert!(check_f64_eq_1e_minus_7(down_derivatives[weights_index], numerical_down_gradient));
        assert!(check_f64_eq_1e_minus_7(up_derivatives[weights_index], numerical_up_gradient));
    }
    println!("Все 8 производных совпали с численной проверкой");
    let zero_gradients = gradients([0.; 4], [0.; 4]);
    assert_eq!(zero_gradients, ([0.; 4], [0.; 4]));
    let (first_down, first_up) = gradients(down_projection, up_projection);
    println!("Начальная MSE {before:.7}. При A = B = 0 обе производные нулевые.");
    println!("При ненулевой A и нулевой B: градиент A {first_down:.6?}, градиент B {first_up:.6?}");
    for epoch_index in 0..2000 {
        let (down_gradient, up_gradient) = gradients(down_projection, up_projection);
        // Обе производные рассчитаны по одним старым весам; лишь теперь обновляем их.
        for weights_index in 0..4 {
            down_projection[weights_index] -= 0.1 * down_gradient[weights_index];
            up_projection[weights_index] -= 0.1 * up_gradient[weights_index];
        }
        if matches!(epoch_index, 0 | 99 | 499 | 1999) {
            println!("Шаг {}: MSE={:.6e}", epoch_index + 1, prediction_loss(down_projection, up_projection));
        }
    }
    assert_ne!(down_projection, initial_down_projection);
    assert_ne!(up_projection, [0.0; 4]);
    assert_eq!(frozen, original);
    let after = prediction_loss(down_projection, up_projection);
    assert!(after < before);
    assert!(after < 1e-8);
    // Для запуска можно один раз прибавить внешнее произведение к копии базы.
    let merged: [[f64; 4]; 4] = std::array::from_fn(|row| std::array::from_fn(|column| frozen[row][column] + up_projection[row] * down_projection[column]));
    println!("Первая строка после объединения базы и адаптера: {:.4?}", merged[0]);
    // Новые сочетания координат не участвовали в обучении.
    for input in [[1.0, 2.0, 3.0, 4.0], [-2.0, 1.0, 0.5, -1.0]] {
        let base = predict(input, initial_down_projection, [0.0; 4]);
        let adapted = predict(input, down_projection, up_projection);
        let merged_output = merged.map(|row| row.iter().zip(input).map(|(weight, value)| weight * value).sum::<f64>());
        assert!(merged_output.into_iter().zip(adapted).all(|(left, right)| check_f64_eq_1e_minus_7(left, right)));
        let expected = expected_output(input);
        let base_error = (0..4).map(|output_index| (base[output_index] - expected[output_index]).powi(2)).sum::<f64>();
        let adapted_error = (0..4).map(|output_index| (adapted[output_index] - expected[output_index]).powi(2)).sum::<f64>();
        assert!(adapted_error < base_error);
        assert!(adapted_error < 1e-6);
        println!("Вход={input:?}: до={base:?}, после={adapted:.5?}, цель={expected:?}");
    }
    println!("Основная матрица не изменилась; обучены 8 весов вместо 16: A={down_projection:.5?}, B={up_projection:.5?}");
}

// Чему учит этот урок:
// Вычисляем W*x + B*(A*x), выводим производные по A и B и обновляем обе части поправки.
// Проверяем уменьшение ошибки на новых входах и неизменность исходных весов W.
// Это пример поправки ранга 1; такая поправка не может выразить любое изменение матрицы.
