// Урок 26.4. Остаточный и отдельный выходы блока: прибавление преобразования ко входу и передача его отдельно.
// Зачем здесь эта тема: Глубокая цепочка причинных блоков должна сохранять вход и передавать
//   промежуточные признаки к выходу.
// Почему код устроен так: Разделяем прибавление входа для следующего блока и skip для итоговой суммы.
// Представь: Прибавление входа сохраняет путь для следующего блока, а skip отправляет часть сигнала сразу к
//   общему выходу.
// Прибавление входа переносит состояние через слои, skip собирает вклады для выхода.

use lesson_float_comparison::check_f64_eq_1e_minus_12;

/// Остаточная и пропускная связи: возвращаем (input + tanh(input·transform), tanh(input·transform)).

fn residual_and_skip_outputs(input: f64, transform: f64) -> (f64, f64) {
    let correction = calculate_tanh(input * transform);
    (input + correction, correction)
}
fn main() {
    let initial = 0.5;
    let mut state = initial;
    let mut skip_sum = 0.0;
    let mut without_residual = initial;
    for (index, transform) in [0.2, -0.4, 0.8].into_iter().enumerate() {
        let (next, correction) = residual_and_skip_outputs(state, transform);
        // Без остаточной связи следующий слой получает только результат преобразования.
        // Он уже работает с другим входом, поэтому пересчитываем поправку отдельно.
        without_residual = calculate_tanh(without_residual * transform);
        skip_sum += correction;
        println!(
            "Слой {}: {state:.5} + ({correction:.5}) = {next:.5}, сумма поправок {skip_sum:.5}, без остаточной связи {without_residual:.5}",
            index + 1
        );
        state = next;
        assert!(check_f64_eq_1e_minus_12(state, initial + skip_sum));
    }
}

/// tanh сохраняет знак, равен 0 при нулевом входе и насыщается к −1 или 1.
fn calculate_tanh(input: f64) -> f64 {
    input.tanh()
}

// Чему учит этот урок:
// Учимся передавать дальше вход с добавленной поправкой и отдельно накапливать сами поправки.
// Проверяем связь конечного состояния с исходным значением и суммой преобразований всех шагов.
