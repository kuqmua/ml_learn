//! Зависит ли ответ от пояснения
fn main() {
    let continue_trace = |subtotal| subtotal + 4;
    let recompute = |_subtotal: i32| [2, 3, 4].iter().sum::<i32>();
    let inputs = [5, 6, 4];
    let dependent = inputs.map(continue_trace);
    let independent = inputs.map(recompute);
    println!("Продолжить {dependent:?}, пересчитать {independent:?}");
    assert_eq!(dependent, [9, 10, 8]);
    assert_eq!(independent, [9, 9, 9]);
}
