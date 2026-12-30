//! Одна матрица на вход и выход
fn main() {
    let mut table = [[1, 0, 1], [0, 2, 0], [1, 1, -1]];
    for scale in [2, 3] {
        table[1][1] = scale;
        let embedding = table[1];
        let state = [embedding[0] + 1, embedding[1], 1];
        let logits = table.map(|row| row.iter().zip(state).map(|(weight, activation)| weight * activation).sum::<i32>());
        println!("Эмбеддинг {embedding:?} → состояние {state:?} → логиты {logits:?}");
        assert_eq!(logits[1], scale * scale);
    }
}
