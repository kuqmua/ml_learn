use l283_68_preference_fine_tuning::{pair_loss, pair_probability};
// Два возможных однотокенных ответа. Разность логарифмов равна логиту.
fn log_odds(probability: f64) -> f64 {
    probability.ln() - (-probability).ln_1p()
}
fn step(policy: f64, reference: f64, beta: f64) -> f64 {
    let margin = beta * (log_odds(policy) - log_odds(reference));
    let confidence = pair_probability(margin, 0.);
    let updated = log_odds(policy) + beta * pair_probability(0., margin);
    println!(
        "Разрыв {margin:.3}, уверенность {confidence:.3}, потеря {:.3}, новый логит {updated:.3}",
        pair_loss(margin, 0.)
    );
    pair_probability(updated, 0.)
}
fn main() {
    let reference = 0.5;
    let updated = step(0.75, reference, 0.5);
    println!("Вероятность «6» 0.750 → {updated:.3}");
    assert!(updated > 0.75);
    // Политика та же, но теперь и опорная модель настолько же уверена в ответе.
    let matched = step(0.75, 0.75, 0.5);
    println!("При совпадении с опорной моделью: 0.750 → {matched:.3}");
    assert!(matched > updated);
}
#[test]
fn matching_reference_still_learns() {
    assert!(step(0.9, 0.9, 0.5) > 0.9);
}
