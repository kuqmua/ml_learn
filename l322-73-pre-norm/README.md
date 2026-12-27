# 322 · Где нормализовать поток · Pre-norm / post-norm

[Схема по шагам](visual.html) · [Rust](src/main.rs) · [Маршрут](../COURSE.md) · [Словарь](../docs/llm-glossary.md)

Сравни `x + F(norm(x))` и `norm(x + F(x))`. При нулевой ветви во втором случае состояние всё равно преобразуется. В 275 описан первый вариант.

Опорные схемы [275](../l275-65-residual-stream/visual.html), [176](../l176-32-normalize-coords-by-subtracting-mean-and-dividing-by-root-mean-square/visual.html).

## Эксперимент

Сравним порядок сложения и LayerNorm на одном векторе.

Запусти из корня проекта `cargo lesson 322`.

1. Среднее равно 2, стандартное отклонение равно 1. Без обучаемого сдвига получаем [−1,1].
2. При pre-norm ветвь получает нормализованный вход и возвращает ноль. Прямая дорога сохраняет [1,3].
3. При post-norm сначала прибавляем ноль. Затем меняем весь поток на [−1,1].

<details>
<summary>Почему взяли нулевую ветвь?</summary>

Она изолирует действие нормализации, оставляя вход одинаковым для сравнения.

</details>

[Источник по теме](https://arxiv.org/abs/2002.04745)

[Следующий урок](../l177-32-calc-position-layer-output-by-weighted-coord-transformation/visual.html)
