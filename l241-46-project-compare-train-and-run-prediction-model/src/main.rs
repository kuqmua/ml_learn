// Урок 241. Проходить путь от разделения данных и подбора прямой до оценки и нового прогноза.
// Считаем ошибки постоянного ответа и модели на проверочной части, затем ошибку модели на
// отдельном тесте.

use l030_06_calc_mean_by_summing_values_and_dividing_by_count::calc_mean_by_summing_values_and_dividing_by_count;
use l051_09_calc_mean_absolute_error_by_summing_absolute_errors_and_dividing_by_count::calc_mean_absolute_error_by_summing_absolute_errors_and_dividing_by_count;

#[derive(Clone, Copy, Debug, PartialEq)]
struct Line {
    weight: f64,
    bias: f64,
}

impl Line {
    fn predict(&self, feature: f64) -> f64 {
        self.weight * feature + self.bias
    }

    fn mean_absolute_error(&self, examples: &[(f64, f64)]) -> f64 {
        let targets: Vec<_> = examples.iter().map(|&(_, target)| target).collect();
        let predictions: Vec<_> = examples.iter().map(|&(feature, _)| self.predict(feature)).collect();
        calc_mean_absolute_error_by_summing_absolute_errors_and_dividing_by_count(&targets, &predictions).unwrap()
    }
}

// Обе модели получают только train. Прямая минимизирует сумму квадратов ошибок.
fn fit_candidates(training: &[(f64, f64)]) -> (Line, Line) {
    let (features, targets): (Vec<_>, Vec<_>) = training.iter().copied().unzip();
    let feature_mean = calc_mean_by_summing_values_and_dividing_by_count(&features).unwrap();
    let target_mean = calc_mean_by_summing_values_and_dividing_by_count(&targets).unwrap();
    let baseline = Line {
        weight: 0.0,
        bias: target_mean,
    };
    let mut cross_sum = 0.0;
    let mut squared_sum = 0.0;
    for &(feature, target) in training {
        let deviation = feature - feature_mean;
        cross_sum += deviation * (target - target_mean);
        squared_sum += deviation * deviation;
    }
    // При одинаковых признаках наклон по данным определить нельзя.
    if squared_sum == 0.0 {
        return (baseline, baseline);
    }
    let weight = cross_sum / squared_sum;
    (
        baseline,
        Line {
            weight,
            bias: target_mean - weight * feature_mean,
        },
    )
}

fn select_model(baseline: Line, fitted: Line, validation: &[(f64, f64)]) -> Line {
    let baseline_error = baseline.mean_absolute_error(validation);
    let fitted_error = fitted.mean_absolute_error(validation);
    println!("MAE на validation для среднего {baseline_error}, для прямой {fitted_error}");
    if fitted_error < baseline_error { fitted } else { baseline }
}

fn main() {
    const EXAMPLE_DATA: [(f64, f64); 10] = [
        (0.0, 1.0),
        (1.0, 3.0),
        (2.0, 5.0),
        (3.0, 7.0),
        (4.0, 9.0),
        (5.0, 11.0),
        (6.0, 13.0),
        (7.0, 15.0),
        (8.0, 17.0),
        (9.0, 19.0),
    ];

    let training = &EXAMPLE_DATA[..6];
    let validation = &EXAMPLE_DATA[6..8];
    let test = &EXAMPLE_DATA[8..];
    let (baseline, fitted) = fit_candidates(training);
    let selected = select_model(baseline, fitted, validation);
    let final_error = selected.mean_absolute_error(test);
    println!("Выбрана модель {selected:?}, итоговая MAE на test {final_error}");
    println!("Прогноз для нового входа 10 → {}", selected.predict(10.0));
}

#[test]
fn validation_can_favor_either_model() {
    let (baseline, fitted) = fit_candidates(&[(0.0, 1.0), (1.0, 3.0)]);
    assert_eq!(select_model(baseline, fitted, &[(2.0, 2.0)]), baseline);
    assert_eq!(select_model(baseline, fitted, &[(2.0, 5.0)]), fitted);
    assert_eq!(fitted.predict(10.0), 21.0);
}

#[test]
fn constant_feature_falls_back_to_mean() {
    let (baseline, fitted) = fit_candidates(&[(2.0, 1.0), (2.0, 3.0)]);
    assert_eq!(fitted, baseline);
    assert_eq!(fitted.predict(5.0), 2.0);
}
