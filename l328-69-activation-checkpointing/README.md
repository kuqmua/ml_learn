# 328 · Обмен памяти на повторный расчёт · Activation checkpointing / recomputation

[Схема по шагам](visual.html) · [Rust](src/main.rs) · [Маршрут](../COURSE.md) · [Словарь](../docs/llm-glossary.md)

Сохраняем часть активаций, остальные вычисляем заново при обратном проходе. К контрольной точке модели на диске из 226 это отношения не имеет.

Опорные схемы [124](../l124-22-practice-reversing-operations-and-checking-input-rates-of-change/visual.html), [120](../l120-22-calc-output-change-for-each-input-by-reversing-operations/visual.html).

## Эксперимент

Дважды возведём число в квадрат. При обратном проходе нужны вход и промежуточный квадрат.

Запусти из корня проекта `cargo lesson 328`.

1. Обычный вариант сохраняет 4 вместе со входом. Производная внешнего квадрата равна 8.
2. Если хранить только вход, для обратного прохода вычислим 2² повторно. Снова получим 4.
3. Умножаем 8 на производную внутреннего квадрата 4. Оба пути дают 32, второй выполняет лишнее умножение.

<details>
<summary>Когда повторное вычисление может дать другие значения?</summary>

Для случайной операции вроде dropout нужно воспроизвести тот же выбор маски.

</details>

[Источник по теме](https://huggingface.co/docs/transformers/en/perf_train_gpu_one)

[Следующий урок](../l125-23-update-linear-weight-after-each-training-example/visual.html)
