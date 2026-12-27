// Урок 168. Вычислять оценку совпадения запроса с ключом через сумму произведений координат.
// Эта оценка понадобится для выбора доли информации от соответствующей позиции.

use l001_01_multiply_matching_coords_then_add_results::dot_product;

fn main() {
    let query_vector: [f64; 2] = [1.0, 0.5];
    let key_vector: [f64; 2] = [0.8, 0.2];

    let matching = dot_product(&query_vector, &key_vector).unwrap();
    let opposite = dot_product(&query_vector, &key_vector.map(|coordinate| -coordinate)).unwrap();
    println!("Оценка ключа={matching}, противоположного={opposite}");
    assert!(matching > opposite);
}

// Чему учит этот урок:
// Учимся вычислять оценку совпадения запроса с ключом через сумму произведений координат.
// Эта оценка понадобится для выбора доли информации от соответствующей позиции.
