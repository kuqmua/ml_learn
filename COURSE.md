# Порядок прохождения курса

Название ведёт к интерактивной HTML-схеме. [Как открыть её из редактора](README.md). Иди сверху вниз. Номера служат постоянными ID. [Открыть схемы с поиском](docs/visuals/index.html) удобно в локальной копии репозитория.

## 01. Векторы и матрицы

- 001 · [Скалярное произведение](l001-01-multiply-matching-coords-then-add-results/visual.html) · [Rust](l001-01-multiply-matching-coords-then-add-results/src/main.rs)
- 002 · [Длина вдоль осей](l002-01-calc-sum-of-absolute-vec-coords/visual.html) · [Rust](l002-01-calc-sum-of-absolute-vec-coords/src/main.rs)
- 003 · [Длина по прямой](l003-01-calc-vec-len-as-square-root-of-sum-of-squared-coords/visual.html) · [Rust](l003-01-calc-vec-len-as-square-root-of-sum-of-squared-coords/src/main.rs)
- 004 · [Квадрат расстояния](l004-01-calc-squared-point-dist-by-summing-squared-coord-diffs/visual.html) · [Rust](l004-01-calc-squared-point-dist-by-summing-squared-coord-diffs/src/main.rs)
- 005 · [Расстояние между точками](l005-01-calc-point-dist-as-square-root-of-sum-of-squared-coord-diffs/visual.html) · [Rust](l005-01-calc-point-dist-as-square-root-of-sum-of-squared-coord-diffs/src/main.rs)
- 006 · [Косинус угла](l006-01-multiply-matching-coords-then-add-results-and-normalize-by-both-vec-lens/visual.html) · [Rust](l006-01-multiply-matching-coords-then-add-results-and-normalize-by-both-vec-lens/src/main.rs)
- 007 · [Три способа сравнить векторы](l007-01-practice-multiplying-coords-vec-lens-and-point-dists/visual.html) · [Rust](l007-01-practice-multiplying-coords-vec-lens-and-point-dists/src/main.rs)
- 008 · [Как найти ячейку](l008-02-validate-matrix-element-count-and-row-column-indices/visual.html) · [Rust](l008-02-validate-matrix-element-count-and-row-column-indices/src/main.rs)
- 009 · [Транспонирование](l009-02-transpose-matrix-by-turning-rows-into-columns/visual.html) · [Rust](l009-02-transpose-matrix-by-turning-rows-into-columns/src/main.rs)
- 010 · [Матрица умножается на вектор](l010-02-multiply-matrix-and-vec-by-adding-multiplied-row-coords/visual.html) · [Rust](l010-02-multiply-matrix-and-vec-by-adding-multiplied-row-coords/src/main.rs)
- 011 · [Произведение матриц](l011-02-multiply-matrices-by-adding-multiplied-row-and-column-values/visual.html) · [Rust](l011-02-multiply-matrices-by-adding-multiplied-row-and-column-values/src/main.rs)
- 012 · [Два уравнения](l012-02-solve-system-of-two-linear-equations/visual.html) · [Rust](l012-02-solve-system-of-two-linear-equations/src/main.rs)
- 013 · [Когда порядок осей важен](l013-02-practice-matrix-shapes-row-column-swaps-and-equation-solving/visual.html) · [Rust](l013-02-practice-matrix-shapes-row-column-swaps-and-equation-solving/src/main.rs)

## 02. Производные и оптимизация

- 014 · [Наклон квадрата](l014-03-calc-derivative-as-function-output-change-per-input-change/visual.html) · [Rust](l014-03-calc-derivative-as-function-output-change-per-input-change/src/main.rs)
- 015 · [Частная производная](l015-03-calc-partial-derivative-by-varying-one-of-two-inputs/visual.html) · [Rust](l015-03-calc-partial-derivative-by-varying-one-of-two-inputs/src/main.rs)
- 016 · [Цепное правило](l016-03-calc-composed-function-derivative-by-multiplying-rates-of-change/visual.html) · [Rust](l016-03-calc-composed-function-derivative-by-multiplying-rates-of-change/src/main.rs)
- 017 · [Градиент](l017-03-calc-gradient-by-collecting-rates-of-change-for-both-inputs/visual.html) · [Rust](l017-03-calc-gradient-by-collecting-rates-of-change-for-both-inputs/src/main.rs)
- 018 · [Численная проверка](l018-03-estimate-derivative-from-two-nearby-function-values/visual.html) · [Rust](l018-03-estimate-derivative-from-two-nearby-function-values/src/main.rs)
- 019 · [Проверка двух производных](l019-03-practice-rates-of-change-and-checks-with-nearby-values/visual.html) · [Rust](l019-03-practice-rates-of-change-and-checks-with-nearby-values/src/main.rs)
- 020 · [Шаг градиентного спуска](l020-04-reduce-error-by-subtracting-step-size-times-error-slope-from-parameter/visual.html) · [Rust](l020-04-reduce-error-by-subtracting-step-size-times-error-slope-from-parameter/src/main.rs)
- 021 · [Последовательные обновления](l021-04-repeat-parameter-updates-and-check-error-decrease/visual.html) · [Rust](l021-04-repeat-parameter-updates-and-check-error-decrease/src/main.rs)
- 022 · [Разные начальные точки](l022-04-compare-function-valleys-reached-from-different-starts/visual.html) · [Rust](l022-04-compare-function-valleys-reached-from-different-starts/src/main.rs)
- 023 · [Градиент по группе](l023-04-compare-updates-from-all-examples-and-one-example/visual.html) · [Rust](l023-04-compare-updates-from-all-examples-and-one-example/src/main.rs)
- 024 · [Подбор шага](l024-04-practice-update-step-sizes-and-error-decrease/visual.html) · [Rust](l024-04-practice-update-step-sizes-and-error-decrease/src/main.rs)

## 03. Вероятность и статистика

- 025 · [Условная вероятность](l025-05-calc-conditional-probability-by-dividing-joint-by-known-event-probability/visual.html) · [Rust](l025-05-calc-conditional-probability-by-dividing-joint-by-known-event-probability/src/main.rs)
- 026 · [Независимые события](l026-05-check-event-independence-by-comparing-joint-probability-with-multiplied-probabilities/visual.html) · [Rust](l026-05-check-event-independence-by-comparing-joint-probability-with-multiplied-probabilities/src/main.rs)
- 027 · [Пересчёт по Байесу](l027-05-update-event-probability-using-observation-rates/visual.html) · [Rust](l027-05-update-event-probability-using-observation-rates/src/main.rs)
- 028 · [Математическое ожидание](l028-05-calc-expected-value-by-summing-outcomes-times-probabilities/visual.html) · [Rust](l028-05-calc-expected-value-by-summing-outcomes-times-probabilities/src/main.rs)
- 029 · [Формула или симуляция](l029-05-practice-event-probability-updates-and-weighted-outcome-sums/visual.html) · [Rust](l029-05-practice-event-probability-updates-and-weighted-outcome-sums/src/main.rs)
- 030 · [Среднее](l030-06-calc-mean-by-summing-values-and-dividing-by-count/visual.html) · [Rust](l030-06-calc-mean-by-summing-values-and-dividing-by-count/src/main.rs)
- 031 · [Медиана](l031-06-calc-median-by-sorting-values-and-finding-middle/visual.html) · [Rust](l031-06-calc-median-by-sorting-values-and-finding-middle/src/main.rs)
- 032 · [Выборочная дисперсия](l032-06-calc-sample-variance-from-squared-diffs-from-mean-divided-by-count-minus-one/visual.html) · [Rust](l032-06-calc-sample-variance-from-squared-diffs-from-mean-divided-by-count-minus-one/src/main.rs)
- 033 · [Квантиль без интерполяции](l033-06-calc-quantile-by-selecting-sorted-value-at-given-sample-fraction/visual.html) · [Rust](l033-06-calc-quantile-by-selecting-sorted-value-at-given-sample-fraction/src/main.rs)
- 034 · [Интервал для среднего](l034-06-estimate-confidence-interval-as-uncertainty-bounds-around-sample-mean/visual.html) · [Rust](l034-06-estimate-confidence-interval-as-uncertainty-bounds-around-sample-mean/src/main.rs)
- 035 · [Бутстрэп](l035-06-estimate-statistic-variability-by-resampling-observations-with-replacement/visual.html) · [Rust](l035-06-estimate-statistic-variability-by-resampling-observations-with-replacement/src/main.rs)
- 036 · [Статистика из CSV](l036-06-practice-mean-middle-and-squared-diffs-from-mean-from-csv/visual.html) · [Rust](l036-06-practice-mean-middle-and-squared-diffs-from-mean-from-csv/src/main.rs)

## 04. Данные и воспроизводимость

