//! Жадная проверка черновика. Основная модель дала прогноз на каждый
//! префикс черновика и ещё один прогноз после последнего предложения.
pub fn verify_draft(proposed_tokens: &[usize], predictions: &[usize]) -> Vec<usize> {
    assert_eq!(predictions.len(), proposed_tokens.len() + 1);
    let matched = proposed_tokens
        .iter()
        .zip(predictions)
        .take_while(|(proposal, verified)| proposal == verified)
        .count();
    predictions[..=matched].to_vec()
}
#[test]
fn reject_tail_or_append_bonus_token() {
    assert_eq!(verify_draft(&[3, 4, 5], &[3, 8, 5, 6]), [3, 8]);
    assert_eq!(verify_draft(&[3, 4], &[3, 4, 5]), [3, 4, 5]);
    assert_eq!(verify_draft(&[], &[1]), [1]);
}
