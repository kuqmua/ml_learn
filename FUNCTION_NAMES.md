# Как читать имена в коде

Имя переменной подсказывает, что в ней хранится. Например, `neighbor_count` — сколько соседей нужно взять, а `learning_rate` — размер шага обучения. Если в формуле встречаются x и y, в коде это могут быть два входа или признак и правильный ответ. Смотри на смысл задачи.

## Пример с двумя векторами

Возьмём `first_vector = [3, 4]` и `second_vector = [1, 0]`.

| Имя в Rust | Как прочитать | Результат |
|---|---|---|
| `dimension` или `DIMENSION` | Сколько координат у вектора | 2 |
| `vector_length` | Расстояние от начала координат до точки [3, 4] | √(3² + 4²) = 5 |
| `dot_product` | Перемножаем координаты с одинаковыми номерами и складываем | 3 × 1 + 4 × 0 = 3 |
| `cosine_similarity` | Делим скалярное произведение на произведение длин | 3 / (5 × 1) = 0.6 |

## Что означают слова в именах

| Английское слово | Как понять |
|---|---|
| input, output | Что подали на вход и что получили на выходе |
| feature, target, prediction | Что известно о примере, какой ответ правильный и что ответила модель |
| weight, bias | На что умножаем вход и сколько прибавляем после умножения |
| index, count | Номер одного элемента, начиная с нуля, и общее количество элементов |
| score, probability | Исходная оценка и вероятность от 0 до 1 |
| loss, gradient | Цена ошибки и производные, которые помогают менять параметры модели |
| true_positive, false_positive | Верное обнаружение и ложная тревога |
| true_negative, false_negative | Верное отрицание и пропуск события |

Названия каталогов и пакетов сохранены, чтобы работали прежние команды Cargo. В этих названиях встречаются старые сокращения. Например, `vec` означает вектор, `coord` — координату, `dist` — расстояние, `calc` — вычисление. В методах Rust и внешних библиотек тоже бывают короткие имена. Например, `values.len()` возвращает количество элементов.

## Как найти реализацию

В таблице ниже выбери функцию и перейди по номеру урока к её коду.

