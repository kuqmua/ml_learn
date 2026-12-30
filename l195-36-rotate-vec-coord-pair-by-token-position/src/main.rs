// Урок 195. Поворачиваем пары чисел, чтобы сравнение запроса и ключа учитывало их места в тексте.
// Угол поворота равен номеру места, умноженному на заданный шаг угла в радианах.
// cos задаёт вклад прежней координаты, sin — вклад другой координаты.
// Поворот сохраняет длину стрелки. Если обе стрелки повернуть на одинаковый угол,
// сумма произведений соответствующих координат не изменится.
// Если углы разные, результат сравнения может измениться.

use lesson_float_comparison::check_f64_eq_1e_minus_12;

/// Умножаем первое число на первое, второе на второе и так далее, затем складываем результаты.
use l195_36_rotate_vec_coord_pair_by_token_position::rotate_coordinate_pair;

fn dot_product(value1: [f64; 2], value2: [f64; 2]) -> f64 {
    value1[0] * value2[0] + value1[1] * value2[1]
}
fn main() {
    let query_vector: [f64; 2] = [1.0, 0.0];
    let key_vector: [f64; 2] = [1.0, 0.0];
    let query_key_match_after_equal_position_rotation: f64 =
        dot_product(rotate_coordinate_pair(query_vector, 3, 0.2), rotate_coordinate_pair(key_vector, 3, 0.2));

    assert!(check_f64_eq_1e_minus_12(query_key_match_after_equal_position_rotation, 1.0));
    println!("Скалярное произведение после одинакового поворота {query_key_match_after_equal_position_rotation:.4}");
    for (query_position, key_position) in [(3, 8), (13, 18)] {
        let query = rotate_coordinate_pair(query_vector, query_position, 0.2);
        let key = rotate_coordinate_pair(key_vector, key_position, 0.2);
        let similarity = dot_product(query, key);
        println!("Позиции {query_position} и {key_position}: разность углов 5 × 0.2 = 1 рад, совпадение {similarity:.4}");
        assert!(check_f64_eq_1e_minus_12(similarity, 1.0_f64.cos()));
    }
}

// Чему учит этот урок:
// Учимся учитывать позицию поворотом пары координат запроса и ключа.
// Проверяем сохранение их совпадения при одинаковом повороте и изменение оценки при разных
// позициях.
