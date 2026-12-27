use l263_60_verify_draft_tokens::verify_draft;
// Урок 60.9. Упрощённая проверка при жадной генерации.
// DSpark также предсказывает уверенность. Здесь длина черновика фиксирована.
fn main() {
    let draft = [3, 4, 5];
    let predictions = [3, 8, 5, 6];
    let accepted = verify_draft(&draft, &predictions);
    println!("Черновик {draft:?}, прогнозы {predictions:?}, публикуем {accepted:?}");
    println!("После замены 4 на 8 дальнейшие прогнозы получены для другого префикса.");
}
