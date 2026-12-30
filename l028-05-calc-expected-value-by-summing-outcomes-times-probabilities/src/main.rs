// Урок 028. Получать ожидаемый результат как сумму исходов, умноженных на их вероятности.
// Для равновероятных граней кубика это среднее 3.5, а не обязательный результат одного броска.

fn main() {
    let outcomes: [f64; 6] = [1.0, 2.0, 3.0, 4.0, 5.0, 6.0];
    assert!(!outcomes.is_empty(), "для среднего нужен хотя бы один исход");
    let probability: f64 = 1.0 / outcomes.len() as f64;
    let mut expected = 0.0;
    for outcome in outcomes {
        let contribution = outcome * probability;
        expected += contribution;
        println!("Грань {outcome}: вклад {contribution:.4}, накоплено {expected:.4}");
    }

    // У всех граней один вес 1/6, поэтому его можно вынести за скобки.
    let mean = outcomes.iter().sum::<f64>() / outcomes.len() as f64;
    assert!((expected - mean).abs() < 1e-12);
    println!("Исходы={outcomes:?}; среднее многих бросков={expected}");
    assert_eq!(mean, 3.5);
    assert!(!outcomes.contains(&expected));
    println!("Ожидаемое среднее не обязано быть возможным исходом одного броска.");
}

// Чему учит этот урок:
// Учимся получать ожидаемый результат как сумму исходов, умноженных на их вероятности.
// Для равновероятных граней кубика это среднее 3.5, а не обязательный результат одного броска.