- 037 · [Заголовок CSV](l037-07-validate-csv-header-against-data-schema/visual.html) · [Rust](l037-07-validate-csv-header-against-data-schema/src/main.rs)
- 038 · [Типы полей](l038-07-parse-number-and-category-from-csv-row/visual.html) · [Rust](l038-07-parse-number-and-category-from-csv-row/src/main.rs)
- 039 · [Три части данных](l039-07-split-data-for-training-model-selection-and-final-check/visual.html) · [Rust](l039-07-split-data-for-training-model-selection-and-final-check/src/main.rs)
- 040 · [Заполнение пропусков](l040-07-choose-missing-value-replacement-by-sorting-training-values-and-taking-upper-middle/visual.html) · [Rust](l040-07-choose-missing-value-replacement-by-sorting-training-values-and-taking-upper-middle/src/main.rs)
- 041 · [Словарь категорий](l041-07-encode-categories-by-assigning-numeric-identifiers-to-training-categories/visual.html) · [Rust](l041-07-encode-categories-by-assigning-numeric-identifiers-to-training-categories/src/main.rs)
- 042 · [Утечка данных](l042-07-show-how-test-data-can-contaminate-training-statistics/visual.html) · [Rust](l042-07-show-how-test-data-can-contaminate-training-statistics/src/main.rs)
- 043 · [Подготовка без утечки](l043-07-practice-data-validation-splitting-and-training-only-preparation/visual.html) · [Rust](l043-07-practice-data-validation-splitting-and-training-only-preparation/src/main.rs)
- 044 · [Повторяемая случайность](l044-08-repeat-random-sequence-from-same-starting-number/visual.html) · [Rust](l044-08-repeat-random-sequence-from-same-starting-number/src/main.rs)
- 045 · [Постоянный прогноз](l045-08-build-baseline-classifier-by-predicting-most-common-training-class/visual.html) · [Rust](l045-08-build-baseline-classifier-by-predicting-most-common-training-class/src/main.rs)
- 046 · [Настройка запуска](l046-08-read-experiment-settings-from-command-line/visual.html) · [Rust](l046-08-read-experiment-settings-from-command-line/src/main.rs)
- 047 · [Журнал обучения](l047-08-record-error-after-each-training-pass/visual.html) · [Rust](l047-08-record-error-after-each-training-pass/src/main.rs)
- 048 · [Отпечаток данных](l048-08-calc-content-fingerprint-to-detect-dataset-changes/visual.html) · [Rust](l048-08-calc-content-fingerprint-to-detect-dataset-changes/src/main.rs)
- 049 · [Повтор эксперимента](l049-08-practice-repeatable-training-with-simple-comparison-and-data-version/visual.html) · [Rust](l049-08-practice-repeatable-training-with-simple-comparison-and-data-version/src/main.rs)

## 05. Регрессия и классификация

- 050 · [Средний квадрат ошибки](l050-09-calc-mean-squared-error-by-summing-squared-errors-and-dividing-by-count/visual.html) · [Rust](l050-09-calc-mean-squared-error-by-summing-squared-errors-and-dividing-by-count/src/main.rs)
- 051 · [Средняя абсолютная ошибка](l051-09-calc-mean-absolute-error-by-summing-absolute-errors-and-dividing-by-count/visual.html) · [Rust](l051-09-calc-mean-absolute-error-by-summing-absolute-errors-and-dividing-by-count/src/main.rs)
- 052 · [Линейный прогноз](l052-09-calc-linear-prediction-by-multiplying-input-and-adding-constant-weight/visual.html) · [Rust](l052-09-calc-linear-prediction-by-multiplying-input-and-adding-constant-weight/src/main.rs)
- 053 · [Штраф за большой вес](l053-09-penalize-model-complexity-by-adding-large-weight-penalty/visual.html) · [Rust](l053-09-penalize-model-complexity-by-adding-large-weight-penalty/src/main.rs)
- 054 · [Прогноз вне обучения](l054-09-check-weighted-input-plus-constant-weight-on-unused-data/visual.html) · [Rust](l054-09-check-weighted-input-plus-constant-weight-on-unused-data/src/main.rs)
- 055 · [Обучение прямой](l055-09-practice-fitting-a-line-and-checking-prediction-errors/visual.html) · [Rust](l055-09-practice-fitting-a-line-and-checking-prediction-errors/src/main.rs)
- 056 · [Сигмоида](l056-10-calc-class-probability-as-one-over-one-plus-e-to-neg-score/visual.html) · [Rust](l056-10-calc-class-probability-as-one-over-one-plus-e-to-neg-score/src/main.rs)
- 057 · [Цена уверенной ошибки](l057-10-calc-classification-loss-as-neg-log-correct-class-probability/visual.html) · [Rust](l057-10-calc-classification-loss-as-neg-log-correct-class-probability/src/main.rs)
- 058 · [От признака к вероятности](l058-10-convert-weighted-input-plus-constant-weight-to-pos-class-probability/visual.html) · [Rust](l058-10-convert-weighted-input-plus-constant-weight-to-pos-class-probability/src/main.rs)
- 059 · [Порог решения](l059-10-choose-class-by-comparing-probability-with-threshold/visual.html) · [Rust](l059-10-choose-class-by-comparing-probability-with-threshold/src/main.rs)
- 060 · [Обучение классификатора](l060-10-practice-learning-class-probabilities-and-choosing-threshold/visual.html) · [Rust](l060-10-practice-learning-class-probabilities-and-choosing-threshold/src/main.rs)

## 06. Как оценивать прогнозы

- 061 · [Матрица ошибок](l061-11-count-binary-classification-outcomes-from-targets-and-predictions/visual.html) · [Rust](l061-11-count-binary-classification-outcomes-from-targets-and-predictions/src/main.rs)
- 062 · [Порог и ошибки](l062-11-count-binary-classification-outcomes-from-targets-and-scores-at-threshold/visual.html) · [Rust](l062-11-count-binary-classification-outcomes-from-targets-and-scores-at-threshold/src/main.rs)
- 063 · [Доля верных ответов · Accuracy](l063-11-calc-prediction-accuracy-as-correct-predictions-divided-by-all-predictions/visual.html) · [Rust](l063-11-calc-prediction-accuracy-as-correct-predictions-divided-by-all-predictions/src/main.rs)
- 064 · [Точность среди найденных · Precision](l064-11-calc-pos-prediction-precision-as-true-poss-divided-by-pos-predictions/visual.html) · [Rust](l064-11-calc-pos-prediction-precision-as-true-poss-divided-by-pos-predictions/src/main.rs)
- 065 · [Полнота поиска · Recall](l065-11-calc-pos-detection-recall-as-true-poss-divided-by-actual-poss/visual.html) · [Rust](l065-11-calc-pos-detection-recall-as-true-poss-divided-by-actual-poss/src/main.rs)
- 066 · [Гармоническое среднее](l066-11-calc-f1-score-as-twice-precision-times-recall-divided-by-their-sum/visual.html) · [Rust](l066-11-calc-f1-score-as-twice-precision-times-recall-divided-by-their-sum/src/main.rs)
- 067 · [F1 из счётчиков](l067-11-calc-f1-score-from-counts-by-multiplying-precision-and-recall-by-two-then-dividing-by-sum/visual.html) · [Rust](l067-11-calc-f1-score-from-counts-by-multiplying-precision-and-recall-by-two-then-dividing-by-sum/src/main.rs)
- 068 · [ROC AUC через пары](l068-11-calc-ranking-quality-as-share-of-correctly-ordered-pos-neg-pairs/visual.html) · [Rust](l068-11-calc-ranking-quality-as-share-of-correctly-ordered-pos-neg-pairs/src/main.rs)
- 069 · [Средняя точность поиска](l069-11-calc-average-precision-by-summing-precision-times-recall-increases/visual.html) · [Rust](l069-11-calc-average-precision-by-summing-precision-times-recall-increases/src/main.rs)
- 070 · [Редкий класс](l070-11-practice-checking-predictions-when-one-class-is-rare/visual.html) · [Rust](l070-11-practice-checking-predictions-when-one-class-is-rare/src/main.rs)

## 07. Соседи и наивный Байес

- 071 · [Поиск ближайшей точки](l071-12-calc-squared-example-dist-by-summing-squared-feature-diffs/visual.html) · [Rust](l071-12-calc-squared-example-dist-by-summing-squared-feature-diffs/src/main.rs)
- 072 · [Масштаб признаков](l072-12-put-features-on-comparable-scales-before-measuring-dist/visual.html) · [Rust](l072-12-put-features-on-comparable-scales-before-measuring-dist/src/main.rs)
- 073 · [Сколько соседей голосует](l073-12-choose-how-many-nearby-examples-vote-for-class/visual.html) · [Rust](l073-12-choose-how-many-nearby-examples-vote-for-class/src/main.rs)
- 074 · [Стоимость полного поиска](l074-12-count-coord-comparisons-when-searching-all-training-points/visual.html) · [Rust](l074-12-count-coord-comparisons-when-searching-all-training-points/src/main.rs)
- 075 · [Масштаб и ближайший класс](l075-12-practice-class-voting-by-nearby-examples-after-feature-scaling/visual.html) · [Rust](l075-12-practice-class-voting-by-nearby-examples-after-feature-scaling/src/main.rs)
- 076 · [Байесовский классификатор](l076-13-calc-joint-class-and-feature-score-by-multiplying-probabilities/visual.html) · [Rust](l076-13-calc-joint-class-and-feature-score-by-multiplying-probabilities/src/main.rs)
- 077 · [Частота класса](l077-13-estimate-class-probabilities-as-class-counts-divided-by-training-size/visual.html) · [Rust](l077-13-estimate-class-probabilities-as-class-counts-divided-by-training-size/src/main.rs)
- 078 · [Сглаживание частот](l078-13-avoid-zero-word-probabilities-by-adding-one-to-counts/visual.html) · [Rust](l078-13-avoid-zero-word-probabilities-by-adding-one-to-counts/src/main.rs)
- 079 · [Классификация текста](l079-13-practice-choosing-text-class-by-word-probabilities/visual.html) · [Rust](l079-13-practice-choosing-text-class-by-word-probabilities/src/main.rs)

## 08. Деревья и ансамбли