| Функция | Уроки | Действие и термин |
| --- | --- | --- |
| `select_model` | [241](l241-46-project-compare-train-and-run-prediction-model/src/main.rs) | Выбор модели с меньшей средней абсолютной ошибкой на validation. |
| `layer_norm` | [178](l178-32-practice-context-mixing-input-addition-and-coord-transformation/src/main.rs) | Нормализация координат одной позиции. |
| `attention_for_prefix` | [173](l173-31-practice-query-key-matching-and-weighted-sums-of-values/src/lib.rs) | Веса и контекст одного запроса по доступным ключам и значениям. |
| `perplexity` | [161](l161-29-practice-pair-count-language-model-error-and-text-generation/src/main.rs) | Экспонента средней потери по токенам, включая конец предложения. |
| `probability` | [161](l161-29-practice-pair-count-language-model-error-and-text-generation/src/main.rs) | Вероятность следующего слова со сглаживанием по словарю train. |
| `binary_loss` | [060](l060-10-practice-learning-class-probabilities-and-choosing-threshold/src/main.rs) | Бинарная кросс-энтропия по логиту с устойчивым вычислением логарифма. |
| `sum_of_absolute_coordinates` | [002](l002-01-calc-sum-of-absolute-vec-coords/src/lib.rs) | Норма L1 — сумма модулей координат, то есть суммарная длина перемещений вдоль осей. Для [3, 4] это 7; длина прямого отрезка равна 5. |
| `vector_length` | [003](l003-01-calc-vec-len-as-square-root-of-sum-of-squared-coords/src/lib.rs) | Корень из суммы квадратов координат — длина вектора (евклидова норма). |
| `squared_distance` | [004](l004-01-calc-squared-point-dist-by-summing-squared-coord-diffs/src/lib.rs) | Квадрат евклидова расстояния: вычитаем соответствующие координаты, возводим разности в квадрат и складываем. |
| `distance_between_points` | [005](l005-01-calc-point-dist-as-square-root-of-sum-of-squared-coord-diffs/src/lib.rs) | Евклидово расстояние: берём корень из суммы квадратов разностей соответствующих координат. |
| `cosine_similarity` | [006](l006-01-multiply-matching-coords-then-add-results-and-normalize-by-both-vec-lens/src/lib.rs) | Косинусное сходство: сумму произведений соответствующих координат делим на произведение длин векторов. |
| `create_matrix_from_elements_listed_row_by_row` | [013](l013-02-practice-matrix-shapes-row-column-swaps-and-equation-solving/src/main.rs) | Создаём матрицу из элементов, перечисленных строка за строкой (row-major order). |
| `estimate_derivative_from_two_nearby_function_values` | [018](l018-03-estimate-derivative-from-two-nearby-function-values/src/lib.rs) | Приближённая производная: разность значений справа и слева делим на удвоенный шаг. Используется в уроках 019 и 123. |
| `arithmetic_mean` | [030](l030-06-calc-mean-by-summing-values-and-dividing-by-count/src/lib.rs) | Среднее арифметическое: складываем значения и делим на их количество. |
| `sample_variance` | [032](l032-06-calc-sample-variance-from-squared-diffs-from-mean-divided-by-count-minus-one/src/lib.rs) | Выборочная дисперсия: сумму квадратов отклонений от среднего делим на (число значений − 1). |
| `upper_median_for_missing_values` | [040](l040-07-choose-missing-value-replacement-by-sorting-training-values-and-taking-upper-middle/src/main.rs) | Медиана для нечётного числа значений: сортируем и берём середину. При чётном числе эта реализация берёт верхний средний элемент. |
| `build_category_dictionary` | [041](l041-07-encode-categories-by-assigning-numeric-identifiers-to-training-categories/src/main.rs) | Словарь категорий: каждой новой категории обучения назначаем номер, начиная с 1. |
| `encode_categories` | [041](l041-07-encode-categories-by-assigning-numeric-identifiers-to-training-categories/src/main.rs) | Кодирование категорий: заменяем известные категории номерами, неизвестные — нулём. |
| `mean_squared_error` | [050](l050-09-calc-mean-squared-error-by-summing-squared-errors-and-dividing-by-count/src/lib.rs) | Средняя квадратичная ошибка (MSE): суммируем квадраты разностей прогноза и ответа, делим на число пар. |
| `mean_absolute_error` | [051](l051-09-calc-mean-absolute-error-by-summing-absolute-errors-and-dividing-by-count/src/lib.rs) | Средняя абсолютная ошибка (MAE): суммируем модули разностей прогноза и ответа, делим на число пар. |
| `approximate_exponential` | [113](l113-20-practice-forward-values-and-backward-rates-of-change/src/main.rs), [119](l119-21-practice-training-several-weighted-layers-with-nonlinear-outputs/src/main.rs) | Экспонента eˣ: ряд Тейлора 1 + x + x²/2! + x³/3! + … с уменьшением аргумента и восстановлением масштаба. |
| `sigmoid` | [119](l119-21-practice-training-several-weighted-layers-with-nonlinear-outputs/src/main.rs), [140](l140-25-calc-lstm-memory-and-output-by-mixing-old-memory-with-candidate-then-gating-output/src/main.rs), [141](l141-25-calc-gru-state-by-mixing-previous-state-with-candidate-using-update-fraction/src/main.rs), [144](l144-26-calc-gated-signal-as-tanh-times-sigmoid-share/src/main.rs), [146](l146-26-calc-probability-of-next-sound-sample-from-history/src/main.rs), [193](l193-35-train-output-weights-while-keeping-context-model-fixed/src/main.rs) | Сигмоида: 1 / (1 + e^(−score)); даёт число от 0 до 1. В классификаторе это вероятность, в управляемой ветви — доля пропускаемого сигнала. |
| `prediction_accuracy` | [063](l063-11-calc-prediction-accuracy-as-correct-predictions-divided-by-all-predictions/src/lib.rs) | Доля правильных прогнозов (accuracy): (верные положительные + верные отрицательные) / все прогнозы. |
| `positive_prediction_precision` | [064](l064-11-calc-pos-prediction-precision-as-true-poss-divided-by-pos-predictions/src/lib.rs) | Точность положительных прогнозов (precision): верные положительные / все положительные прогнозы. |
| `positive_class_recall` | [065](l065-11-calc-pos-detection-recall-as-true-poss-divided-by-actual-poss/src/lib.rs) | Полнота (recall): найденные положительные / все действительно положительные примеры. |
| `f1_from_precision_and_recall` | [066](l066-11-calc-f1-score-as-twice-precision-times-recall-divided-by-their-sum/src/lib.rs) | F1 — гармоническое среднее precision и recall: 2·precision·recall / (precision + recall). |
| `f1_from_counts` | [067](l067-11-calc-f1-score-from-counts-by-multiplying-precision-and-recall-by-two-then-dividing-by-sum/src/lib.rs) | F1 из счётчиков: находим precision и recall, затем делим их удвоенное произведение на сумму. |
| `approximate_natural_log_by_scaling_and_summing_odd_powers` | [079](l079-13-practice-choosing-text-class-by-word-probabilities/src/main.rs) | Натуральный логарифм: приводим аргумент к [1, 2), суммируем ряд нечётных степеней и возвращаем вклад степеней двойки. |
| `approximate_natural_logarithm` | [079](l079-13-practice-choosing-text-class-by-word-probabilities/src/main.rs), [240](l240-45-practice-monitoring-data-changes-errors-response-time-and-alerts/src/main.rs) | Ряд для ln(x): 2·(t + t³/3 + t⁵/5 + …), где t = (x−1)/(x+1). |
| `choose_class_by_summed_log_probabilities_of_words` | [079](l079-13-practice-choosing-text-class-by-word-probabilities/src/main.rs) | Наивный Байес: для каждого класса складываем логарифм его вероятности и логарифмы вероятностей слов со сглаживанием +1. |
| `binary_class_impurity` | [084](l084-14-practice-threshold-tree-with-class-separation-and-depth-limit/src/main.rs) | Нечистота Джини для двух классов: 2·p·(1−p), где p — доля положительных меток. |
| `build_threshold_tree` | [084](l084-14-practice-threshold-tree-with-class-separation-and-depth-limit/src/main.rs) | Дерево решений: выбираем порог с наименьшей взвешенной нечистотой Джини и повторяем до ограничения глубины. |
| `predict_class_by_following_threshold_branches_to_leaf` | [084](l084-14-practice-threshold-tree-with-class-separation-and-depth-limit/src/main.rs) | Прогноз дерева: сравниваем признак с порогами, идём по ветвям и возвращаем класс листа. |
| `predict_from_tree` | [091](l091-16-predict-tree-output-by-choosing-leaf-with-shared-threshold-tests/src/lib.rs) | Симметричное дерево (oblivious tree): на каждом уровне одна проверка порога; её результат задаёт следующий бит номера листа. |
| `encode_from_previous_targets` | [092](l092-16-encode-categories-as-average-previous-targets-with-prior-weight/src/lib.rs) | Упорядоченная статистика категории: (сумма предыдущих ответов + prior·strength) / (их число + strength). |
| `squared_distance` | [104](l104-18-practice-assigning-points-to-nearest-centers-and-updating-centers/src/main.rs) | Квадрат расстояния: складываем квадраты разностей соответствующих координат двух точек. |
| `approximate_square_root_by_repeated_averaging` | [003](l003-01-calc-vec-len-as-square-root-of-sum-of-squared-coords/src/lib.rs), [109](l109-19-practice-centering-points-and-projecting-onto-largest-spread-direction/src/main.rs) | Метод Ньютона для корня: повторяем estimate = (estimate + value / estimate) / 2. |
| `calculate_tanh` | [113](l113-20-practice-forward-values-and-backward-rates-of-change/src/main.rs) | Гиперболический тангенс tanh(x) = (e^(2x)−1) / (e^(2x)+1); используем симметрию и насыщение для устойчивости. |
| `sigmoid_derivative` | [119](l119-21-practice-training-several-weighted-layers-with-nonlinear-outputs/src/main.rs) | Производная сигмоиды по её входу: output·(1−output), если output — уже вычисленная сигмоида. |
| `recurrent_states` | [138](l138-25-calc-memory-states-by-applying-tanh-to-weighted-input-plus-weighted-previous-state/src/lib.rs) | Состояния простой рекуррентной сети: h = tanh(input_weight·x + recurrent_weight·h_previous), начиная с h = 0. |
| `lstm_step` | [140](l140-25-calc-lstm-memory-and-output-by-mixing-old-memory-with-candidate-then-gating-output/src/main.rs) | Учебная ячейка LSTM: сохраняем долю старой памяти, добавляем долю кандидата и ограничиваем выход отдельным множителем. |
| `gru_step` | [141](l141-25-calc-gru-state-by-mixing-previous-state-with-candidate-using-update-fraction/src/main.rs) | Учебная ячейка GRU: (1−update)·previous + update·candidate; кандидат учитывает долю предыдущего состояния. |
| `apply_causal_filter` | [142](l142-26-calc-causal-filter-output-by-summing-weighted-current-and-spaced-past-values/src/lib.rs) | Причинная свёртка: вес текущего отсчёта умножаем на него и прибавляем взвешенный прошлый отсчёт с заданным отступом. |
| `gated_signal` | [144](l144-26-calc-gated-signal-as-tanh-times-sigmoid-share/src/main.rs) | Управляемая активация WaveNet: tanh(filter)·sigmoid(gate). |
| `residual_and_skip_outputs` | [145](l145-26-calc-input-plus-transform-and-separate-transform-output/src/main.rs) | Остаточная и пропускная связи: возвращаем (input + tanh(input·transform), tanh(input·transform)). |
| `train_tokenizer` | [148](l148-27-train-text-tokenizer-by-repeatedly-merging-most-frequent-adjacent-pair/src/lib.rs) | Обучение BPE: начинаем с байтов и многократно объединяем самую частую соседнюю пару в новую единицу текста. |
| `encode_text` | [148](l148-27-train-text-tokenizer-by-repeatedly-merging-most-frequent-adjacent-pair/src/lib.rs) | Кодирование BPE: переводим байты текста в номера и применяем выученные объединения по порядку. |
| `restore_text_by_joining_token_bytes_and_decoding_them` | [148](l148-27-train-text-tokenizer-by-repeatedly-merging-most-frequent-adjacent-pair/src/lib.rs) | Декодирование BPE: соединяем байты выбранных единиц текста и восстанавливаем строку UTF-8. |
| `merge_adjacent_tokens` | [148](l148-27-train-text-tokenizer-by-repeatedly-merging-most-frequent-adjacent-pair/src/lib.rs) | Шаг BPE: заменяем каждую неперекрывающуюся указанную пару соседних номеров одним новым номером. |
| `serialize_chat_message` | [150](l150-27-serialize-chat-message-by-adding-start-role-and-end-markers/src/main.rs) | Служебные токены: представляем сообщение как начало, роль, текст и конец. |
| `normalize_coordinates` | [189](l189-35-calc-decoder-block-output-by-adding-past-context-and-transformed-normalized-values/src/main.rs) | Нормализация слоя (LayerNorm): из координат вычитаем среднее и делим на sqrt(среднее квадратов отклонений + epsilon). |
| `softmax_probabilities` | [180](l180-33-mix-information-between-all-image-blocks-using-weights/src/main.rs), [181](l181-33-combine-image-block-information-into-one-summary-vec/src/main.rs), [186](l186-35-calc-softmax-probability-weights-by-exponentiating-shifted-scores-then-dividing-by-sum/src/lib.rs) | Softmax: вычитаем максимальную оценку, вычисляем экспоненты и делим каждую на их сумму. |
| `visible_context` | [182](l182-34-calc-visible-context-by-summing-states-weighted-by-exponentiated-coord-scores/src/lib.rs) | Двунаправленное внимание: для каждого состояния считаем произведения координат с видимыми состояниями, делим на sqrt(2), применяем softmax и суммируем состояния с этими весами. |
| `causal_context` | [187](l187-35-calc-past-context-by-summing-current-and-past-values-weighted-by-query-key-matches/src/lib.rs) | Причинное внимание: совпадения запроса и ключей делим на sqrt(2), превращаем в веса через softmax и суммируем значения только текущей и прошлых позиций. |
| `decoder_block_output` | [189](l189-35-calc-decoder-block-output-by-adding-past-context-and-transformed-normalized-values/src/main.rs) | Учебный блок декодера: нормализуем вход, прибавляем причинный контекст, снова нормализуем и прибавляем 0.2·max(0, x). |
| `next_token_loss` | [190](l190-35-calc-next-token-loss-as-neg-log-of-target-probability-from-exponentiated-scores/src/main.rs) | Перекрёстная энтропия: получаем вероятности через softmax, выбираем правильный токен и берём −ln(p). |
| `text_context_vectors` | [191](l191-35-calc-text-context-vecs-by-adding-position-and-weighted-past-context/src/lib.rs) | Скрытые состояния учебного декодера: берём векторы по номерам токенов, добавляем позицию и взвешенный контекст без будущих позиций. |
| `next_token_scores` | [192](l192-35-convert-text-identifiers-to-context-then-to-next-token-scores/src/lib.rs) | Выходные логиты декодера: контекстные векторы превращаем в три оценки следующего токена фиксированными весами. |
| `binary_prediction_loss` | [193](l193-35-train-output-weights-while-keeping-context-model-fixed/src/main.rs) | Бинарная перекрёстная энтропия: из последнего контекстного вектора получаем вероятность p и считаем −y·ln(p)−(1−y)·ln(1−p). |
| `root_mean_square_normalization` | [194](l194-36-normalize-vec-scale-by-dividing-coords-by-root-mean-square-then-applying-weights/src/lib.rs) | RMSNorm: делим координаты на sqrt(среднее квадратов + epsilon), затем умножаем каждую на её вес gamma. |
| `dot_product` | [001](l001-01-multiply-matching-coords-then-add-results/src/lib.rs), [195](l195-36-rotate-vec-coord-pair-by-token-position/src/main.rs) | Скалярное произведение: умножаем соответствующие координаты двух векторов и складываем произведения. |
| `gated_layer_output` | [198](l198-36-calc-gated-layer-output-as-silu-gate-times-up-value/src/lib.rs) | SwiGLU: gate·up / (1 + e^(−gate)); значение одной ветви управляет вкладом другой. |
| `sequence_block_output` | [201](l201-36-calc-sequence-block-output-by-normalizing-rotating-and-mixing-past-values-and-gated-features/src/main.rs) | Учебный блок по мотивам Qwen: RMSNorm, поворот координат по позиции, два набора весов внимания с общими ключами и значениями, затем SwiGLU с прибавлением входа. |
| `mix_signal_with_noise` | [209](l209-39-calc-noisy-signal-by-mixing-signal-and-noise-using-square-roots-of-variance-shares/src/lib.rs) | Прямой шаг диффузии: sqrt(a)·signal + sqrt(1−a)·noise; масштабируем и сигнал, и шум. |
| `recover_clean_signal` | [211](l211-39-recover-clean-signal-by-subtracting-scaled-noise-then-dividing-by-signal-scale/src/main.rs) | Восстановление сигнала: (noisy − sqrt(1−a)·predicted_noise) / sqrt(a). |
| `memory_with_decay` | [212](l212-40-calc-memory-states-by-repeatedly-adding-weighted-input-to-retained-previous-state/src/lib.rs) | Линейная рекуррентная модель: h = доля_памяти·h_previous + вес_входа·x; начальное состояние нулевое. |
| `memory_with_resets` | [213](l213-40-calc-memory-states-by-adding-input-to-retained-state-or-resetting-to-input/src/main.rs), [214](l214-40-calc-memory-states-by-adding-input-to-retained-state-or-resetting-to-input/src/main.rs) | Избирательное забывание: прибавляем вход к сохранённой доле состояния; по флагу сброса оставляем только текущий вход. |
| `distribution_shift_score` | [240](l240-45-practice-monitoring-data-changes-errors-response-time-and-alerts/src/main.rs) | Индекс стабильности популяции (PSI): суммируем (current−reference)·ln(current/reference) по долям трёх интервалов, ограничивая доли снизу. |
| `count_outcomes_at_threshold` | [062](l062-11-count-binary-classification-outcomes-from-targets-and-scores-at-threshold/src/lib.rs) | Сравниваем оценки с порогом (равенство относится к положительному классу), затем считаем TP, FP, TN и FN. |

