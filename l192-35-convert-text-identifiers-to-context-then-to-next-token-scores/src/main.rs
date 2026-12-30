// Урок 35.8. Преобразование номеров частей текста в контекст и оценки следующей части.
// Зачем здесь эта тема: Чтобы связать текстовый вход с обучением, нужно пройти от id через decoder
//   до логитов словаря.
// Почему код устроен так: Используем крошечный словарь и фиксированные веса, чтобы формы и
//   причинность проверялись вручную.
// Представь: Несколько id проходят через decoder, а выходные логиты дают оценку каждому слову
//   словаря.
// Собираем токены, позиции, причинное внимание и выходные логиты в один decoder-only проход.

use l192_35_convert_text_identifiers_to_context_then_to_next_token_scores::next_token_scores;

fn greedy_token(scores: &[f64; 3]) -> usize {
    let mut chosen = 0;
    for candidate in 1..scores.len() {
        // Строгое сравнение сохраняет меньший ID при равных оценках.
        if scores[candidate] > scores[chosen] {
            chosen = candidate;
        }
    }
    chosen
}

fn main() {
    // Маленький словарь из урока 191. Веса заданы вручную, осмысленного текста не ожидаем.
    let mut token_history = vec![0, 1];
    let mut previous_scores = Vec::new();
    for step in 1..=3 {
        let token_scores = next_token_scores(&token_history);
        // Новый токен не может изменить логиты уже обработанных позиций.
        assert_eq!(token_scores[..previous_scores.len()], previous_scores);
        let last = token_scores.last().expect("для продолжения нужен хотя бы один токен");
        let chosen = greedy_token(last);
        println!("Шаг {step}, вход {token_history:?} → логиты последней позиции {last:.4?} → ID {chosen}");
        token_history.push(chosen);
        previous_scores = token_scores;
    }
    println!("После трёх шагов {token_history:?}");
    let tied = next_token_scores(&[2])[0];
    println!("Для входа [2] оценки {tied:?} равны. Берём меньший ID: {}", greedy_token(&tied));
    assert_eq!(tied, [1.; 3]);
    assert_eq!(greedy_token(&tied), 0);
}
