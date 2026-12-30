// Урок 091. Получать ответ дерева, используя общую пороговую проверку на каждом уровне.
// Комбинация результатов проверок выбирает конечное значение из списка листьев.

use l091_16_predict_tree_output_by_choosing_leaf_with_shared_threshold_tests::ObliviousTree;

fn main() {
    let tree: ObliviousTree = ObliviousTree {
        splits: vec![(0, 0.5), (1, 0.5)],
        leaves: vec![0.0, 1.0, 2.0, 3.0],
    };

    let inputs = [[0.0, 0.0], [0.0, 1.0], [1.0, 0.0], [1.0, 1.0]];
    let outputs = inputs.map(|input| tree.predict_from_tree(&input).unwrap());
    println!("Входы={inputs:?}; значения листьев={outputs:?}");
    assert_eq!(outputs, [0.0, 1.0, 2.0, 3.0]);
    assert_eq!(tree.predict_from_tree(&[0.5, 1.0]), Ok(1.0));
}

// Чему учит этот урок:
// Учимся получать ответ дерева, используя общую пороговую проверку на каждом уровне.
// Комбинация результатов проверок выбирает конечное значение из списка листьев.
