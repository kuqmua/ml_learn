// Урок 159. Преобразовывать среднюю логарифмическую ошибку в perplexity через экспоненту.
// Этот показатель позволяет сравнивать предсказания следующего токена на одинаковых данных и при
// одинаковом разбиении текста.

use lesson_float_comparison::check_f64_eq_1e_minus_12;

fn main() {
    for probability in [1.0_f64, 0.5, 0.25] {
        let prediction_loss = -probability.ln();
        let perplexity = prediction_loss.exp();
        println!("Вероятность правильного токена={probability}: ошибка={prediction_loss:.4}, perplexity={perplexity:.4}");
        assert!(check_f64_eq_1e_minus_12(perplexity, 1.0 / probability));
    }
    println!("При равных шансах двух вариантов perplexity равна 2; меньшая оценка лучше на тех же данных.");
    let probabilities = [0.5_f64, 0.125];
    let losses = probabilities.map(|probability| -probability.ln());
    let mean_loss = losses.iter().sum::<f64>() / losses.len() as f64;
    let perplexity = mean_loss.exp();
    println!("Вероятности {probabilities:?}: потери {losses:.4?}, средняя {mean_loss:.4}, perplexity={perplexity:.4}");
    assert!(check_f64_eq_1e_minus_12(perplexity, 4.0));
    println!("Среднее обратных вероятностей (2 + 8)/2 = 5 дало бы другой ответ.");
}

// Чему учит этот урок:
// Учимся преобразовывать среднюю логарифмическую ошибку в perplexity через экспоненту.
// Этот показатель позволяет сравнивать предсказания следующего токена на одинаковых данных и при
// одинаковом разбиении текста.