- 080 · [Энтропия классов](l080-14-calc-class-entropy-as-neg-sum-of-shares-times-logarithms/visual.html) · [Rust](l080-14-calc-class-entropy-as-neg-sum-of-shares-times-logarithms/src/main.rs)
- 081 · [Смешанность Джини](l081-14-calc-class-mixing-as-one-minus-sum-of-squared-class-shares/visual.html) · [Rust](l081-14-calc-class-mixing-as-one-minus-sum-of-squared-class-shares/src/main.rs)
- 082 · [Порог дерева](l082-14-choose-threshold-that-best-separates-classes/visual.html) · [Rust](l082-14-choose-threshold-that-best-separates-classes/src/main.rs)
- 083 · [Глубина и переобучение](l083-14-compare-training-and-new-data-errors-as-tree-grows/visual.html) · [Rust](l083-14-compare-training-and-new-data-errors-as-tree-grows/src/main.rs)
- 084 · [Решение по дереву](l084-14-practice-threshold-tree-with-class-separation-and-depth-limit/visual.html) · [Rust](l084-14-practice-threshold-tree-with-class-separation-and-depth-limit/src/main.rs)
- 085 · [Выборка с возвращением](l085-15-create-bootstrap-training-samples-by-drawing-examples-with-replacement/visual.html) · [Rust](l085-15-create-bootstrap-training-samples-by-drawing-examples-with-replacement/src/main.rs)
- 086 · [Разные подвыборки](l086-15-train-several-models-on-different-resampled-data/visual.html) · [Rust](l086-15-train-several-models-on-different-resampled-data/src/main.rs)
- 087 · [Голосование](l087-15-choose-class-by-majority-of-model-votes/visual.html) · [Rust](l087-15-choose-class-by-majority-of-model-votes/src/main.rs)
- 088 · [Смещение и разброс](l088-15-measure-average-prediction-offset-and-prediction-spread/visual.html) · [Rust](l088-15-measure-average-prediction-offset-and-prediction-spread/src/main.rs)
- 089 · [Ансамбль порогов](l089-15-practice-models-trained-on-resampled-data-and-majority-voting/visual.html) · [Rust](l089-15-practice-models-trained-on-resampled-data-and-majority-voting/src/main.rs)
- 090 · [Деревья исправляют остатки](l090-16-fit-next-tree-to-errors-of-current-predictions/visual.html) · [Rust](l090-16-fit-next-tree-to-errors-of-current-predictions/src/main.rs)
- 091 · [Симметричное дерево](l091-16-predict-tree-output-by-choosing-leaf-with-shared-threshold-tests/visual.html) · [Rust](l091-16-predict-tree-output-by-choosing-leaf-with-shared-threshold-tests/src/main.rs)
- 092 · [Кодирование по прошлому](l092-16-encode-categories-as-average-previous-targets-with-prior-weight/visual.html) · [Rust](l092-16-encode-categories-as-average-previous-targets-with-prior-weight/src/main.rs)
- 093 · [Поправка без подсматривания](l093-16-correct-errors-using-models-trained-only-on-earlier-rows/visual.html) · [Rust](l093-16-correct-errors-using-models-trained-only-on-earlier-rows/src/main.rs)
- 094 · [Категории и бустинг](l094-16-combine-earlier-category-averages-with-shared-level-threshold-trees/visual.html) · [Rust](l094-16-combine-earlier-category-averages-with-shared-level-threshold-trees/src/main.rs)

## 09. Валидация, кластеры и PCA

- 095 · [Разбиение по группам](l095-17-take-turns-holding-out-each-data-group-for-validation/visual.html) · [Rust](l095-17-take-turns-holding-out-each-data-group-for-validation/src/main.rs)
- 096 · [Стратификация](l096-17-keep-class-shares-similar-across-data-groups/visual.html) · [Rust](l096-17-keep-class-shares-similar-across-data-groups/src/main.rs)
- 097 · [Вложенная проверка](l097-17-choose-settings-on-inner-data-groups-and-check-on-outer-groups/visual.html) · [Rust](l097-17-choose-settings-on-inner-data-groups-and-check-on-outer-groups/src/main.rs)
- 098 · [Подготовка внутри разбиения](l098-17-fit-feature-preparation-only-on-current-training-group/visual.html) · [Rust](l098-17-fit-feature-preparation-only-on-current-training-group/src/main.rs)
- 099 · [Честный выбор соседей](l099-17-practice-nested-data-splits-with-class-balance-and-no-answer-leakage/visual.html) · [Rust](l099-17-practice-nested-data-splits-with-class-balance-and-no-answer-leakage/src/main.rs)
- 100 · [Центр группы](l100-18-calc-group-center-by-averaging-point-coords/visual.html) · [Rust](l100-18-calc-group-center-by-averaging-point-coords/src/main.rs)
- 101 · [Начальные центры](l101-18-choose-starting-centers-for-grouping-nearby-points/visual.html) · [Rust](l101-18-choose-starting-centers-for-grouping-nearby-points/src/main.rs)
- 102 · [Разброс внутри группы](l102-18-calc-within-group-spread-as-sum-of-squared-dists-to-centers/visual.html) · [Rust](l102-18-calc-within-group-spread-as-sum-of-squared-dists-to-centers/src/main.rs)
- 103 · [Число кластеров](l103-18-choose-group-count-by-comparing-squared-dist-sums/visual.html) · [Rust](l103-18-choose-group-count-by-comparing-squared-dist-sums/src/main.rs)
- 104 · [Один раунд k-means](l104-18-practice-assigning-points-to-nearest-centers-and-updating-centers/visual.html) · [Rust](l104-18-practice-assigning-points-to-nearest-centers-and-updating-centers/src/main.rs)
- 105 · [Центрирование](l105-19-center-feature-values-by-subtracting-training-mean/visual.html) · [Rust](l105-19-center-feature-values-by-subtracting-training-mean/src/main.rs)
- 106 · [Ковариация](l106-19-calc-covariance-by-multiplying-paired-diffs-from-mean-then-dividing-sum/visual.html) · [Rust](l106-19-calc-covariance-by-multiplying-paired-diffs-from-mean-then-dividing-sum/src/main.rs)
- 107 · [Направление разброса](l107-19-find-principal-direction-by-maximizing-projected-point-spread/visual.html) · [Rust](l107-19-find-principal-direction-by-maximizing-projected-point-spread/src/main.rs)
- 108 · [Доля объяснённой дисперсии](l108-19-calc-explained-spread-share-by-dividing-direction-spread-by-total/visual.html) · [Rust](l108-19-calc-explained-spread-share-by-dividing-direction-spread-by-total/src/main.rs)
- 109 · [Проекция на главную ось](l109-19-practice-centering-points-and-projecting-onto-largest-spread-direction/visual.html) · [Rust](l109-19-practice-centering-points-and-projecting-onto-largest-spread-direction/src/main.rs)

## 10. Граф вычислений и нейросети

- 110 · [Прямой проход по графу](l110-20-calc-forward-result-by-evaluating-intermediate-operations-in-order/visual.html) · [Rust](l110-20-calc-forward-result-by-evaluating-intermediate-operations-in-order/src/main.rs)
- 111 · [Обратный проход](l111-20-calc-input-influence-by-passing-output-slopes-back-through-operations/visual.html) · [Rust](l111-20-calc-input-influence-by-passing-output-slopes-back-through-operations/src/main.rs)
- 112 · [Вклад каждой ветви](l112-20-calc-total-input-influence-by-adding-all-path-contributions/visual.html) · [Rust](l112-20-calc-total-input-influence-by-adding-all-path-contributions/src/main.rs)
- 113 · [Градиент через tanh](l113-20-practice-forward-values-and-backward-rates-of-change/visual.html) · [Rust](l113-20-practice-forward-values-and-backward-rates-of-change/src/main.rs)
- 114 · [Два нейрона](l114-21-calc-layer-output-by-summing-weighted-inputs-and-adding-constant-weights/visual.html) · [Rust](l114-21-calc-layer-output-by-summing-weighted-inputs-and-adding-constant-weights/src/main.rs)
- 115 · [Роль веса и смещения](l115-21-identify-adjustable-input-and-constant-weights-in-network/visual.html) · [Rust](l115-21-identify-adjustable-input-and-constant-weights-in-network/src/main.rs)
- 116 · [ReLU](l116-21-calc-rectified-activation-by-replacing-neg-outputs-with-zero/visual.html) · [Rust](l116-21-calc-rectified-activation-by-replacing-neg-outputs-with-zero/src/main.rs)
- 117 · [Симметрия нейронов](l117-21-break-neuron-symmetry-by-choosing-different-starting-weights/visual.html) · [Rust](l117-21-break-neuron-symmetry-by-choosing-different-starting-weights/src/main.rs)
- 118 · [Шаг по мини-батчу](l118-21-update-network-using-average-error-slopes-from-small-example-group/visual.html) · [Rust](l118-21-update-network-using-average-error-slopes-from-small-example-group/src/main.rs)
- 119 · [Нелинейная граница XOR](l119-21-practice-training-several-weighted-layers-with-nonlinear-outputs/visual.html) · [Rust](l119-21-practice-training-several-weighted-layers-with-nonlinear-outputs/src/main.rs)
- 120 · [Два пути от входа к ответу](l120-22-calc-output-change-for-each-input-by-reversing-operations/visual.html) · [Rust](l120-22-calc-output-change-for-each-input-by-reversing-operations/src/main.rs)
- 121 · [Совместимость форм](l121-22-check-matrix-dimensions-before-and-after-multiplication/visual.html) · [Rust](l121-22-check-matrix-dimensions-before-and-after-multiplication/src/main.rs)
- 122 · [Общее смещение](l122-22-shift-matrix-rows-by-adding-same-constant-weight-vec-to-each-row/visual.html) · [Rust](l122-22-shift-matrix-rows-by-adding-same-constant-weight-vec-to-each-row/src/main.rs)
- 123 · [Сверка градиента](l123-22-compare-formula-rates-of-change-with-nearby-value-estimates/visual.html) · [Rust](l123-22-compare-formula-rates-of-change-with-nearby-value-estimates/src/main.rs)
- 124 · [Градиент произведения матриц](l124-22-practice-reversing-operations-and-checking-input-rates-of-change/visual.html) · [Rust](l124-22-practice-reversing-operations-and-checking-input-rates-of-change/src/main.rs)
- 328 · [Обмен памяти на повторный расчёт · Activation checkpointing / recomputation](l328-69-activation-checkpointing/visual.html) · [Rust](l328-69-activation-checkpointing/src/main.rs)

## 11. Обучение и численная точность

