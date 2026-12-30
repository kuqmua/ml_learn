// Урок 113. Хранить вычисления в графе и проходить его в обратном порядке для получения производных.
// Соединяем примеры 110–112: один вход дважды участвует в произведении, его квадрат дважды входит в сумму.

use lesson_float_comparison::check_f64_eq_1e_minus_8;

// Индекс родителя всегда меньше индекса узла, который использует его значение.
#[derive(Clone, Copy)]
enum Operation {
    Input(f64),
    Add(usize, usize),
    Mul(usize, usize),
    Tanh(usize),
}

struct Node {
    operation: Operation,
    value: f64,
    gradient: f64, // Производная конечного выхода по значению этого узла.
}

// 1 − tanh²(t) = 4q / (1 + q)², где q = exp(−2|t|).
// При t = 32 значение tanh уже округлится до 1, но q ещё отличимо от нуля.
fn tanh_slope(argument: f64) -> f64 {
    let decay = (-2.0 * argument.abs()).exp();
    4.0 * decay / ((1.0 + decay) * (1.0 + decay))
}

fn evaluate(input: f64) -> Vec<Node> {
    use Operation::*;
    let operations = [
        Input(input), // 0: x
        Mul(0, 0),    // 1: x²
        Add(1, 1),    // 2: x² + x²
        Tanh(2),      // 3: выход
    ];
    let mut nodes: Vec<Node> = Vec::new();
    for operation in operations {
        let value = match operation {
            Input(value) => value,
            Mul(left, right) => nodes[left].value * nodes[right].value,
            Add(left, right) => nodes[left].value + nodes[right].value,
            Tanh(parent) => nodes[parent].value.tanh(),
        };
        nodes.push(Node {
            operation,
            value,
            gradient: 0.0,
        });
    }

    // Производная выхода по самому себе равна 1. Идём от выхода к входу:
    // когда доходим до узла, все использовавшие его ветви уже передали свои вклады.
    nodes.last_mut().unwrap().gradient = 1.0;
    for index in (0..nodes.len()).rev() {
        let incoming = nodes[index].gradient;
        match nodes[index].operation {
            Input(_) => {}
            Add(left, right) => {
                // Даже если left == right, это два пути. Присваивание вместо += потеряло бы один.
                nodes[left].gradient += incoming;
                nodes[right].gradient += incoming;
            }
            Mul(left, right) => {
                nodes[left].gradient += incoming * nodes[right].value;
                nodes[right].gradient += incoming * nodes[left].value;
            }
            Tanh(parent) => nodes[parent].gradient += incoming * tanh_slope(nodes[parent].value),
        }
    }
    nodes
}

fn main() {
    for input in [0.5, 2.0, -2.0, 4.0] {
        let nodes = evaluate(input);
        println!("Вход {input}. Обратный проход от выхода к x:");
        for (name, node) in ["x", "x²", "x² + x²", "tanh(2x²)"].iter().zip(&nodes).rev() {
            println!("  {name}: значение {:.8}, производная {:.8e}", node.value, node.gradient);
        }

        let actual = nodes[0].gradient;
        let function = |point: f64| (2.0 * point * point).tanh();
        let step = 0.00001;
        let numerical = (function(input + step) - function(input - step)) / (2.0 * step);
        println!("Проверка центральной разностью: {numerical:.8e}");
        if input == 4.0 {
            // Обе пробы округлились до 1. Абсолютный допуск 1e−8 здесь принял бы даже ноль.
            println!("Разность потеряла наклон. Сравним с 4x × 4exp(−64) при x = 4.");
            let expected = 64.0 * (-64.0_f64).exp();
            assert!((actual / expected - 1.0).abs() < 1e-12);
        } else {
            assert!(check_f64_eq_1e_minus_8(actual, numerical));
        }
    }
}

// Чему учит этот урок:
// Сохраняем значения прямого прохода и суммируем производные по всем путям обратного прохода.
// В насыщении проверяем, хватает ли точности для сравнения почти одинаковых значений.
