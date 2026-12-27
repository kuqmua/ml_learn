// Урок 057. Оценивать прогноз класса через минус логарифм вероятности правильного ответа.
// Уверенный неверный прогноз получает большую ошибку, чем неуверенный или верный.

use lesson_float_comparison::check_f64_eq_1e_minus_10;

fn main() {
    let cases: [(&str, f64, f64); 4] = [
        ("верный уверенный прогноз", 1.0, 0.9),
        ("неуверенный прогноз", 1.0, 0.5),
        ("неверный уверенный прогноз", 1.0, 0.1),
        ("отрицательный класс предсказан верно", 0.0, 0.1),
    ];
    let mut negative_log_correct_class_probabilities: [f64; 4] = [0.0; 4];
    for (cases_index, (description, expected_output, probability)) in cases.into_iter().enumerate() {
        assert!(expected_output == 0.0 || expected_output == 1.0);
        assert!(probability > 0.0 && probability < 1.0);
        let probability_assigned_to_correct_class: f64 = if expected_output == 1.0 { probability } else { 1.0 - probability };
        let loss = -probability_assigned_to_correct_class.ln();
        negative_log_correct_class_probabilities[cases_index] = loss;
        println!("{description}, вероятность верного класса {probability_assigned_to_correct_class:.2} → потеря {loss:.4}");
    }
    assert!(negative_log_correct_class_probabilities[0] < negative_log_correct_class_probabilities[1]);
    assert!(negative_log_correct_class_probabilities[1] < negative_log_correct_class_probabilities[2]);
    assert!(check_f64_eq_1e_minus_10(
        negative_log_correct_class_probabilities[0],
        negative_log_correct_class_probabilities[3]
    ));
}

// Чему учит этот урок:
// Учимся оценивать прогноз класса через минус логарифм вероятности правильного ответа.
// Уверенный неверный прогноз получает большую ошибку, чем неуверенный или верный.