- 125 · [SGD](l125-23-update-linear-weight-after-each-training-example/visual.html) · [Rust](l125-23-update-linear-weight-after-each-training-example/src/main.rs)
- 126 · [Инерция](l126-23-calc-momentum-update-by-combining-current-slope-and-past-direction/visual.html) · [Rust](l126-23-calc-momentum-update-by-combining-current-slope-and-past-direction/src/main.rs)
- 127 · [Адаптивный шаг Adam](l127-23-calc-adaptive-update-from-running-means-of-slopes-and-squared-slopes/visual.html) · [Rust](l127-23-calc-adaptive-update-from-running-means-of-slopes-and-squared-slopes/src/main.rs)
- 330 · [Постепенный разгон шага · Warmup](l330-69-warmup/visual.html) · [Rust](l330-69-warmup/src/main.rs)
- 293 · [Убывание шага по косинусу · Cosine decay](l293-69-cosine-decay/visual.html) · [Rust](l293-69-cosine-decay/src/main.rs)
- 128 · [Центрирование перед обучением](l128-23-center-training-feature-by-subtracting-its-mean-before-model-update/visual.html) · [Rust](l128-23-center-training-feature-by-subtracting-its-mean-before-model-update/src/main.rs)
- 129 · [Ограничение градиента](l129-23-prevent-large-updates-by-clamping-error-slopes-to-symmetric-interval/visual.html) · [Rust](l129-23-prevent-large-updates-by-clamping-error-slopes-to-symmetric-interval/src/main.rs)
- 265 · [Общая норма градиента · Global gradient clipping](l265-61-global-gradient-clipping/visual.html) · [Rust](l265-61-global-gradient-clipping/src/main.rs)
- 327 · [Накопление по микробатчам · Gradient accumulation](l327-69-gradient-accumulation/visual.html) · [Rust](l327-69-gradient-accumulation/src/main.rs)
- 266 · [Затухание весов · Weight decay в AdamW](l266-61-adamw-weight-decay/visual.html) · [Rust](l266-61-adamw-weight-decay/src/main.rs)
- 130 · [Ранняя остановка](l130-23-stop-when-error-on-validation-data-no-longer-improves/visual.html) · [Rust](l130-23-stop-when-error-on-validation-data-no-longer-improves/src/main.rs)
- 131 · [Стабильность оптимизации](l131-23-practice-stable-weight-updates-and-stopping-on-validation-error/visual.html) · [Rust](l131-23-practice-stable-weight-updates-and-stopping-on-validation-error/src/main.rs)
- 250 · [Устройство float32](l250-55-calc-float32-arithmetic-using-integer-bits/visual.html) · [Rust](l250-55-calc-float32-arithmetic-using-integer-bits/src/main.rs)
- 313 · [Округление до BF16 · BF16](l313-69-bf16/visual.html) · [Rust](l313-69-bf16/src/main.rs)
- 329 · [Точность накопителя · Mixed precision](l329-69-mixed-precision/visual.html) · [Rust](l329-69-mixed-precision/src/main.rs)

## 12. Свёртки и распознавание цифр

- 132 · [Отклик фильтра](l132-24-calc-image-filter-response-by-summing-weighted-local-pixels/visual.html) · [Rust](l132-24-calc-image-filter-response-by-summing-weighted-local-pixels/src/main.rs)
- 133 · [Шаг свёртки](l133-24-move-pixel-filter-by-fixed-step-across-image/visual.html) · [Rust](l133-24-move-pixel-filter-by-fixed-step-across-image/src/main.rs)
- 134 · [Нулевая рамка](l134-24-preserve-image-border-context-by-surrounding-image-with-zeros/visual.html) · [Rust](l134-24-preserve-image-border-context-by-surrounding-image-with-zeros/src/main.rs)
- 135 · [Max pooling](l135-24-reduce-image-size-by-taking-local-window-maxima/visual.html) · [Rust](l135-24-reduce-image-size-by-taking-local-window-maxima/src/main.rs)
- 136 · [Один фильтр везде](l136-24-reuse-same-pixel-filter-to-find-local-image-patterns/visual.html) · [Rust](l136-24-reuse-same-pixel-filter-to-find-local-image-patterns/src/main.rs)
- 137 · [Свёртка и уменьшение карты](l137-24-practice-sliding-image-filter-zero-borders-and-local-maxima/visual.html) · [Rust](l137-24-practice-sliding-image-filter-zero-borders-and-local-maxima/src/main.rs)
- 243 · [Ближайшая средняя цифра](l243-48-classify-mnist-digits-by-nearest-class-mean/visual.html) · [Rust](l243-48-classify-mnist-digits-by-nearest-class-mean/src/main.rs)
- 244 · [Линейная модель MNIST](l244-49-classify-mnist-with-linear-softmax/visual.html) · [Rust](l244-49-classify-mnist-with-linear-softmax/src/main.rs)
- 245 · [Скрытый слой MNIST](l245-50-classify-mnist-with-hidden-layer/visual.html) · [Rust](l245-50-classify-mnist-with-hidden-layer/src/main.rs)
- 246 · [Свёрточная сеть MNIST](l246-51-classify-mnist-with-convolutional-network/visual.html) · [Rust](l246-51-classify-mnist-with-convolutional-network/src/main.rs)

## 13. Память последовательности и сигналы

- 138 · [Память RNN](l138-25-calc-memory-states-by-applying-tanh-to-weighted-input-plus-weighted-previous-state/visual.html) · [Rust](l138-25-calc-memory-states-by-applying-tanh-to-weighted-input-plus-weighted-previous-state/src/main.rs)
- 139 · [Градиент через время](l139-25-calc-memory-parameter-influence-by-passing-error-changes-back-in-time/visual.html) · [Rust](l139-25-calc-memory-parameter-influence-by-passing-error-changes-back-in-time/src/main.rs)
- 140 · [Вентиль памяти LSTM](l140-25-calc-lstm-memory-and-output-by-mixing-old-memory-with-candidate-then-gating-output/visual.html) · [Rust](l140-25-calc-lstm-memory-and-output-by-mixing-old-memory-with-candidate-then-gating-output/src/main.rs)
- 141 · [Смешивание в GRU](l141-25-calc-gru-state-by-mixing-previous-state-with-candidate-using-update-fraction/visual.html) · [Rust](l141-25-calc-gru-state-by-mixing-previous-state-with-candidate-using-update-fraction/src/main.rs)
- 142 · [Причинная свёртка](l142-26-calc-causal-filter-output-by-summing-weighted-current-and-spaced-past-values/visual.html) · [Rust](l142-26-calc-causal-filter-output-by-summing-weighted-current-and-spaced-past-values/src/main.rs)
- 143 · [Расширенная свёртка](l143-26-expand-filter-history-by-increasing-gaps-between-used-past-values/visual.html) · [Rust](l143-26-expand-filter-history-by-increasing-gaps-between-used-past-values/src/main.rs)
- 144 · [Управляемый сигнал](l144-26-calc-gated-signal-as-tanh-times-sigmoid-share/visual.html) · [Rust](l144-26-calc-gated-signal-as-tanh-times-sigmoid-share/src/main.rs)
- 145 · [Остаточная и выходная ветви](l145-26-calc-input-plus-transform-and-separate-transform-output/visual.html) · [Rust](l145-26-calc-input-plus-transform-and-separate-transform-output/src/main.rs)
- 146 · [Следующий отсчёт звука](l146-26-calc-probability-of-next-sound-sample-from-history/visual.html) · [Rust](l146-26-calc-probability-of-next-sound-sample-from-history/src/main.rs)
- 212 · [Затухающая память](l212-40-calc-memory-states-by-repeatedly-adding-weighted-input-to-retained-previous-state/visual.html) · [Rust](l212-40-calc-memory-states-by-repeatedly-adding-weighted-input-to-retained-previous-state/src/main.rs)
- 213 · [Управляемый сброс](l213-40-calc-memory-states-by-adding-input-to-retained-state-or-resetting-to-input/visual.html) · [Rust](l213-40-calc-memory-states-by-adding-input-to-retained-state-or-resetting-to-input/src/main.rs)
- 214 · [Два режима памяти](l214-40-calc-memory-states-by-adding-input-to-retained-state-or-resetting-to-input/visual.html) · [Rust](l214-40-calc-memory-states-by-adding-input-to-retained-state-or-resetting-to-input/src/main.rs)
- 340 · [Как вход меняет время хранения · Selective state space model (SSM)](l340-70-selective-state-space-model/visual.html) · [Rust](l340-70-selective-state-space-model/src/main.rs)

## 14. Токены, словари и эмбеддинги

