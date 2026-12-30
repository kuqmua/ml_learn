// Урок 083. Измерять ошибки реально построенных деревьев разной глубины на обучении и проверке.
// Проверяем, что запоминание испорченной обучающей метки улучшает обучение, но ухудшает ответы на
// новых точках.

fn main() {
    #[derive(Debug)]
    enum Tree {
        Leaf(bool),
        Split(f64, Box<Tree>, Box<Tree>),
    }
    fn fit(data: &[(f64, bool)], depth: usize) -> Tree {
        let positives = data.iter().filter(|example| example.1).count();
        let majority = positives * 2 >= data.len();
        if depth == 0 || positives == 0 || positives == data.len() {
            return Tree::Leaf(majority);
        }
        let mut sorted = data.to_vec();
        sorted.sort_by(|left, right| left.0.total_cmp(&right.0));
        let mixing = |rows: &[(f64, bool)]| {
            let positive_share = rows.iter().filter(|example| example.1).count() as f64 / rows.len() as f64;
            rows.len() as f64 * 2.0 * positive_share * (1.0 - positive_share)
        };
        let best_split_index = (1..sorted.len())
            // Одинаковое значение признака нельзя отправить в разные ветви одним порогом.
            .filter(|&cut| sorted[cut - 1].0 < sorted[cut].0)
            .min_by(|&first_cut, &second_cut| {
                (mixing(&sorted[..first_cut]) + mixing(&sorted[first_cut..])).total_cmp(&(mixing(&sorted[..second_cut]) + mixing(&sorted[second_cut..])))
            });
        let Some(best_split_index) = best_split_index else {
            return Tree::Leaf(majority);
        };
        Tree::Split(
            (sorted[best_split_index - 1].0 + sorted[best_split_index].0) / 2.0,
            Box::new(fit(&sorted[..best_split_index], depth - 1)),
            Box::new(fit(&sorted[best_split_index..], depth - 1)),
        )
    }
    fn predict(tree: &Tree, feature: f64) -> bool {
        match tree {
            Tree::Leaf(prediction) => *prediction,
            Tree::Split(threshold, left, right) => predict(if feature < *threshold { left } else { right }, feature),
        }
    }
    // Основное правило: x >= 2. Но у точки 3 намеренно испорчена обучающая метка.
    let identical_features = [(1.0, false), (1.0, true), (1.0, false)];
    assert!(matches!(fit(&identical_features, 2), Tree::Leaf(false)));
    let training = [(0.0, false), (1.0, false), (2.0, true), (3.0, false), (4.0, true), (5.0, true)];
    let validation = [(0.2, false), (1.2, false), (2.2, true), (2.8, true), (3.2, true), (4.2, true)];
    let mut errors = Vec::new();
    for depth in [0, 1, 4] {
        let tree = fit(&training, depth);
        let error = |rows: &[(f64, bool)]| rows.iter().filter(|&&(feature, label)| predict(&tree, feature) != label).count() as f64 / rows.len() as f64;
        let train_error = error(&training);
        let validation_error = error(&validation);
        println!("Глубина={depth}: ошибка обучения={train_error:.3}, проверки={validation_error:.3}");
        errors.push((train_error, validation_error));
    }
    assert_eq!(errors[2].0, 0.0);
    assert!(errors[2].1 > errors[1].1);
    println!("Глубокое дерево запомнило испорченную метку: обучение улучшилось, новые ответы ухудшились.");
}

// Чему учит этот урок:
// Учимся измерять ошибки реально построенных деревьев разной глубины на обучении и проверке.
// Проверяем, что запоминание испорченной обучающей метки улучшает обучение, но ухудшает ответы на
// новых точках.
