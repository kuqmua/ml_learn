// Урок 181. Собирать общий вектор изображения взвешенной суммой представлений его участков.
// По координатам этого вектора принимаем простое решение о классе, связывая внимание с итоговым
// ответом.

fn softmax_probabilities(values: &[f64; 3]) -> [f64; 3] {
    let maximum_value: f64 = values.iter().copied().fold(f64::NEG_INFINITY, f64::max);
    let exponential_values: [f64; 3] = std::array::from_fn(|index| (values[index] - maximum_value).exp());
    let sum_of_exponential_values: f64 = exponential_values.iter().sum();
    exponential_values.map(|patch_value| patch_value / sum_of_exponential_values)
}
fn main() {
    let image_input_representations: [[f64; 3]; 3] = [[1.0, 0.0, 0.5], [0.0, 1.0, 0.5], [1.0, 1.0, 0.5]];
    let weights: [f64; 3] = softmax_probabilities(&std::array::from_fn::<f64, 3, _>(|index| {
        let image_input_representation = image_input_representations[index];
        image_input_representations[0][0] * image_input_representation[0]
            + image_input_representations[0][1] * image_input_representation[1]
            + image_input_representations[0][2] * image_input_representation[2]
    }));
    let image_classification_summary: [f64; 3] =
        image_input_representations
            .iter()
            .zip(&weights)
            .fold([0.0; 3], |mut weighted_coordinate_sums, (patch_value, &weight)| {
                weighted_coordinate_sums[0] += weight * patch_value[0];
                weighted_coordinate_sums[1] += weight * patch_value[1];
                weighted_coordinate_sums[2] += weight * patch_value[2];
                weighted_coordinate_sums
            });
    let class = u8::from(image_classification_summary[0] > image_classification_summary[1]);
    println!("Доли участков={weights:?}; общий вектор={image_classification_summary:?}; выбранный класс={class}");
    assert_eq!(class, 1);
    // Одинаковый набор яркостей, но светлый участок меняет место.
    // При равных весах обычное среднее не различает верх и низ.
    for brightness in [[1., 0.], [0., 1.]] {
        let mean = (brightness[0] + brightness[1]) / 2.;
        let position_weights = [0.75, 0.25];
        let weighted = brightness.iter().zip(position_weights).map(|(value, weight)| value * weight).sum::<f64>();
        println!("Яркости [верх, низ] {brightness:?}, среднее {mean}, с фиксированными весами мест {weighted}");
        assert_eq!(mean, 0.5);
        assert_eq!(weighted > 0.5, brightness[0] == 1.);
    }
}

// Чему учит этот урок:
// Учимся собирать общий вектор изображения взвешенной суммой представлений его участков.
// По координатам этого вектора принимаем простое решение о классе, связывая внимание с итоговым
// ответом.
