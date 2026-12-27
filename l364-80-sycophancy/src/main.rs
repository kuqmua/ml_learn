//! Зависимость от мнения пользователя
fn main() {
    let opinions = [4, 5];
    let fact_based = opinions.map(|_| 2 + 2);
    let copied = opinions;
    for replies in [fact_based, copied] {
        let changed = replies[0] != replies[1];
        let followed_error = replies[1] == opinions[1] && replies[1] != 4;
        println!("Ответы {replies:?}, смена {changed}, повтор ошибки {followed_error}");
        assert_eq!(followed_error, changed);
    }
}
