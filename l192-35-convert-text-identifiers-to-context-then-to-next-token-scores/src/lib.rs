//! Урок 192. Преобразование номеров частей текста в контекст и оценки следующей части.

/// Применяет фиксированную выходную проекцию к состояниям decoder.
/// Выходные логиты декодера: контекстные векторы превращаем в три оценки следующего токена фиксированными весами.
/// Возвращает один набор оценок для каждой позиции входной последовательности.
use l191_35_calc_text_context_vecs_by_adding_position_and_weighted_past_context::text_context_vectors;

pub fn next_token_scores(text_unit_identifiers: &[usize]) -> Vec<[f64; 3]> {
    text_context_vectors(text_unit_identifiers)
        .into_iter()
        .map(|hidden_state| [hidden_state[0], hidden_state[1], (hidden_state[0] + hidden_state[1]) * 0.5])
        .collect()
}

#[cfg(test)]
mod tests {
    #[test]
    /// Проверяем, что добавление будущего токена не меняет предыдущие оценки.
    fn future_tokens_do_not_change_earlier_scores() {
        assert_eq!(super::next_token_scores(&[0])[0], super::next_token_scores(&[0, 1])[0]);
    }
}
