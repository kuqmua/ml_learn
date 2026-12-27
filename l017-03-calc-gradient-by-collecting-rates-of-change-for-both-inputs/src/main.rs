// Урок 017. Собираем в список скорости изменения ответа по каждому входному числу.
// Каждое число списка отвечает: как изменится результат, если слегка увеличить
// именно этот вход, оставив остальные на месте.
// Если результат — ошибка, положительное число подсказывает уменьшать этот вход,
// отрицательное — увеличивать. Для уменьшения ошибки делаем небольшой шаг.
// Такой список скоростей изменения обычно называют градиентом.

fn main() {
    let loss = |first_input: f64, second_input: f64| (first_input - 2.0).powi(2) + 3.0 * (second_input + 1.0).powi(2);
    let (first_input, second_input) = (0.0, 0.0);
    let gradient = [2.0 * (first_input - 2.0), 6.0 * (second_input + 1.0)];
    let learning_rate = 0.1;
    let next_first_input = first_input - learning_rate * gradient[0];
    let next_second_input = second_input - learning_rate * gradient[1];
    println!("Ошибка=(x-2)^2+3*(y+1)^2; градиент={gradient:?}");
    println!("Параметры: [{first_input}, {second_input}] -> [{next_first_input}, {next_second_input}]");
    println!("Ошибка: {} -> {}", loss(first_input, second_input), loss(next_first_input, next_second_input));
    assert!(next_first_input > first_input && next_second_input < second_input);
    assert!(loss(next_first_input, next_second_input) < loss(first_input, second_input));
    let wrong_direction_loss = loss(first_input + learning_rate * gradient[0], second_input + learning_rate * gradient[1]);
    assert!(wrong_direction_loss > loss(first_input, second_input));
    println!("Шаг по градиенту вместо шага против него увеличил ошибку до {wrong_direction_loss}");
}

// Чему учит этот урок:
// Учимся применять градиент для изменения нескольких параметров и проверять уменьшение ошибки.
// Сравниваем шаг против градиента с шагом в противоположную сторону.
