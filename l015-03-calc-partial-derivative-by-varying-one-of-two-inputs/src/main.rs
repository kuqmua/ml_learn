// Урок 015. Когда ответ зависит от двух чисел, рассматриваем влияние каждого отдельно.
// Для x*x + 3*y*y при изменении x удерживаем y на месте: скорость изменения равна 2*x.
// При изменении y удерживаем x на месте: скорость изменения равна 6*y.
// Так можно узнать, какой вход и насколько влияет на ответ рядом с выбранной точкой.

use lesson_float_comparison::compare_2_floats_for_approximate_equality;

fn main() {
    let first_input: f64 = 2.0;
    let second_input: f64 = -1.0;
    let value = first_input * first_input + 3.0 * second_input * second_input;
    let step = 0.001;
    let first_partial_derivative = 2.0 * first_input;
    let second_partial_derivative = 6.0 * second_input;
    let change_from_first_input = (first_input + step) * (first_input + step) + 3.0 * second_input * second_input - value;
    let change_from_second_input = first_input * first_input + 3.0 * (second_input + step) * (second_input + step) - value;
    println!("f(x,y)=x*x+3*y*y; x={first_input}, y={second_input}, результат={value}");
    println!(
        "Меняем только x на {step}: изменение={change_from_first_input:.6}, оценка={:.6}",
        first_partial_derivative * step
    );
    println!(
        "Меняем только y на {step}: изменение={change_from_second_input:.6}, оценка={:.6}",
        second_partial_derivative * step
    );
    assert!(change_from_first_input > 0.0);
    assert!(change_from_second_input < 0.0);
    assert!(compare_2_floats_for_approximate_equality(
        change_from_first_input,
        first_partial_derivative * step,
        2e-6
    ));
    assert!(compare_2_floats_for_approximate_equality(
        change_from_second_input,
        second_partial_derivative * step,
        4e-6
    ));
}

// Чему учит этот урок:
// Учимся менять один вход при неизменном втором и сравнивать реальное изменение с оценкой по
// частной производной.
// На числах видим, почему увеличение одного входа повышает ответ, а другого — понижает.
