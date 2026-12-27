// Урок 16.3. Кодирование категории: среднее предыдущих ответов без ответа текущей строки.
// Зачем здесь эта тема: Среднее меток категории полезно как признак, но собственная метка строки
//   дала бы утечку.
// Почему код устроен так: Для текущей строки используем только ранее доступные строки и начальное
//   сглаживание.
// Представь: Для строки с категорией A и меткой 1 нельзя считать среднее A с учётом этой самой
//   единицы.
// Метка текущей строки не попадает в её закодированный признак.

use l092_16_encode_categories_as_average_previous_targets_with_prior_weight::encode_categories_as_average_previous_targets_with_prior_weight;

fn main() {
    let categories: [&str; 5] = ["A", "B", "A", "A", "B"];
    let targets: [f64; 5] = [1.0, 0.0, 0.0, 1.0, 1.0];
    let values: [f64; 5] = encode_categories_as_average_previous_targets_with_prior_weight(&categories, &targets, 0.5, 2.0).unwrap();
    assert_eq!(values[0], 0.5);
    assert_eq!(values[1], 0.5);

    for (values_index, _value) in values.iter().enumerate() {
        let _ = &(categories[values_index]);
    }

    println!("Категории {categories:?}, код по предыдущим ответам {values:?}");
}

// Чему учит этот урок:
// Учимся заменять категорию средним ответом по её предыдущим появлениям с добавлением исходной
// оценки.
// Текущий ответ не должен участвовать в вычислении собственного признака: это защищает от утечки
// ответа.
