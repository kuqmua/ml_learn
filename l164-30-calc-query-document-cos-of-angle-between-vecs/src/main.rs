// Урок 164. Сравнивать запрос и документ по направлениям их заданных векторов.
// Нормализация по длинам позволяет одинаково оценивать совпадающие направления при разном
// масштабе.

use l006_01_multiply_matching_coords_then_add_results_and_normalize_by_both_vec_lens::cosine_similarity;

fn main() {
    let query_vector = [1., 0., 0.];
    let documents = [[2., 0., 0.], [0., 2., 0.], [3., 0., 4.]];
    let similarities = documents.map(|doc| cosine_similarity(&query_vector, &doc).unwrap());
    println!("Косинусы с запросом: {similarities:?}");
    assert_eq!(similarities, [1., 0., 0.6]);
}

// Чему учит этот урок:
// Учимся сравнивать запрос и документ по направлениям их заданных векторов.
// Нормализация по длинам позволяет одинаково оценивать совпадающие направления при разном
// масштабе.