## Приблизительное равенство дробных чисел

В уроках используются обёртки из [lesson-float-comparison](lesson-float-comparison/src/lib.rs): допуск указан в имени, поэтому передаются только два сравниваемых числа.

```rust
use lesson_float_comparison::check_f64_eq_1e_minus_10;

assert!(check_f64_eq_1e_minus_10(actual, expected));
```

Доступны функции `check_f64_eq_1e_minus_2`, `check_f64_eq_1e_minus_6`, `check_f64_eq_1e_minus_7`, `check_f64_eq_1e_minus_8`, `check_f64_eq_1e_minus_9`, `check_f64_eq_1e_minus_10` и `check_f64_eq_1e_minus_12`. Например, `1e-2` — это `0.01`, `1e-6` — `0.000001`, `1e-12` — `0.000000000001`. Чем меньше допуск, тем строже сравнение. Все обёртки вызывают общую функцию `compare_2_floats_for_approximate_equality(first, second, absolute_tolerance)`, которую можно использовать для другого допуска.

Разница должна быть строго меньше допуска: на границе проверка возвращает `false`. `NaN` и бесконечности также не считаются приблизительно равными. Это абсолютный допуск, не зависящий от величины чисел. Проверка близости к нулю использует вторым аргументом `0.0`. Прежние допуски уроков сохранены.

Сравнение двух величин ошибки («эта ошибка меньше другой»), проверка диапазона и проверка допустимой ошибки квантования сохраняют свой математический смысл и не заменяются приблизительным равенством.

## Как писать пояснения к урокам

Сначала объясняем, что берём на входе, что делаем и зачем нужен результат. Предпочитаем знакомые слова и маленький числовой пример, даже если текст получается длиннее. Например: «умножаем числа на одинаковых местах и складываем результаты» вместо необъяснённого «скалярное произведение»; «меняем строки таблицы на столбцы» вместо одного слова «транспонирование».

Не объясняем неизвестное слово через несколько других неизвестных слов. Если термин понадобится дальше, сначала раскрываем смысл и только затем называем термин. Указываем ограничения и смысл значений: например, почему нельзя делить на ноль или что означает результат 0. Названия функций сами по себе не заменяют понятного пояснения. Избегаем отдельных строк с перечнем терминов без объяснения.
