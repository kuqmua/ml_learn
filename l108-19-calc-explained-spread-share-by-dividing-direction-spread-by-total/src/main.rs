// Урок 19.4. Сохранённая доля разброса: деление разброса вдоль выбранного направления на общий.
// Зачем здесь эта тема: Уменьшение размерности теряет часть разброса; нужно измерять, сколько
//   сохранилось.
// Почему код устроен так: Делим дисперсию выбранной оси на сумму дисперсий всех осей.
// Представь: Если первая ось объясняет 90% разброса, проекция на неё сохраняет большую часть
//   различий между точками.
//
// Доля первой оси равна её дисперсии, делённой на общую дисперсию.
// Она лежит от 0 до 1; при нулевой общей дисперсии долю определить нельзя.

fn main() {
    let cases: [(&str, [f64; 2], Option<f64>); 5] = [
        ("первая ось сохраняет почти всё", [9.0, 1.0], Some(0.9)),
        ("оси равноправны", [5.0, 5.0], Some(0.5)),
        ("первая ось ничего не сохраняет", [0.0, 4.0], Some(0.0)),
        ("изменчивости нет", [0.0, 0.0], None),
        ("сумма не помещается в f64, но доля определена", [1e308, 1e308], Some(0.5)),
    ];
    for (description, variances_along_principal_axes, expected) in cases {
        assert!(
            variances_along_principal_axes.iter().all(|&value| value.is_finite() && value >= 0.0),
            "дисперсия должна быть конечной и неотрицательной"
        );
        let [first, second] = variances_along_principal_axes;
        let scale = first.max(second);
        let variance_share_explained_by_axis1: Option<f64> = if scale == 0.0 {
            None
        } else {
            // Делим числитель и знаменатель на одно число. Теперь сумма не больше 2.
            Some((first / scale) / (first / scale + second / scale))
        };
        match expected {
            Some(share) => assert!((variance_share_explained_by_axis1.unwrap() - share).abs() < 1e-12),
            None => assert!(variance_share_explained_by_axis1.is_none()),
        }

        match variance_share_explained_by_axis1 {
            Some(share) => println!("{description}: [{first:?}, {second:?}] → доля первой оси {share:.2} ({:.0}%)", 100.0 * share),
            None => println!("{description}: [0, 0] → доля не определена (0 / 0)"),
        }
    }
}

// Чему учит этот урок:
// Учимся делить разброс вдоль выбранной оси на общий разброс.
// Так оцениваем долю сохранённой изменчивости; при отсутствии разброса возвращаем None.
