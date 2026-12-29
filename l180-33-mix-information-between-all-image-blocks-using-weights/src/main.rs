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
    let image: [[f64; 6]; 6] = std::array::from_fn(|r| std::array::from_fn(|c| (6 * r + c + 1) as f64));
    let image_patch_representations: [[f64; 3]; 4] = extract_square_patches(&image, 3)
        .unwrap()
        .iter()
        .map(|patch| {
            let total = patch.iter().sum::<f64>();
            std::array::from_fn(|row| patch[3 * row..3 * row + 3].iter().sum::<f64>() / total)
        })
        .collect::<Vec<_>>()
        .try_into()
        .expect("четыре патча 3×3");
    let patch1_representation = image_patch_representations[0];
    let weights: [f64; 4] = softmax_probabilities(&std::array::from_fn::<f64, 4, _>(|index| {
        let patch_key_vector = image_patch_representations[index];
        patch1_representation.iter().zip(patch_key_vector).map(|(q, k)| q * k).sum()
    }));
    assert!(weights[3] > 0.0);

    let mut context = [0.0; 3];
    for (patch, weight) in image_patch_representations.iter().zip(weights) {
        context[0] += weight * patch[0];
        context[1] += weight * patch[1];
        context[2] += weight * patch[2];
    }
    println!("Представления участков={image_patch_representations:?}; веса={weights:?}; контекст первого={context:?}");
    assert!(context[0] > 0.0 && context[1] > 0.0);
    assert!(check_f64_eq_1e_minus_12(context.iter().sum::<f64>(), 1.0));
}

// Чему учит этот урок:
// Учимся вычислять веса внимания между участками изображения и собирать из них контекст первого
// участка.
// Проверяем, что в общий вектор действительно входят значения разных участков.