- 147 · [Символы и байты UTF-8](l147-27-encode-unicode-characters-as-utf8-bytes/visual.html) · [Rust](l147-27-encode-unicode-characters-as-utf8-bytes/src/main.rs)
- 148 · [Обучение BPE](l148-27-train-text-tokenizer-by-repeatedly-merging-most-frequent-adjacent-pair/visual.html) · [Rust](l148-27-train-text-tokenizer-by-repeatedly-merging-most-frequent-adjacent-pair/src/main.rs)
- 149 · [Обратимый BPE](l149-27-encode-and-decode-text-using-learned-pair-merges/visual.html) · [Rust](l149-27-encode-and-decode-text-using-learned-pair-merges/src/main.rs)
- 150 · [Границы сообщения](l150-27-serialize-chat-message-by-adding-start-role-and-end-markers/visual.html) · [Rust](l150-27-serialize-chat-message-by-adding-start-role-and-end-markers/src/main.rs)
- 151 · [Длина после BPE](l151-27-compare-byte-splitting-and-learned-text-pieces-on-new-strings/visual.html) · [Rust](l151-27-compare-byte-splitting-and-learned-text-pieces-on-new-strings/src/main.rs)
- 152 · [Словарь слов](l152-28-encode-text-pieces-by-assigning-vocabulary-identifiers/visual.html) · [Rust](l152-28-encode-text-pieces-by-assigning-vocabulary-identifiers/src/main.rs)
- 153 · [Номера служебных токенов](l153-28-reserve-identifiers-for-unknown-words-and-sequence-boundaries/visual.html) · [Rust](l153-28-reserve-identifiers-for-unknown-words-and-sequence-boundaries/src/main.rs)
- 154 · [Поиск эмбеддинга](l154-28-create-word-vec-representations-as-numeric-coord-lists/visual.html) · [Rust](l154-28-create-word-vec-representations-as-numeric-coord-lists/src/main.rs)
- 155 · [Сходство представлений](l155-28-calc-word-vec-similarity-by-multiplying-matching-coords-then-adding/visual.html) · [Rust](l155-28-calc-word-vec-similarity-by-multiplying-matching-coords-then-adding/src/main.rs)
- 156 · [Обучение эмбеддингов](l156-28-practice-text-piece-identifiers-and-word-coord-vecs/visual.html) · [Rust](l156-28-practice-text-piece-identifiers-and-word-coord-vecs/src/main.rs)
- 251 · [BPE по рангам](l251-56-tokenize-by-byte-pair-merges/visual.html) · [Rust](l251-56-tokenize-by-byte-pair-merges/src/main.rs)
- 252 · [Лучший путь Unigram](l252-57-tokenize-with-sentencepiece-unigram/visual.html) · [Rust](l252-57-tokenize-with-sentencepiece-unigram/src/main.rs)
- 289 · [Пропорции источников · Data mixture](l289-72-data-mixture/visual.html) · [Rust](l289-72-data-mixture/src/main.rs)

## 15. Языковая модель и обучение на именах

- 157 · [Биграмма](l157-29-predict-next-text-piece-from-adjacent-pair-counts/visual.html) · [Rust](l157-29-predict-next-text-piece-from-adjacent-pair-counts/src/main.rs)
- 158 · [Потеря по последовательности](l158-29-calc-next-token-loss-as-average-neg-log-correct-token-probability/visual.html) · [Rust](l158-29-calc-next-token-loss-as-average-neg-log-correct-token-probability/src/main.rs)
- 159 · [Перплексия](l159-29-calc-perplexity-as-e-to-average-neg-log-probability/visual.html) · [Rust](l159-29-calc-perplexity-as-e-to-average-neg-log-probability/src/main.rs)
- 160 · [Выбор по вероятностям](l160-29-randomly-choose-next-text-piece-according-to-probabilities/visual.html) · [Rust](l160-29-randomly-choose-next-text-piece-according-to-probabilities/src/main.rs)
- 161 · [Сглаженная биграмма](l161-29-practice-pair-count-language-model-error-and-text-generation/visual.html) · [Rust](l161-29-practice-pair-count-language-model-error-and-text-generation/src/main.rs)
- 247 · [Makemore на CPU](l247-52-generate-names-with-makemore-mlp/visual.html) · [Rust](l247-52-generate-names-with-makemore-mlp/src/main.rs)
- 249 · [BatchNorm в двух режимах](l249-54-makemore-batch-normalization/visual.html) · [Rust](l249-54-makemore-batch-normalization/src/main.rs)
- 267 · [NUMA · процессор и локальность памяти](l267-62-numa-memory-locality/visual.html) · [Rust](l267-62-numa-memory-locality/src/main.rs)
- 268 · [Объединение ядер · CUDA kernel fusion (fused)](l268-62-cuda-kernel-fusion/visual.html) · [Rust](l268-62-cuda-kernel-fusion/src/main.rs)
- 248 · [Батч на GPU](l248-53-train-makemore-mlp-with-cutile/visual.html) · [Rust](l248-53-train-makemore-mlp-with-cutile/src/main.rs)

## 16. Распределение работы между устройствами

- 315 · [Делим батч между репликами · Data parallelism (DP)](l315-77-data-parallelism/visual.html) · [Rust](l315-77-data-parallelism/src/main.rs)
- 316 · [Делим матрицу по столбцам · Tensor parallelism (TP)](l316-77-tensor-parallelism/visual.html) · [Rust](l316-77-tensor-parallelism/src/main.rs)
- 317 · [Простой конвейера · Pipeline parallelism (PP)](l317-77-pipeline-parallelism/visual.html) · [Rust](l317-77-pipeline-parallelism/src/main.rs)
- 345 · [Совмещаем обмен и вычисления · DualPipe / computation–communication overlap](l345-77-dualpipe/visual.html) · [Rust](l345-77-dualpipe/src/main.rs)

## 17. Поиск и ответы по документам

- 162 · [Индекс документов](l162-30-find-documents-containing-query-words/visual.html) · [Rust](l162-30-find-documents-containing-query-words/src/main.rs)
- 163 · [TF-IDF](l163-30-calc-word-importance-by-weighting-frequency-with-document-rarity/visual.html) · [Rust](l163-30-calc-word-importance-by-weighting-frequency-with-document-rarity/src/main.rs)
- 164 · [Косинус запроса](l164-30-calc-query-document-cos-of-angle-between-vecs/visual.html) · [Rust](l164-30-calc-query-document-cos-of-angle-between-vecs/src/main.rs)
- 165 · [Ранжирование](l165-30-select-documents-with-highest-scores/visual.html) · [Rust](l165-30-select-documents-with-highest-scores/src/main.rs)
- 166 · [Поиск по косинусу](l166-30-practice-document-search-by-word-matches-rarity-and-vec-direction/visual.html) · [Rust](l166-30-practice-document-search-by-word-matches-rarity-and-vec-direction/src/main.rs)
- 269 · [Инвертированный индекс · пересечение списков](l269-63-inverted-index/visual.html) · [Rust](l269-63-inverted-index/src/main.rs)
- 270 · [LSM-tree · обновление поискового индекса](l270-63-lsm-tree/visual.html) · [Rust](l270-63-lsm-tree/src/main.rs)
- 271 · [IVF-Flat · поиск по группам векторов](l271-63-ivf-flat/visual.html) · [Rust](l271-63-ivf-flat/src/main.rs)
- 272 · [HNSW · поиск по слоям графа](l272-63-hnsw-search/visual.html) · [Rust](l272-63-hnsw-search/src/main.rs)
- 273 · [NVIDIA cuVS · пакетный поиск на GPU](l273-63-nvidia-cuvs/visual.html) · [Rust](l273-63-nvidia-cuvs/src/main.rs)
- 204 · [Поиск перед ответом](l204-38-provide-found-document-fragment-as-answer-context/visual.html) · [Rust](l204-38-provide-found-document-fragment-as-answer-context/src/main.rs)
- 205 · [Бюджет контекста](l205-38-limit-found-fragment-count-to-fit-answer-context/visual.html) · [Rust](l205-38-limit-found-fragment-count-to-fit-answer-context/src/main.rs)
- 206 · [Источник утверждения](l206-38-include-source-document-identifier-in-answer/visual.html) · [Rust](l206-38-include-source-document-identifier-in-answer/src/main.rs)
- 207 · [Порог надёжности поиска](l207-38-decline-answer-when-source-match-score-is-too-low/visual.html) · [Rust](l207-38-decline-answer-when-source-match-score-is-too-low/src/main.rs)
- 208 · [Ответ по документам](l208-38-practice-answers-from-found-documents-with-source-checks/visual.html) · [Rust](l208-38-practice-answers-from-found-documents-with-source-checks/src/main.rs)
- 299 · [Доступность факта в длинном тексте · Long context](l299-75-long-context/visual.html) · [Rust](l299-75-long-context/src/main.rs)

## 18. Диффузия и обучение с подкреплением

- 209 · [Подмешивание шума](l209-39-calc-noisy-signal-by-mixing-signal-and-noise-using-square-roots-of-variance-shares/visual.html) · [Rust](l209-39-calc-noisy-signal-by-mixing-signal-and-noise-using-square-roots-of-variance-shares/src/main.rs)
- 210 · [Прогноз шума](l210-39-train-weighted-input-model-to-predict-added-noise/visual.html) · [Rust](l210-39-train-weighted-input-model-to-predict-added-noise/src/main.rs)
- 211 · [Обратный шаг](l211-39-recover-clean-signal-by-subtracting-scaled-noise-then-dividing-by-signal-scale/visual.html) · [Rust](l211-39-recover-clean-signal-by-subtracting-scaled-noise-then-dividing-by-signal-scale/src/main.rs)
- 215 · [Состояние и цель](l215-41-describe-agent-position-and-available-world-states/visual.html) · [Rust](l215-41-describe-agent-position-and-available-world-states/src/main.rs)
- 216 · [Переход с границей](l216-41-move-agent-left-or-right-within-world-boundaries/visual.html) · [Rust](l216-41-move-agent-left-or-right-within-world-boundaries/src/main.rs)
- 217 · [Награда за путь](l217-41-assign-reward-to-agent-state-transition/visual.html) · [Rust](l217-41-assign-reward-to-agent-state-transition/src/main.rs)
- 218 · [Жадный выбор действия](l218-41-choose-action-with-highest-estimated-reward/visual.html) · [Rust](l218-41-choose-action-with-highest-estimated-reward/src/main.rs)
- 219 · [Исследование среды](l219-41-balance-exploration-and-known-rewards-by-sometimes-choosing-random-action/visual.html) · [Rust](l219-41-balance-exploration-and-known-rewards-by-sometimes-choosing-random-action/src/main.rs)
- 220 · [Обучение ценности действий](l220-41-practice-learning-action-values-from-movement-and-rewards/visual.html) · [Rust](l220-41-practice-learning-action-values-from-movement-and-rewards/src/main.rs)
- 274 · [Actor-Critic · действие и оценка](l274-64-actor-critic/visual.html) · [Rust](l274-64-actor-critic/src/main.rs)
- 254 · [PPO-Clip · Proximal Policy Optimization](l254-59-train-agent-with-ppo-clip/visual.html) · [Rust](l254-59-train-agent-with-ppo-clip/src/main.rs)
- 306 · [Ответы старой политики · On-policy / off-policy](l306-79-on-policy/visual.html) · [Rust](l306-79-on-policy/src/main.rs)

