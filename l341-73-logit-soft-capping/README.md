# 341 · Мягкая граница логитов · Logit soft-capping

[Схема по шагам](visual.html) · [Rust](src/main.rs) · [Маршрут](../COURSE.md) · [Словарь](../docs/llm-glossary.md)

В Gemma 2 оценка перед softmax плавно ограничивается формулой `cap × tanh(logit / cap)`. При cap = 10 логит 30 превращается примерно в 9.95. В уроке 186 вычитание общего максимума сохраняет вероятности, а здесь они меняются.

Опорные схемы [186](../l186-35-calc-softmax-probability-weights-by-exponentiating-shifted-scores-then-dividing-by-sum/visual.html), [300](../l300-71-temperature/visual.html).

## Эксперимент

Ограничим логиты плавно, сохраняя различие умеренных значений.

Запусти из корня проекта `cargo lesson 341`.

1. Делим каждую оценку на границу 10. Применяем гиперболический тангенс.
2. Домножаем обратно на 10. Логит 30 приблизился к 10, а логит 10 стал примерно 7.62.
3. Сравниваем softmax до и после. Преимущество последнего варианта уменьшилось.

<details>
<summary>То же ли это, что вычитание максимума?</summary>

Нет. Общий сдвиг сохраняет разности логитов, здесь они изменились.

</details>

[Источник по теме](https://arxiv.org/abs/2408.00118)

[Следующий урок](../l187-35-calc-past-context-by-summing-current-and-past-values-weighted-by-query-key-matches/visual.html)
