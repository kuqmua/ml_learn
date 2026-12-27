//! Наглядная замена хеш-таблицы Engram прямым поиском биграммы.
//! Сходство уже нормировано. Для изображений добавка отключена.
pub fn recall(previous_tokens: &[usize], similarity: f64, is_image: bool) -> f64 {
    if is_image {
        return 0.;
    }
    let value = match previous_tokens {
        [.., 7, 9] => 2.,
        [.., 9, 7] => -1.,
        _ => 0.,
    };
    let signed_root = similarity.abs().sqrt().copysign(similarity);
    let recall_multiplier = 1. / (1. + (-signed_root).exp());
    recall_multiplier * value
}
#[test]
fn lookup_depends_on_order_and_modality() {
    assert_eq!(recall(&[7, 9], 0., false), 1.);
    assert_eq!(recall(&[9, 7], 0., false), -0.5);
    assert_eq!(recall(&[7, 9], 0., true), 0.);
}