## 19. Оценка, сохранение и запуск модели

- 221 · [Сдвиг среднего](l221-42-compare-feature-means-to-detect-changed-data/visual.html) · [Rust](l221-42-compare-feature-means-to-detect-changed-data/src/main.rs)
- 222 · [Калибровка](l222-42-check-probability-calibration-by-comparing-predictions-with-event-frequencies/visual.html) · [Rust](l222-42-check-probability-calibration-by-comparing-predictions-with-event-frequencies/src/main.rs)
- 223 · [Качество по подгруппам](l223-42-compare-prediction-errors-across-data-subgroups/visual.html) · [Rust](l223-42-compare-prediction-errors-across-data-subgroups/src/main.rs)
- 224 · [Цена одной ошибки](l224-42-explain-what-small-test-samples-cannot-establish/visual.html) · [Rust](l224-42-explain-what-small-test-samples-cannot-establish/src/main.rs)
- 225 · [Несколько проверок качества](l225-42-practice-checking-data-changes-probabilities-and-subgroup-errors/visual.html) · [Rust](l225-42-practice-checking-data-changes-probabilities-and-subgroup-errors/src/main.rs)
- 226 · [Сохранение параметров](l226-43-save-model-weights-in-defined-file-fields/visual.html) · [Rust](l226-43-save-model-weights-in-defined-file-fields/src/main.rs)
- 227 · [Версия файла](l227-43-read-model-file-version-before-loading-weights/visual.html) · [Rust](l227-43-read-model-file-version-before-loading-weights/src/main.rs)
- 228 · [Проверка полей](l228-43-validate-model-field-count-and-reject-nonfinite-weights/visual.html) · [Rust](l228-43-validate-model-field-count-and-reject-nonfinite-weights/src/main.rs)
- 229 · [Две версии одной модели](l229-43-load-both-supported-old-and-new-model-file-versions/visual.html) · [Rust](l229-43-load-both-supported-old-and-new-model-file-versions/src/main.rs)
- 230 · [Проверка в новом процессе](l230-43-practice-saving-loading-and-validating-versioned-model-files/visual.html) · [Rust](l230-43-practice-saving-loading-and-validating-versioned-model-files/src/main.rs)
- 231 · [Контракт CSV](l231-44-define-csv-input-and-prediction-output-columns/visual.html) · [Rust](l231-44-define-csv-input-and-prediction-output-columns/src/main.rs)
- 232 · [Пакетный прогноз](l232-44-predict-values-for-several-csv-rows-in-one-run/visual.html) · [Rust](l232-44-predict-values-for-several-csv-rows-in-one-run/src/main.rs)
- 233 · [Диагностика строки](l233-44-report-invalid-input-with-its-row-number/visual.html) · [Rust](l233-44-report-invalid-input-with-its-row-number/src/main.rs)
- 234 · [Измерение времени](l234-44-measure-prediction-time-for-increasing-row-counts/visual.html) · [Rust](l234-44-measure-prediction-time-for-increasing-row-counts/src/main.rs)
- 235 · [От CSV к прогнозам](l235-44-practice-reading-csv-and-producing-predictions-from-command-line/visual.html) · [Rust](l235-44-practice-reading-csv-and-producing-predictions-from-command-line/src/main.rs)
- 236 · [Гистограмма признака](l236-45-detect-feature-distribution-changes-by-comparing-interval-counts/visual.html) · [Rust](l236-45-detect-feature-distribution-changes-by-comparing-interval-counts/src/main.rs)
- 237 · [Новые метки после запуска](l237-45-check-released-model-predictions-against-new-known-answers/visual.html) · [Rust](l237-45-check-released-model-predictions-against-new-known-answers/src/main.rs)
- 238 · [Хвост задержек](l238-45-measure-time-from-prediction-request-to-response/visual.html) · [Rust](l238-45-measure-time-from-prediction-request-to-response/src/main.rs)
- 239 · [Сигнал по порогу](l239-45-warn-when-data-change-score-exceeds-threshold/visual.html) · [Rust](l239-45-warn-when-data-change-score-exceeds-threshold/src/main.rs)
- 240 · [Мониторинг после запуска](l240-45-practice-monitoring-data-changes-errors-response-time-and-alerts/visual.html) · [Rust](l240-45-practice-monitoring-data-changes-errors-response-time-and-alerts/src/main.rs)
- 241 · [От обучения до теста](l241-46-project-compare-train-and-run-prediction-model/visual.html) · [Rust](l241-46-project-compare-train-and-run-prediction-model/src/main.rs)
- 242 · [Разбор ошибки поиска](l242-47-project-compare-solution-methods-and-explain-errors/visual.html) · [Rust](l242-47-project-compare-solution-methods-and-explain-errors/src/main.rs)
- 359 · [Ошибка или отказ от догадки · Hallucination / abstention](l359-80-hallucination/visual.html) · [Rust](l359-80-hallucination/src/main.rs)
- 365 · [Лишние отказы · Refusal / over-refusal](l365-80-refusal/visual.html) · [Rust](l365-80-refusal/src/main.rs)

## 20. Внимание и выбор токенов

- 167 · [Проекция запроса](l167-31-transform-position-coords-into-search-query-vec/visual.html) · [Rust](l167-31-transform-position-coords-into-search-query-vec/src/main.rs)
- 168 · [Оценка ключа](l168-31-compare-query-with-position-key-by-multiplying-coords/visual.html) · [Rust](l168-31-compare-query-with-position-key-by-multiplying-coords/src/main.rs)
- 169 · [Смесь значений](l169-31-calc-context-by-combining-value-vecs-with-weights/visual.html) · [Rust](l169-31-calc-context-by-combining-value-vecs-with-weights/src/main.rs)
- 170 · [Масштабирование внимания](l170-31-calc-scaled-match-score-by-multiplying-query-and-key-then-dividing-sum/visual.html) · [Rust](l170-31-calc-scaled-match-score-by-multiplying-query-and-key-then-dividing-sum/src/main.rs)
- 171 · [Softmax](l171-31-calc-probability-weights-by-exponentiating-scores-and-dividing-by-sum/visual.html) · [Rust](l171-31-calc-probability-weights-by-exponentiating-scores-and-dividing-by-sum/src/main.rs)
- 300 · [Управление случайностью · Temperature](l300-71-temperature/visual.html) · [Rust](l300-71-temperature/src/main.rs)
- 324 · [Оставляем фиксированное число токенов · Top-k sampling](l324-71-top-k-sampling/visual.html) · [Rust](l324-71-top-k-sampling/src/main.rs)
- 301 · [Порог накопленной вероятности · Top-p / nucleus sampling](l301-71-top-p/visual.html) · [Rust](l301-71-top-p/src/main.rs)
- 172 · [Маска будущего](l172-31-forbid-using-future-text-positions-in-context/visual.html) · [Rust](l172-31-forbid-using-future-text-positions-in-context/src/main.rs)
- 173 · [Причинное внимание](l173-31-practice-query-key-matching-and-weighted-sums-of-values/visual.html) · [Rust](l173-31-practice-query-key-matching-and-weighted-sums-of-values/src/main.rs)
- 174 · [Контекст каждой позиции](l174-32-build-each-position-context-from-other-positions-in-sequence/visual.html) · [Rust](l174-32-build-each-position-context-from-other-positions-in-sequence/src/main.rs)
- 337 · [Куда уходит вес внимания · Attention sink](l337-73-attention-sink/visual.html) · [Rust](l337-73-attention-sink/src/main.rs)

## 21. Transformer и зрение

- 175 · [Остаточная связь · Residual connection](l175-32-calc-output-by-adding-original-input-to-transformed-output/visual.html) · [Rust](l175-32-calc-output-by-adding-original-input-to-transformed-output/src/main.rs)
- 275 · [Остаточный поток · Residual stream](l275-65-residual-stream/visual.html) · [Rust](l275-65-residual-stream/src/main.rs)
- 176 · [LayerNorm](l176-32-normalize-coords-by-subtracting-mean-and-dividing-by-root-mean-square/visual.html) · [Rust](l176-32-normalize-coords-by-subtracting-mean-and-dividing-by-root-mean-square/src/main.rs)
- 322 · [Где нормализовать поток · Pre-norm / post-norm](l322-73-pre-norm/visual.html) · [Rust](l322-73-pre-norm/src/main.rs)
- 177 · [Преобразование позиции](l177-32-calc-position-layer-output-by-weighted-coord-transformation/visual.html) · [Rust](l177-32-calc-position-layer-output-by-weighted-coord-transformation/src/main.rs)
- 178 · [Блок Transformer](l178-32-practice-context-mixing-input-addition-and-coord-transformation/visual.html) · [Rust](l178-32-practice-context-mixing-input-addition-and-coord-transformation/src/main.rs)
- 179 · [Изображение как токены](l179-33-extract-nonoverlapping-square-patches-from-square-image/visual.html) · [Rust](l179-33-extract-nonoverlapping-square-patches-from-square-image/src/main.rs)
- 180 · [Внимание между патчами](l180-33-mix-information-between-all-image-blocks-using-weights/visual.html) · [Rust](l180-33-mix-information-between-all-image-blocks-using-weights/src/main.rs)
- 181 · [Итоговый вектор изображения](l181-33-combine-image-block-information-into-one-summary-vec/visual.html) · [Rust](l181-33-combine-image-block-information-into-one-summary-vec/src/main.rs)
- 182 · [Двунаправленное внимание](l182-34-calc-visible-context-by-summing-states-weighted-by-exponentiated-coord-scores/visual.html) · [Rust](l182-34-calc-visible-context-by-summing-states-weighted-by-exponentiated-coord-scores/src/main.rs)
- 321 · [Запрос из другой последовательности · Cross-attention](l321-73-cross-attention/visual.html) · [Rust](l321-73-cross-attention/src/main.rs)
- 183 · [Маска заполнителя](l183-34-exclude-padding-positions-from-weighted-context/visual.html) · [Rust](l183-34-exclude-padding-positions-from-weighted-context/src/main.rs)
- 184 · [Восстановление пропуска](l184-34-predict-hidden-text-piece-from-surrounding-context/visual.html) · [Rust](l184-34-predict-hidden-text-piece-from-surrounding-context/src/main.rs)

