// Урок 180. Вычислять веса внимания между участками изображения и собирать из них контекст первого
// участка.
// Проверяем, что в общий вектор действительно входят значения разных участков.

use lesson_float_comparison::check_f64_eq_1e_minus_12;

use l179_33_extract_nonoverlapping_square_patches_from_square_image::extract_square_patches;

fn softmax_probabilities(raw_model_scores: &[f64; 4]) -> [f64; 4] {
    let maximum: f64 = raw_model_scores.iter().copied().fold(f64::NEG_INFINITY, f64::max);
    let exponential_values: [f64; 4] = std::array::from_fn(|index| (raw_model_scores[index] - maximum).exp());
    let sum_of_exponential_values: f64 = exponential_values.iter().sum();
    exponential_values.map(|patch_value| patch_value / sum_of_exponential_values)
}
fn main() {
    // Сначала проверим упрощённый рисунок урока: четыре одинаковые оценки.
    let equal_weights = softmax_probabilities(&[0.; 4]);
    let example = [[1., 0., 0.], [0., 1., 0.], [0., 0., 1.], [1., 1., 1.]];
    let average: [f64; 3] = std::array::from_fn(|column| example.iter().zip(equal_weights).map(|(row, weight)| row[column] * weight).sum());
    println!("Равные веса {equal_weights:?} → контекст {average:?}");
    assert_eq!(average, [0.5; 3]);

    // Теперь вычислим оценки из самих участков картинки 6×6.
    let image: [[f64; 6]; 6] = std::array::from_fn(|row| std::array::from_fn(|column| (6 * row + column + 1) as f64));
    let mut patches = extract_square_patches(&image, 3).unwrap();
    let row_shares = |patch: &[f64]| {
        let total = patch.iter().sum::<f64>();
        std::array::from_fn(|row| patch[3 * row..3 * row + 3].iter().sum::<f64>() / total)
    };
    let image_patch_representations: [[f64; 3]; 4] = std::array::from_fn(|index| row_shares(&patches[index]));
    let attend = |patches: &[[f64; 3]; 4]| {
        let query = patches[0];
        let scores = patches.map(|key| query.iter().zip(key).map(|(left, right)| left * right).sum());
        let weights = softmax_probabilities(&scores);
        let context: [f64; 3] = std::array::from_fn(|column| patches.iter().zip(weights).map(|(row, weight)| row[column] * weight).sum());
        (weights, context)
    };
    let (weights, context) = attend(&image_patch_representations);
    for (index, row) in image_patch_representations.iter().enumerate() {
        println!("Патч {index}: доли трёх строк {row:.5?}, вес внимания {:.5}", weights[index]);
    }
    println!("Контекст первого патча {context:.5?}");
    assert!(context[0] > 0.0 && context[1] > 0.0);
    assert!(check_f64_eq_1e_minus_12(context.iter().sum::<f64>(), 1.0));
    // Запрос не трогаем. У двух других патчей вместе переставляем ключи и значения.
    let mut reordered = image_patch_representations;
    reordered.swap(1, 3);
    let (new_weights, new_context) = attend(&reordered);
    println!("После перестановки: веса {new_weights:.5?}, контекст {new_context:.5?}");
    assert!(check_f64_eq_1e_minus_12(weights[1], new_weights[3]));
    assert!(
        context
            .into_iter()
            .zip(new_context)
            .all(|(before, after)| check_f64_eq_1e_minus_12(before, after))
    );
    // Увеличим яркость нижнего правого пикселя 36 до 72, не меняя запрос.
    let mut changed = image_patch_representations;
    patches[3][8] = 72.;
    changed[3] = row_shares(&patches[3]);
    let (updated_weights, updated_context) = attend(&changed);
    println!(
        "Пиксель 36 → 72: патч 3 {:.5?}, веса {updated_weights:.5?}, контекст {updated_context:.5?}",
        changed[3]
    );
    assert!(updated_weights[3] > weights[3]);
    assert!(updated_context[2] > context[2]);
}

// Чему учит этот урок:
// Учимся вычислять веса внимания между участками изображения и собирать из них контекст первого
// участка.
// Проверяем, что в общий вектор действительно входят значения разных участков.
