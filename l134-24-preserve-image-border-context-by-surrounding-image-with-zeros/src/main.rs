// Урок 134. Помещать изображение внутрь большей таблицы с нулевой рамкой.
// Дополнение позволяет применять фильтр у границ, где иначе не хватает соседних пикселей.

fn main() {
    let image: [[i32; 3]; 3] = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
    let mut image_with_zero_border: [[i32; 5]; 5] = [[0; 5]; 5];
    for first_dimension_index in 0..3 {
        for second_dimension_index in 0..3 {
            image_with_zero_border[first_dimension_index + 1][second_dimension_index + 1] = image[first_dimension_index][second_dimension_index];
        }
    }

    println!("До={image:?}; с рамкой={image_with_zero_border:?}");
    assert_eq!(image_with_zero_border[0], [0; 5]);
    assert_eq!(image_with_zero_border[1][1], image[0][0]);
    let windows_without = (image.len() - 3 + 1).pow(2);
    let windows_with = (image_with_zero_border.len() - 3 + 1).pow(2);
    println!("Положений фильтра 3x3: без рамки={windows_without}, с рамкой={windows_with}");
    assert!(windows_with > windows_without);
}

// Чему учит этот урок:
// Учимся помещать изображение внутрь большей таблицы с нулевой рамкой.
// Дополнение позволяет применять фильтр у границ, где иначе не хватает соседних пикселей.