## 22. От декодера к обучению GPT

- 185 · [Эмбеддинг и позиция](l185-35-create-position-aware-text-vecs-by-adding-text-and-position-vecs/visual.html) · [Rust](l185-35-create-position-aware-text-vecs-by-adding-text-and-position-vecs/src/main.rs)
- 186 · [Устойчивый softmax](l186-35-calc-softmax-probability-weights-by-exponentiating-shifted-scores-then-dividing-by-sum/visual.html) · [Rust](l186-35-calc-softmax-probability-weights-by-exponentiating-shifted-scores-then-dividing-by-sum/src/main.rs)
- 341 · [Мягкая граница логитов · Logit soft-capping](l341-73-logit-soft-capping/visual.html) · [Rust](l341-73-logit-soft-capping/src/main.rs)
- 187 · [Треугольная видимость](l187-35-calc-past-context-by-summing-current-and-past-values-weighted-by-query-key-matches/visual.html) · [Rust](l187-35-calc-past-context-by-summing-current-and-past-values-weighted-by-query-key-matches/src/main.rs)
- 277 · [FlashAttention · softmax по блокам](l277-65-flash-attention/visual.html) · [Rust](l277-65-flash-attention/src/main.rs)
- 343 · [Внимание по кольцу устройств · Ring Attention](l343-77-ring-attention/visual.html) · [Rust](l343-77-ring-attention/src/main.rs)
- 188 · [Несколько голов](l188-35-combine-contexts-from-several-query-key-comparisons/visual.html) · [Rust](l188-35-combine-contexts-from-several-query-key-comparisons/src/main.rs)
- 189 · [Один блок декодера](l189-35-calc-decoder-block-output-by-adding-past-context-and-transformed-normalized-values/visual.html) · [Rust](l189-35-calc-decoder-block-output-by-adding-past-context-and-transformed-normalized-values/src/main.rs)
- 190 · [Правильная цель сдвинута](l190-35-calc-next-token-loss-as-neg-log-of-target-probability-from-exponentiated-scores/visual.html) · [Rust](l190-35-calc-next-token-loss-as-neg-log-of-target-probability-from-exponentiated-scores/src/main.rs)
- 191 · [От номеров токенов к векторам](l191-35-calc-text-context-vecs-by-adding-position-and-weighted-past-context/visual.html) · [Rust](l191-35-calc-text-context-vecs-by-adding-position-and-weighted-past-context/src/main.rs)
- 192 · [Жадное продолжение](l192-35-convert-text-identifiers-to-context-then-to-next-token-scores/visual.html) · [Rust](l192-35-convert-text-identifiers-to-context-then-to-next-token-scores/src/main.rs)
- 193 · [Обучается только выход](l193-35-train-output-weights-while-keeping-context-model-fixed/visual.html) · [Rust](l193-35-train-output-weights-while-keeping-context-model-fixed/src/main.rs)
- 320 · [Одна матрица на вход и выход · Weight tying / tied embeddings](l320-73-weight-tying/visual.html) · [Rust](l320-73-weight-tying/src/main.rs)
- 253 · [GPT предсказывает символ](l253-58-build-gpt-from-scratch/visual.html) · [Rust](l253-58-build-gpt-from-scratch/src/main.rs)

## 23. Корпус, масштаб и оценка

- 287 · [Обучение на продолжениях · Pre-training](l287-72-pre-training/visual.html) · [Rust](l287-72-pre-training/src/main.rs)
- 291 · [Как разделить бюджет · Scaling laws](l291-72-scaling-laws/visual.html) · [Rust](l291-72-scaling-laws/src/main.rs)
- 278 · [HellaSwag · выбор продолжения](l278-66-hellaswag/visual.html) · [Rust](l278-66-hellaswag/src/main.rs)
- 292 · [Совпадения теста с обучением · Contamination / decontamination](l292-72-contamination/visual.html) · [Rust](l292-72-contamination/src/main.rs)
- 311 · [Успех среди нескольких попыток · Pass@1 и Pass@k](l311-72-pass-at-k/visual.html) · [Rust](l311-72-pass-at-k/src/main.rs)

## 24. Современные блоки и варианты внимания

- 194 · [RMSNorm](l194-36-normalize-vec-scale-by-dividing-coords-by-root-mean-square-then-applying-weights/visual.html) · [Rust](l194-36-normalize-vec-scale-by-dividing-coords-by-root-mean-square-then-applying-weights/src/main.rs)
- 195 · [Позиционный поворот RoPE](l195-36-rotate-vec-coord-pair-by-token-position/visual.html) · [Rust](l195-36-rotate-vec-coord-pair-by-token-position/src/main.rs)
- 298 · [Расширение диапазона RoPE · YaRN](l298-75-yarn/visual.html) · [Rust](l298-75-yarn/src/main.rs)
- 196 · [Группы голов GQA](l196-36-reduce-context-computation-by-sharing-keys-and-values-across-query-groups/visual.html) · [Rust](l196-36-reduce-context-computation-by-sharing-keys-and-values-across-query-groups/src/main.rs)
- 197 · [Нормализация запроса и ключа](l197-36-scale-query-and-key-vecs-by-their-root-mean-square/visual.html) · [Rust](l197-36-scale-query-and-key-vecs-by-their-root-mean-square/src/main.rs)
- 198 · [Вентиль SwiGLU](l198-36-calc-gated-layer-output-as-silu-gate-times-up-value/visual.html) · [Rust](l198-36-calc-gated-layer-output-as-silu-gate-times-up-value/src/main.rs)
- 336 · [Вентиль после внимания · Gated attention](l336-75-gated-attention/visual.html) · [Rust](l336-75-gated-attention/src/main.rs)
- 199 · [KV-cache на втором шаге](l199-36-avoid-recomputing-past-context-by-reusing-saved-keys-and-values/visual.html) · [Rust](l199-36-avoid-recomputing-past-context-by-reusing-saved-keys-and-values/src/main.rs)
- 338 · [Исправляем память по ключу · Linear attention / delta rule](l338-75-linear-attention/visual.html) · [Rust](l338-75-linear-attention/src/main.rs)
- 200 · [Выбор двух экспертов · Mixture of Experts (MoE)](l200-36-calc-selected-branch-output-by-combining-two-chosen-branches/visual.html) · [Rust](l200-36-calc-selected-branch-output-by-combining-two-chosen-branches/src/main.rs)
- 295 · [Плотный слой и выбор ветви · Dense model](l295-77-dense-model/visual.html) · [Rust](l295-77-dense-model/src/main.rs)
- 201 · [Сборка современного блока](l201-36-calc-sequence-block-output-by-normalizing-rotating-and-mixing-past-values-and-gated-features/visual.html) · [Rust](l201-36-calc-sequence-block-output-by-normalizing-rotating-and-mixing-past-values-and-gated-features/src/main.rs)

## 25. Адаптация и сжатие весов

- 202 · [Адаптер малого ранга](l202-37-adapt-model-weights-by-multiplying-small-matrices-then-adding-result/visual.html) · [Rust](l202-37-adapt-model-weights-by-multiplying-small-matrices-then-adding-result/src/main.rs)
- 203 · [Квантование INT8](l203-37-compress-model-weights-by-scaling-and-rounding-to-eight-bit-integers/visual.html) · [Rust](l203-37-compress-model-weights-by-scaling-and-rounding-to-eight-bit-integers/src/main.rs)
- 314 · [Форматы FP8 возле единицы · FP8](l314-76-fp8/visual.html) · [Rust](l314-76-fp8/src/main.rs)
- 279 · [I-quants · importance matrix и legacy](l279-66-importance-quantization/visual.html) · [Rust](l279-66-importance-quantization/src/main.rs)
- 347 · [Кодируем уровни и масштабы · NormalFloat 4 (NF4) / double quantization](l347-76-normalfloat-4/visual.html) · [Rust](l347-76-normalfloat-4/src/main.rs)
- 346 · [Адаптер поверх сжатой базы · QLoRA](l346-76-qlora/visual.html) · [Rust](l346-76-qlora/src/main.rs)

## 26. Представления и интерпретация

- 276 · [Разреженный автоэнкодер · Sparse autoencoder](l276-65-sparse-autoencoder/visual.html) · [Rust](l276-65-sparse-autoencoder/src/main.rs)
- 348 · [Больше признаков, чем координат · Superposition](l348-74-superposition/visual.html) · [Rust](l348-74-superposition/src/main.rs)
- 349 · [Что означает сильная активация · Monosemanticity / polysemanticity](l349-74-monosemanticity/visual.html) · [Rust](l349-74-monosemanticity/src/main.rs)
- 350 · [Вмешательство в активацию · Activation steering](l350-74-activation-steering/visual.html) · [Rust](l350-74-activation-steering/src/main.rs)
- 351 · [От вклада к проверке связи · Circuit tracing / attribution graph](l351-74-circuit-tracing/visual.html) · [Rust](l351-74-circuit-tracing/src/main.rs)
- 312 · [Отключение компонента · Ablation study](l312-74-ablation-study/visual.html) · [Rust](l312-74-ablation-study/src/main.rs)
- 352 · [Один признак предсказывает два слоя · Cross-layer transcoder (CLT)](l352-74-cross-layer-transcoder/visual.html) · [Rust](l352-74-cross-layer-transcoder/src/main.rs)
- 353 · [Текст между двумя проекциями · Natural language autoencoder (NLA)](l353-74-natural-language-autoencoder/visual.html) · [Rust](l353-74-natural-language-autoencoder/src/main.rs)

