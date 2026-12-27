use l265_61_global_gradient_clipping::clip_global;
// Первый шаг Adam после коррекции смещения моментов, состояние изначально нулевое.
fn first_adam_direction(gradient: f64) -> f64 {
    gradient / (gradient.abs() + 1e-8)
}
fn update(weight: f64, gradient: f64, learning_rate: f64, decay: f64) -> f64 {
    weight * (1. - learning_rate * decay) - learning_rate * first_adam_direction(gradient)
}
fn main() {
    let weight = 2.;
    let learning_rate = 0.1;
    let decay = 0.2;
    let mut gradients = vec![vec![6.]];
    clip_global(&mut gradients, 3.);
    let gradient = gradients[0][0];
    let coupled = weight - learning_rate * first_adam_direction(gradient + decay * weight);
    let adamw = update(weight, gradient, learning_rate, decay);
    println!(
        "Градиент данных {gradient}. L2 внутри нормировки {coupled:.3}. AdamW отдельно вычитает {:.3}, итог {adamw:.3}",
        learning_rate * decay * weight
    );
    assert!((adamw - 1.86).abs() < 1e-8);
}
#[test]
fn zero_gradient_still_decays() {
    assert_eq!(update(2., 0., 0.1, 0.2), 1.96);
}
