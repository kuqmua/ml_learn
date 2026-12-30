// Урок 16.3. Кодирование категории: среднее предыдущих ответов без ответа текущей строки.
// Зачем здесь эта тема: Среднее меток категории полезно как признак, но собственная метка строки
//   дала бы утечку.
// Почему код устроен так: Для текущей строки используем только ранее доступные строки и начальное
//   сглаживание.
// Представь: Для строки с категорией A и меткой 1 нельзя считать среднее A с учётом этой самой
//   единицы.
// Метка текущей строки не попадает в её закодированный признак.

use l092_16_encode_categories_as_average_previous_targets_with_prior_weight::encode_from_previous_targets;

fn main() {
    let categories: [&str; 5] = ["A", "B", "A", "A", "B"];
    let targets: [f64; 5] = [1.0, 0.0, 0.0, 1.0, 1.0];
    let initial_target_average = 0.5;
    let initial_average_weight = 2.0;
    let category_averages = encode_from_previous_targets(&categories, &targets, initial_target_average, initial_average_weight).unwrap();
    assert_eq!(category_averages, [0.5, 0.5, 2.0 / 3.0, 0.5, 1.0 / 3.0]);

    println!("Категории {categories:?}, средние по предыдущим ответам {category_averages:?}");
    let mut changed = targets;
    changed[2] = 1.0;
    let updated = encode_from_previous_targets(&categories, &changed, initial_target_average, initial_average_weight).unwrap();
    assert_eq!(updated[..3], category_averages[..3]);
    assert_eq!(updated[3], 0.75);
    assert_eq!(updated[4], category_averages[4]);
    println!("Изменили третью метку: {updated:?}. Меняется только следующая A.");
}

// Чему учит этот урок:
// Учимся заменять категорию средним ответом по её предыдущим появлениям с добавлением исходной
// оценки.
// Текущий ответ не должен участвовать в вычислении собственного признака: это защищает от утечки
// ответа.
