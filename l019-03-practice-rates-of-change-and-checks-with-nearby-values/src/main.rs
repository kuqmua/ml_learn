// Урок 019. Проверяем обе компоненты градиента общей функцией из урока 018.
// Меняем один вход, удерживая другой: так численно получаем частные производные.
use l018_03_estimate_derivative_from_two_nearby_function_values::estimate_derivative_from_two_nearby_function_values;
use lesson_float_comparison::{check_f64_eq_1e_minus_6, check_f64_eq_1e_minus_7};

fn main() {
    let loss = |first_input: f64, second_input: f64| (first_input - 2.0).powi(2) + 3.0 * (second_input + 1.0).powi(2);
    for (first_input, second_input) in [(0.0, 0.0), (2.0, -1.0), (4.0, -2.0)] {
        let analytical = [2.0 * (first_input - 2.0), 6.0 * (second_input + 1.0)];
        for step in [1e-2, 1e-4, 1e-8] {
            let numerical = [
                estimate_derivative_from_two_nearby_function_values(|new_first_input| loss(new_first_input, second_input), first_input, step),
                estimate_derivative_from_two_nearby_function_values(|new_second_input| loss(first_input, new_second_input), second_input, step),
            ];
            println!("Точка ({first_input}, {second_input}), шаг={step:e}: по формулам={analytical:?}, численно={numerical:?}");
            for coordinate_index in 0..2 {
                assert!(check_f64_eq_1e_minus_6(numerical[coordinate_index], analytical[coordinate_index]));
            }
        }
    }
    // Для квадратичной функции центральная разность точна до округления.
    // Погрешность приближения большого шага показана на кубе в уроке 018.
    // При слишком малом шаге изменение входа теряется в f64.
    let first_input = 4.0;
    let tiny_step = 1e-20;
    let estimate = estimate_derivative_from_two_nearby_function_values(|new_first_input| loss(new_first_input, -2.0), first_input, tiny_step);
    assert_eq!(estimate, 0.0);
    println!("Шаг {tiny_step:e}: получили {estimate} вместо производной 4 — округление скрыло изменение.");

    // Дополнение: производная первообразной по x возвращает исходную функцию.
    let antiderivative = |first_input: f64, second_input: f64| (first_input - 2.0).powi(3) / 3.0 + 3.0 * (second_input + 1.0).powi(2) * first_input;
    let (first_input, second_input) = (0.3, 2.0);
    let restored = estimate_derivative_from_two_nearby_function_values(|new_first_input| antiderivative(new_first_input, second_input), first_input, 1e-4);
    assert!(check_f64_eq_1e_minus_7(restored, loss(first_input, second_input)));
    println!("Производная первообразной={restored}; исходная функция={}", loss(first_input, second_input));
}

// Чему учит этот урок:
// Проверяем обе частные производные в трёх точках, включая минимум, и при разных шагах.
// Общая функция из урока 018 принимает замыкание с одним изменяемым входом.
// Сравниваем расчёт по формуле с проверкой на соседних точках. Если шаг слишком мал, округление скрывает разницу.
// Дополнительно проверяем связь первообразной и исходной функции.