## 27. От базовой модели к демонстрациям

- 280 · [Supervised Fine-Tuning · SFT](l280-67-supervised-fine-tuning/visual.html) · [Rust](l280-67-supervised-fine-tuning/src/main.rs)
- 281 · [Instruction fine-tuning · обучение инструкциям](l281-67-instruction-tuning/visual.html) · [Rust](l281-67-instruction-tuning/src/main.rs)
- 325 · [Как роли становятся токенами · Chat template](l325-78-chat-template/visual.html) · [Rust](l325-78-chat-template/src/main.rs)
- 310 · [Примеры в контексте · Zero-shot / few-shot](l310-78-zero-shot/visual.html) · [Rust](l310-78-zero-shot/src/main.rs)
- 290 · [Фильтрация ответов учителя · Synthetic data](l290-78-synthetic-data/visual.html) · [Rust](l290-78-synthetic-data/src/main.rs)
- 303 · [Мягкие цели учителя · Distillation](l303-78-distillation/visual.html) · [Rust](l303-78-distillation/src/main.rs)
- 356 · [Учимся на шумной разметке · Weak-to-strong generalization](l356-78-weak-to-strong-generalization/visual.html) · [Rust](l356-78-weak-to-strong-generalization/src/main.rs)
- 282 · [Reasoning fine-tuning · обучение на решениях](l282-67-reasoning-fine-tuning/visual.html) · [Rust](l282-67-reasoning-fine-tuning/src/main.rs)
- 302 · [Явные промежуточные шаги · Chain of Thought (CoT)](l302-78-chain-of-thought/visual.html) · [Rust](l302-78-chain-of-thought/src/main.rs)
- 305 · [Демонстрации перед RL · Cold start](l305-78-cold-start/visual.html) · [Rust](l305-78-cold-start/src/main.rs)

## 28. Обратная связь и проверка решений

- 283 · [Preference fine-tuning · пары ответов](l283-68-preference-fine-tuning/visual.html) · [Rust](l283-68-preference-fine-tuning/src/main.rs)
- 288 · [От базовой модели к настройке ответа · Post-training](l288-78-post-training/visual.html) · [Rust](l288-78-post-training/src/main.rs)
- 284 · [RLHF · обучение с обратной связью людей](l284-68-rlhf/visual.html) · [Rust](l284-68-rlhf/src/main.rs)
- 307 · [Отношение двух распределений · KL divergence](l307-79-kl-divergence/visual.html) · [Rust](l307-79-kl-divergence/src/main.rs)
- 285 · [DPO · Direct Preference Optimization](l285-68-direct-preference-optimization/visual.html) · [Rust](l285-68-direct-preference-optimization/src/main.rs)
- 286 · [RLVR · Reinforcement Learning with Verifiable Rewards](l286-68-rlvr/visual.html) · [Rust](l286-68-rlvr/src/main.rs)
- 309 · [Когда награда расходится с целью · Reward hacking](l309-79-reward-hacking/visual.html) · [Rust](l309-79-reward-hacking/src/main.rs)
- 304 · [Отбор демонстраций по проверке · Rejection sampling](l304-79-rejection-sampling/visual.html) · [Rust](l304-79-rejection-sampling/src/main.rs)
- 308 · [Преимущество внутри группы · Group Relative Policy Optimization (GRPO)](l308-79-group-relative-policy-optimization/visual.html) · [Rust](l308-79-group-relative-policy-optimization/src/main.rs)
- 326 · [Бюджет на один ответ · Test-time compute / thinking budget](l326-79-test-time-compute/visual.html) · [Rust](l326-79-test-time-compute/src/main.rs)
- 354 · [Оценка шагов и итога · Process / outcome supervision (PRM / ORM)](l354-79-process-outcome-supervision/visual.html) · [Rust](l354-79-process-outcome-supervision/src/main.rs)
- 355 · [Проверяем проверяющего · Self-verification / meta-verification](l355-79-self-verification/visual.html) · [Rust](l355-79-self-verification/src/main.rs)
- 357 · [Зависит ли ответ от пояснения · CoT faithfulness](l357-79-cot-faithfulness/visual.html) · [Rust](l357-79-cot-faithfulness/src/main.rs)
- 358 · [Наблюдатель за шагами · CoT monitorability](l358-79-cot-monitorability/visual.html) · [Rust](l358-79-cot-monitorability/src/main.rs)

## 29. Оценка поведения и инструменты

- 362 · [Проверка модели-судьи · LLM-as-a-judge](l362-80-llm-as-a-judge/visual.html) · [Rust](l362-80-llm-as-a-judge/src/main.rs)
- 363 · [Меняем ответы местами · Position bias](l363-80-position-bias/visual.html) · [Rust](l363-80-position-bias/src/main.rs)
- 364 · [Зависимость от мнения пользователя · Sycophancy](l364-80-sycophancy/visual.html) · [Rust](l364-80-sycophancy/src/main.rs)
- 360 · [Текст вызова и выполнение · Tool use / tool calling](l360-80-tool-use/visual.html) · [Rust](l360-80-tool-use/src/main.rs)
- 366 · [Отделяем документ от инструкций · Indirect prompt injection](l366-80-indirect-prompt-injection/visual.html) · [Rust](l366-80-indirect-prompt-injection/src/main.rs)
- 361 · [Сравнение двух расписаний агентов · Single-agent / multi-agent](l361-80-single-multi-agent/visual.html) · [Rust](l361-80-single-multi-agent/src/main.rs)

## 30. Обслуживание запросов

- 255 · [Prefill и decode](l255-60-prefill-and-decode-window/visual.html) · [Rust](l255-60-prefill-and-decode-window/src/main.rs)
- 331 · [Адреса блоков KV · PagedAttention](l331-81-pagedattention/visual.html) · [Rust](l331-81-pagedattention/src/main.rs)
- 332 · [Общая часть двух запросов · Prefix caching](l332-81-prefix-caching/visual.html) · [Rust](l332-81-prefix-caching/src/main.rs)
- 333 · [Замена запроса между шагами · Continuous batching](l333-81-continuous-batching/visual.html) · [Rust](l333-81-continuous-batching/src/main.rs)
- 334 · [Измеряем ожидание ответа · TTFT / ITL / TPOT](l334-81-ttft-itl-tpot/visual.html) · [Rust](l334-81-ttft-itl-tpot/src/main.rs)
- 319 · [Скорость сервера под нагрузкой · Throughput](l319-81-throughput/visual.html) · [Rust](l319-81-throughput/src/main.rs)

## 31. Длинная память и эксперты

- 256 · [Частичный RoPE и общий KV](l256-60-partial-rope-and-shared-kv/visual.html) · [Rust](l256-60-partial-rope-and-shared-kv/src/main.rs)
- 296 · [Сжимаем признаки истории · Multi-head Latent Attention (MLA)](l296-75-multi-head-latent-attention/visual.html) · [Rust](l296-75-multi-head-latent-attention/src/main.rs)
- 339 · [Как растёт память гибрида · Hybrid attention](l339-75-hybrid-attention/visual.html) · [Rust](l339-75-hybrid-attention/src/main.rs)
- 257 · [Сжатие и выбор памяти](l257-60-compress-and-select-memory/visual.html) · [Rust](l257-60-compress-and-select-memory/src/main.rs)
- 335 · [Откуда берутся оценки индексатора · DSA / Lightning Indexer](l335-75-dsa/visual.html) · [Rust](l335-75-dsa/src/main.rs)
- 258 · [CSA2 и повторное чтение](l258-60-share-cache-across-layers/visual.html) · [Rust](l258-60-share-cache-across-layers/src/main.rs)
- 259 · [Остаточные потоки mHC](l259-60-mix-residual-streams/visual.html) · [Rust](l259-60-mix-residual-streams/src/main.rs)
- 260 · [Память Engram](l260-60-recall-ngram-memory/visual.html) · [Rust](l260-60-recall-ngram-memory/src/main.rs)
- 261 · [Маршрутизация DeepSeek](l261-60-route-token-to-experts/visual.html) · [Rust](l261-60-route-token-to-experts/src/main.rs)
- 294 · [Сколько весов работает для токена · Active / activated parameters](l294-77-active-parameters/visual.html) · [Rust](l294-77-active-parameters/src/main.rs)
- 323 · [Как измерить перекос маршрутов · Expert load balancing / auxiliary loss](l323-77-expert-load-balancing/visual.html) · [Rust](l323-77-expert-load-balancing/src/main.rs)
- 318 · [Где живут эксперты · Expert parallelism (EP)](l318-77-expert-parallelism/visual.html) · [Rust](l318-77-expert-parallelism/src/main.rs)
- 344 · [Пересылка токенов экспертам · All-to-all / dispatch / combine](l344-77-all-to-all/visual.html) · [Rust](l344-77-all-to-all/src/main.rs)

## 32. От мультимодального входа к DeepSeek-V4.1-Flash-1214

- 262 · [Из патчей в позиции модели](l262-60-merge-image-patches/visual.html) · [Rust](l262-60-merge-image-patches/src/main.rs)
- 342 · [Подробные фрагменты изображения · Pan &amp; Scan](l342-82-pan-scan/visual.html) · [Rust](l342-82-pan-scan/src/main.rs)
- 263 · [Проверка черновика](l263-60-verify-draft-tokens/visual.html) · [Rust](l263-60-verify-draft-tokens/src/main.rs)
- 297 · [Несколько горизонтов прогноза · Multi-Token Prediction (MTP)](l297-82-multi-token-prediction/visual.html) · [Rust](l297-82-multi-token-prediction/src/main.rs)
- 264 · [DeepSeek-V4.1-Flash-1214](l264-60-trace-deepseek-v41-flash/visual.html) · [Rust](l264-60-trace-deepseek-v41-flash/src/main.rs)
