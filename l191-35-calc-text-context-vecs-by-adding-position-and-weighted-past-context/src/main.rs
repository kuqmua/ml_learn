// Контекстные векторы текста: сложение вектора токена, позиции и прошлого контекста.

use l191_35_calc_text_context_vecs_by_adding_position_and_weighted_past_context::text_context_vectors;

fn main() {
    let identifiers = [0, 1, 2];
    let states = text_context_vectors(&identifiers);

    assert_eq!(states[0], [2., 0., 0.]);

    assert_eq!(states.as_slice(), &text_context_vectors(&[0, 1, 2, 0])[..3]);
    println!("ID {identifiers:?} → контекстные векторы {states:.4?}");
}

// Чему учит этот урок:
// Учимся получать контекстные векторы из идентификаторов с учётом позиций и прошлого.
// Проверяем, что добавление будущих токенов не меняет уже вычисленные состояния префикса.
