//! Одна матрица на вход и выход
fn main() {
    let mut table = [[1, 0], [0, 2], [1, 1]];
    for scale in [2, 3] {
        table[1][1] = scale;
        let embedding = table[1];
        let state = [embedding[0] + 1, embedding[1]];
        let logits = table.map(|row| row[0] * state[0] + row[1] * state[1]);
        println!("Эмбеддинг {embedding:?} → состояние {state:?} → логиты {logits:?}");
        assert_eq!(logits[1], scale * scale);
    }
}
