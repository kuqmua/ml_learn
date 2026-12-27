// Урок 110. Разбивать вычисление на промежуточные операции и выполнять их по порядку.
// Сохраняем квадрат входа и используем его дважды: такие зависимости нужны для дальнейшего
// вычисления производных.

fn main() {
    let input: f64 = 2.0;
    let square = input * input;
    let output = square + square;
    println!("Вход={input}; шаг 1: x*x={square}; шаг 2: квадрат+квадрат={output}");
    assert_eq!(output, 8.0);
    let changed_input = 3.0;
    let changed_square = changed_input * changed_input;
    let changed_output = changed_square + changed_square;
    println!("Изменили вход на {changed_input}: нужно пересчитать и квадрат={changed_square}, и выход={changed_output}");
    assert_eq!(changed_output, 18.0);
}

// Чему учит этот урок:
// Учимся разбивать вычисление на промежуточные операции и выполнять их по порядку.
// Сохраняем квадрат входа и используем его дважды: такие зависимости нужны для дальнейшего
// вычисления производных.
