// Урок 058. Последовательно превращать вход в оценку прямой, затем в вероятность через сигмоиду.
// Проверяем взаимодополняемость вероятностей двух классов и значение 0.5 при нулевой оценке.

use lesson_float_comparison::check_f64_eq_1e_minus_12;

fn main() {
    let (input_weight, output_bias) = (2.0, 1.0);
    for input in [-2.0_f64, -0.5, 1.0] {
        let class_score = input_weight * input + output_bias;
        let positive_probability = 1.0 / (1.0 + (-class_score).exp());
        let negative_probability = 1.0 - positive_probability;
        println!("Вход={input} -> оценка={class_score} -> P(1)={positive_probability:.4}, P(0)={negative_probability:.4}");
        assert!(check_f64_eq_1e_minus_12(positive_probability + negative_probability, 1.0));
        if class_score == 0.0 {
            assert_eq!(positive_probability, 0.5);
        }
    }
}

// Чему учит этот урок:
// Учимся последовательно превращать вход в оценку прямой, затем в вероятность через сигмоиду.
// Проверяем взаимодополняемость вероятностей двух классов и значение 0.5 при нулевой оценке.
