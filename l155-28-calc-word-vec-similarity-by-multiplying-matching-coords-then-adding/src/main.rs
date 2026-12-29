// Урок 155. Сравнивать заданные представления слов суммой произведений координат.
// Результат зависит и от направлений, и от длин векторов; смысловое сходство определяется
// качеством самих представлений.

use l001_01_multiply_matching_coords_then_add_results::dot_product;

fn main() {
    let word_first_vector: [f64; 3] = [0.8, 0.2, 0.1];
    let word_second_vector: [f64; 3] = [0.7, 0.3, 0.4];
    let same = dot_product(&word_first_vector, &word_first_vector).unwrap();
    let opposite = dot_product(&word_first_vector, &word_first_vector.map(|coordinate| -coordinate)).unwrap();
    let similar = dot_product(&word_first_vector, &word_second_vector).unwrap();
    println!("С собой={same}, с похожим вектором={similar}, с противоположным={opposite}");
    assert!(similar > 0.0 && opposite < 0.0);
}

// Чему учит этот урок:
// Учимся сравнивать заданные представления слов суммой произведений координат.
// Результат зависит и от направлений, и от длин векторов; смысловое сходство определяется
// качеством самих представлений.
