// Урок 020. Обновлять параметр, вычитая произведение размера шага и производной ошибки.
// Вычисляем результат для разных шагов, чтобы увидеть, почему слишком большой шаг может увеличить
// ошибку.

fn main() {
    let initial_parameter: f64 = 0.0;
    let prediction_loss = |value: f64| (value - 3.0).powi(2);
    let loss_derivative = 2.0 * (initial_parameter - 3.0);
    for learning_rate in [0.1, 1.0, 2.0] {
        // Каждый опыт начинается заново с 0; это сравнение скоростей, не три шага подряд.
        let mut parameter = initial_parameter;
        let before = prediction_loss(parameter);
        parameter -= learning_rate * loss_derivative;
        let after = prediction_loss(parameter);
        println!("Размер шага={learning_rate}: параметр {initial_parameter} -> {parameter}; ошибка {before} -> {after}");
        if learning_rate == 0.1 {
            assert!(after < before);
        }
        if learning_rate == 1.0 {
            assert_eq!(after, before);
        }
        if learning_rate == 2.0 {
            assert!(after > before);
        }
    }
}

// Чему учит этот урок:
// Учимся обновлять параметр, вычитая произведение размера шага и производной ошибки.
// Вычисляем результат для разных шагов, чтобы увидеть, почему слишком большой шаг может увеличить
// ошибку.
