# Где изучать архитектуру, поиск и дообучение LLM

[Полный маршрут](../COURSE.md) · [Интерактивное оглавление](visuals/index.html)

Номера ниже открывают пошаговые схемы. Из корня проекта запусти, например, `cargo lesson 277` и сравни ответ с последним шагом схемы. Для перехода к следующей теме используй стрелки внутри схемы. Номера каталогов постоянны.

| Тема | Уроки | Что проверить |
|---|---|---|
| Global gradient clipping | [129](../l129-23-prevent-large-updates-by-clamping-error-slopes-to-symmetric-interval/visual.html) → [265](../l265-61-global-gradient-clipping/visual.html) | Почему покоординатный предел 2.5 допускает общую норму 3.54? |
| Weight decay | [53](../l053-09-penalize-model-complexity-by-adding-large-weight-penalty/visual.html) → [127](../l127-23-calc-adaptive-update-from-running-means-of-slopes-and-squared-slopes/visual.html) → [266](../l266-61-adamw-weight-decay/visual.html) → [253](../l253-58-build-gpt-from-scratch/visual.html) | Где в AdamW вычитается затухание и что попадает в моменты Adam? |
| NUMA processor architecture | [267](../l267-62-numa-memory-locality/visual.html) | К какому узлу памяти обращается поток за своей страницей? |
| CUDA kernel fusion | [268](../l268-62-cuda-kernel-fusion/visual.html) | Какое чтение и какую запись убирает объединение bias и ReLU? |
| Инвертированный индекс | [162](../l162-30-find-documents-containing-query-words/visual.html) → [269](../l269-63-inverted-index/visual.html) | Как пересечь два списка документов без повторного чтения текста? |
| LSM-tree | [270](../l270-63-lsm-tree/visual.html) | Почему при слиянии файлов важно сохранить сведения об удалениях? |
| IVF-Flat | [271](../l271-63-ivf-flat/visual.html) | Как влияет число просмотренных списков на результат у границы кластера? |
| HNSW (Hierarchical Navigable Small World) | [272](../l272-63-hnsw-search/visual.html) | Как выйти из локального минимума при поиске по графу? |
| NVIDIA cuVS | [273](../l273-63-nvidia-cuvs/visual.html) | Как проверить матрицы расстояний и ID точным перебором? |
| Actor-critic methods | [274](../l274-64-actor-critic/visual.html) | Как одна TD-ошибка меняет прогноз и вероятность действия? |
| Proximal Policy Optimization (PPO) | [254](../l254-59-train-agent-with-ppo-clip/visual.html) | Как знак преимущества меняет действие ограничения PPO-Clip? |
| Residual connection и residual stream | [175](../l175-32-calc-output-by-adding-original-input-to-transformed-output/visual.html) → [275](../l275-65-residual-stream/visual.html) → [259](../l259-60-mix-residual-streams/visual.html) | Как из одного сложения получается поток через весь блок и как смешиваются несколько потоков? |
| Sparse autoencoders (SAE) | [276](../l276-65-sparse-autoencoder/visual.html) | Как один признак из трёх восстанавливает две координаты? |
| Flash Attention | [173](../l173-31-practice-query-key-matching-and-weighted-sums-of-values/visual.html) → [277](../l277-65-flash-attention/visual.html) | Зачем пересчитывать обе суммы при смене максимума? |
| HellaSwag | [278](../l278-66-hellaswag/visual.html) | Как меняется выбранное продолжение при нормировке по токенам? |
| Mixture of Experts (MoE) | [200](../l200-36-calc-selected-branch-output-by-combining-two-chosen-branches/visual.html) → [261](../l261-60-route-token-to-experts/visual.html) | Как связаны отбор экспертов, их веса и общий эксперт? |
| I-quants и importance matrix | [203](../l203-37-compress-model-weights-by-scaling-and-rounding-to-eight-bit-integers/visual.html) → [279](../l279-66-importance-quantization/visual.html) | Как калибровка меняет выбор кода и что означает legacy .dat? |
| Supervised Fine-Tuning (SFT) | [280](../l280-67-supervised-fine-tuning/visual.html) | По каким позициям усредняется потеря? |
| Instruction fine-tuning | [281](../l281-67-instruction-tuning/visual.html) | Кто предсказывает первый токен ответа? |
| Reasoning fine-tuning | [282](../l282-67-reasoning-fine-tuning/visual.html) | Когда промежуточный шаг получает прямой сигнал обучения? |
| Preference fine-tuning | [283](../l283-68-preference-fine-tuning/visual.html) | Что можно узнать из сравнения двух ответов? |
| RLHF | [284](../l284-68-rlhf/visual.html) | Откуда берутся награда, опорная модель и преимущество? |
| Direct Preference Optimization (DPO) | [285](../l285-68-direct-preference-optimization/visual.html) | Как обучать политику непосредственно на паре? |
| Reinforcement Learning with Verifiable Rewards (RLVR) | [286](../l286-68-rlvr/visual.html) | Что именно проверяет программа и что она может пропустить? |

## Термины с похожим написанием

В разделе поиска LSM означает Log-Structured Merge-Tree. Ячейка памяти рекуррентной сети LSTM разобрана в [140](../l140-25-calc-lstm-memory-and-output-by-mixing-old-memory-with-candidate-then-gating-output/visual.html). Для поиска по векторам используется сокращение IVF (inverted file). Если речь о значении `-inf` в маске внимания, смотри [172](../l172-31-forbid-using-future-text-positions-in-context/visual.html).

## Где заканчивается учебный пример

- В [267](../l267-62-numa-memory-locality/visual.html) считаем обращения в модели двух узлов. В [268](../l268-62-cuda-kernel-fusion/visual.html) и [273](../l273-63-nvidia-cuvs/visual.html) базовая версия работает на CPU, в каталогах уроков есть дополнительные [CUDA-ядра](../l268-62-cuda-kernel-fusion/fusion.cu) и [поиск через cuVS](../l273-63-nvidia-cuvs/search.cu).
- В [277](../l277-65-flash-attention/visual.html) проверяем математику FlashAttention на CPU. В [278](../l278-66-hellaswag/visual.html) разбираем синтетическое задание. В [279](../l279-66-importance-quantization/visual.html) используем маленькую учебную таблицу кодов.
- В [280](../l280-67-supervised-fine-tuning/visual.html)–[286](../l286-68-rlvr/visual.html) обновляем несколько логитов и оценок вручную. Полный цикл обучения небольшого GPT находится в [253](../l253-58-build-gpt-from-scratch/visual.html). Завершает курс [разбор архитектуры DeepSeek](../l264-60-trace-deepseek-v41-flash/README.md).
