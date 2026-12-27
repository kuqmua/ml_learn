// Урок 35.8. Преобразование номеров частей текста в контекст и оценки следующей части.
// Зачем здесь эта тема: Чтобы связать текстовый вход с обучением, нужно пройти от id через decoder
//   до логитов словаря.
// Почему код устроен так: Используем крошечный словарь и фиксированные веса, чтобы формы и
//   причинность проверялись вручную.
// Представь: Несколько id проходят через decoder, а выходные логиты дают оценку каждому слову
//   словаря.
// Собираем токены, позиции, причинное внимание и выходные логиты в один decoder-only проход.

use l192_35_convert_text_identifiers_to_context_then_to_next_token_scores::convert_text_identifiers_to_context_then_to_next_token_scores;

fn main() {
    // Маленький словарь из урока 191. Веса заданы вручную, осмысленного текста не ожидаем.
    let mut prefix = vec![0, 1];
    let mut previous_scores = Vec::new();
    for step in 1..=3 {
        let scores = convert_text_identifiers_to_context_then_to_next_token_scores(&prefix);
        // Новый токен не может изменить логиты уже обработанных позиций.
        assert_eq!(scores[..previous_scores.len()], previous_scores);
        let last = scores.last().expect("для продолжения нужен хотя бы один токен");
        let (chosen, _) = last.iter().enumerate().max_by(|left, right| left.1.total_cmp(right.1)).unwrap();
        println!("Шаг {step}, вход {prefix:?} → логиты последней позиции {last:.4?} → ID {chosen}");
        prefix.push(chosen);
        previous_scores = scores;
    }
    println!("После трёх шагов {prefix:?}");
}
