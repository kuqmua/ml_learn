// Урок 137. Соединять нулевую рамку, проход фильтра и уменьшение карты выбором локальных максимумов.
// Прослеживаем размеры 5×5 → 7×7 → 5×5 → 3×3 и проверяем конкретные значения промежуточного и
// конечного результатов.

fn show_grid<const SIZE: usize>(title: &str, grid: &[[f64; SIZE]; SIZE]) {
    println!("{title} ({SIZE}×{SIZE}):");
    for row in grid {
        for value in row {
            print!("{value:4}");
        }
        println!();
    }
}

fn main() {
    let image = std::array::from_fn::<_, 5, _>(|row| std::array::from_fn::<_, 5, _>(|column| (5 * row + column + 1) as f64));
    let filter = [[1., 0., 0.], [0.; 3], [0., 0., -1.]];
    let mut padded = [[0.0; 7]; 7];
    // 1. Внешние строки и столбцы остаются нулевыми.
    for row in 0..5 {
        for column in 0..5 {
            padded[row + 1][column + 1] = image[row][column];
        }
    }
    show_grid("Пиксели", &image);
    show_grid("С нулевой рамкой", &padded);

    // 2. (row, column) задаёт начало окна, (down, right) — сдвиг внутри него.
    // Ядро не переворачиваем. У него два ненулевых веса: +1 и −1.
    let mut responses = [[0.0_f64; 5]; 5];
    for row in 0..5 {
        for column in 0..5 {
            for down in 0..3 {
                for right in 0..3 {
                    responses[row][column] += padded[row + down][column + right] * filter[down][right];
                }
            }
        }
    }
    show_grid("Отклики: верхний левый угол минус нижний правый", &responses);
    assert_eq!(responses[0][0], 0.0 - 7.0);
    assert_eq!(responses[1][1], 1.0 - 13.0);

    // 3. Окно 3×3 теперь движется по откликам с шагом 1. У соседних окон
    // есть общие ячейки. Ноль не годится для старта: первое окно целиком отрицательно.
    let mut pooled = [[f64::NEG_INFINITY; 3]; 3];
    for row in 0..3 {
        for column in 0..3 {
            for down in 0..3 {
                for right in 0..3 {
                    pooled[row][column] = pooled[row][column].max(responses[row + down][column + right]);
                }
            }
        }
    }
    show_grid("Максимумы девяти окон", &pooled);
    assert_eq!(pooled, [[-7., -8., 9.], [-12., -12., 14.], [17., 18., 19.]]);
}

// Чему учит этот урок:
// Учимся соединять нулевую рамку, проход фильтра и уменьшение карты выбором локальных максимумов.
// Прослеживаем размеры 5×5 → 7×7 → 5×5 → 3×3 и проверяем конкретные значения промежуточного и
// конечного результатов.
