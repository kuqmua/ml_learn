use l265_61_global_gradient_clipping::clip_global;
fn main() {
    let mut gradients = vec![vec![3., 0.], vec![4.]];
    println!("Градиенты двух тензоров {gradients:?}");
    let (global_gradient_norm, gradient_multiplier) = clip_global(&mut gradients, 2.5);
    println!("Общая норма {global_gradient_norm}, множитель {gradient_multiplier}, результат {gradients:?}");
    assert_eq!(gradients, [vec![1.5, 0.], vec![2.]]);
    println!("Покоординатный предел 2.5 дал бы [2.5, 0, 2.5] с нормой {:.3}", 2.5_f64.hypot(2.5));
}
