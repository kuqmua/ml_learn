use l260_60_recall_ngram_memory::recall;
// Урок 60.6. Одинаковая пара ID даёт одну запись, а контекст меняет её вклад.
fn main() {
    let tokens = [4, 7, 9];
    for similarity in [-4., 0., 4.] {
        let contribution = recall(&tokens, similarity, false);
        println!("Пара [7,9], сходство {similarity}, добавка памяти {contribution:.4}");
    }
}
