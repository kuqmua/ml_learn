// Урок 17.2. Сохранение близких долей классов в разных группах данных.
// Зачем здесь эта тема: При редком классе случайный блок может остаться без его примеров и исказить
//   метрику.
// Почему код устроен так: Распределяем метки по блокам так, чтобы доли классов были близки к
//   исходным.
// Представь: Если положительных случаев мало, распределяем их по блокам, чтобы один блок не
//   оказался пустым.
//
// Если разложить упорядоченные по классу данные подряд, в одной части может оказаться
// только положительный класс, в другой — только отрицательный. Стратификация смешивает классы.

fn main() {
    let positive_examples: [i32; 4] = [1, 3, 5, 7];
    let positive_only_group1: [i32; 4] = positive_examples;
    let negative_examples: [i32; 4] = [0, 2, 4, 6];
    let negative_only_group2: [i32; 4] = negative_examples;
    let balanced_group1: [i32; 4] = [positive_examples[0], positive_examples[1], negative_examples[0], negative_examples[1]];
    let balanced_group2: [i32; 4] = [positive_examples[2], positive_examples[3], negative_examples[2], negative_examples[3]];
    for (description, group1, group2, expected_positive) in [
        ("разбиение подряд", positive_only_group1, negative_only_group2, [4, 0]),
        ("стратификация", balanced_group1, balanced_group2, [2, 2]),
    ] {
        let counts: [usize; 2] = [
            group1.iter().filter(|&&value| value % 2 == 1).count(),
            group2.iter().filter(|&&value| value % 2 == 1).count(),
        ];
        assert_eq!(counts, expected_positive);
        println!("{description}: группы {group1:?} и {group2:?}; положительных {}/4 и {}/4", counts[0], counts[1]);
    }
}

// Чему учит этот урок:
// Учимся распределять примеры так, чтобы в проверочных группах сохранялись оба класса.
// Сравниваем разбиение, разделившее классы полностью, с группами, в которых их доли одинаковы.
