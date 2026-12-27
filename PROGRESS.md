# Прогресс прохождения курса

[Порядок прохождения](COURSE.md) · [Все визуальные примеры](docs/visuals/index.html) · [Финальный проект](l264-60-trace-deepseek-v41-flash/README.md)

Отмечай урок после выполнения задания и проверки критерия в [самопроверке](SELF_CHECK.md): замени `[ ]` на `[x]`. Чтобы снять отметку, верни `[ ]`. Изменения сохраняются в этом файле; тесты не ставят галочки автоматически.

## 01. Векторы и геометрия

- [x] [001 · Умножение соответствующих координат двух векторов и сложение результатов](l001-01-multiply-matching-coords-then-add-results/)
- [x] [002 · Длина пути вдоль осей: сложение модулей координат вектора](l002-01-calc-sum-of-absolute-vec-coords/)
- [x] [003 · Длина вектора: квадратный корень из суммы квадратов координат](l003-01-calc-vec-len-as-square-root-of-sum-of-squared-coords/)
- [x] [004 · Квадрат расстояния: сложение квадратов разностей координат](l004-01-calc-squared-point-dist-by-summing-squared-coord-diffs/)
- [x] [005 · Расстояние между точками: квадратный корень из суммы квадратов разностей координат](l005-01-calc-point-dist-as-square-root-of-sum-of-squared-coord-diffs/)
- [x] [006 · `cos` угла между векторами: умножение соответствующих координат, сложение и деление на длины](l006-01-multiply-matching-coords-then-add-results-and-normalize-by-both-vec-lens/)
- [x] [007 · Практика: умножение координат, длины векторов и расстояния между точками](l007-01-practice-multiplying-coords-vec-lens-and-point-dists/)

## 02. Матрицы и линейные преобразования

- [x] [008 · Проверка числа элементов матрицы и границ строки и столбца](l008-02-validate-matrix-element-count-and-row-column-indices/)
- [x] [009 · Транспонирование матрицы: перестановка строк в столбцы](l009-02-transpose-matrix-by-turning-rows-into-columns/)
- [x] [010 · Умножение матрицы на вектор: умножение соответствующих координат строки и вектора с последующим сложением](l010-02-multiply-matrix-and-vec-by-adding-multiplied-row-coords/)
- [x] [011 · Умножение двух матриц: умножение соответствующих элементов строк и столбцов с последующим сложением](l011-02-multiply-matrices-by-adding-multiplied-row-and-column-values/)
- [x] [012 · Поиск двух неизвестных, удовлетворяющих двум линейным уравнениям](l012-02-solve-system-of-two-linear-equations/)
- [x] [013 · Практика: размеры матриц, перестановка строк в столбцы, умножение и решение уравнений](l013-02-practice-matrix-shapes-row-column-swaps-and-equation-solving/)

## 03. Производные и градиент

- [x] [014 · Производная функции: скорость изменения результата при изменении входа](l014-03-calc-derivative-as-function-output-change-per-input-change/)
- [x] [015 · Частная производная: скорость изменения функции при изменении одного из двух входов](l015-03-calc-partial-derivative-by-varying-one-of-two-inputs/)
- [x] [016 · Производная вложенных функций: умножение скоростей изменения по правилу цепочки](l016-03-calc-composed-function-derivative-by-multiplying-rates-of-change/)
- [x] [017 · Градиент: сбор скоростей изменения функции по двум входам в один вектор](l017-03-calc-gradient-by-collecting-rates-of-change-for-both-inputs/)
- [x] [018 · Приближённая производная: оценка скорости изменения по значениям слева и справа от точки](l018-03-estimate-derivative-from-two-nearby-function-values/)
- [ ] [019 · Практика: скорости изменения функции и их проверка по соседним значениям](l019-03-practice-rates-of-change-and-checks-with-nearby-values/)

## 04. Градиентный спуск

- [ ] [020 · Шаг уменьшения ошибки: вычитание из параметра произведения размера шага и скорости изменения ошибки](l020-04-reduce-error-by-subtracting-step-size-times-error-slope-from-parameter/)
- [ ] [021 · Повторение обновлений параметра и проверка уменьшения ошибки](l021-04-repeat-parameter-updates-and-check-error-decrease/)
- [ ] [022 · Сравнение минимумов функции при движении из разных начальных точек](l022-04-compare-function-valleys-reached-from-different-starts/)
- [ ] [023 · Сравнение обновлений параметра по всем примерам и по одному примеру](l023-04-compare-updates-from-all-examples-and-one-example/)
- [ ] [024 · Практика: выбор размера шага, способа обновления и проверка уменьшения ошибки](l024-04-practice-update-step-sizes-and-error-decrease/)

## 05. Вероятность и моделирование

- [ ] [025 · Вероятность события при известном условии: деление совместной вероятности на вероятность условия](l025-05-calc-conditional-probability-by-dividing-joint-by-known-event-probability/)
- [ ] [026 · Проверка независимости событий: сравнение совместной вероятности с результатом умножения вероятностей](l026-05-check-event-independence-by-comparing-joint-probability-with-multiplied-probabilities/)
- [ ] [027 · Пересчёт вероятности события с учётом частоты полученного наблюдения](l027-05-update-event-probability-using-observation-rates/)
- [ ] [028 · Средний ожидаемый результат: сумма значений исходов, умноженных на их вероятности](l028-05-calc-expected-value-by-summing-outcomes-times-probabilities/)
- [ ] [029 · Практика: пересчёт вероятностей и сумма исходов с весами по вероятности](l029-05-practice-event-probability-updates-and-weighted-outcome-sums/)

## 06. Выборочная статистика

- [ ] [030 · Среднее арифметическое: сложение значений и деление суммы на их количество](l030-06-calc-mean-by-summing-values-and-dividing-by-count/)
- [ ] [031 · Медиана: поиск среднего по положению значения после сортировки](l031-06-calc-median-by-sorting-values-and-finding-middle/)
- [ ] [032 · Разброс значений (выборочная дисперсия): сумма квадратов отклонений от среднего, делённая на число значений минус один](l032-06-calc-sample-variance-from-squared-diffs-from-mean-divided-by-count-minus-one/)
- [ ] [033 · Квантиль: значение на заданной доле упорядоченной выборки](l033-06-calc-quantile-by-selecting-sorted-value-at-given-sample-fraction/)
- [ ] [034 · Доверительный интервал среднего: оценка границ неопределённости по выборке](l034-06-estimate-confidence-interval-as-uncertainty-bounds-around-sample-mean/)
- [ ] [035 · Изменчивость оценки: повторный набор выборок с возвращением наблюдений](l035-06-estimate-statistic-variability-by-resampling-observations-with-replacement/)
- [ ] [036 · Практика: среднее, середина и квадраты отклонений для данных из CSV](l036-06-practice-mean-middle-and-squared-diffs-from-mean-from-csv/)

## 07. Данные и признаки

- [ ] [037 · Проверка названий столбцов CSV по ожидаемой схеме](l037-07-validate-csv-header-against-data-schema/)
- [ ] [038 · Чтение числа и категории из строки CSV](l038-07-parse-number-and-category-from-csv-row/)
- [ ] [039 · Разделение данных для обучения, выбора модели и итоговой проверки](l039-07-split-data-for-training-model-selection-and-final-check/)
- [ ] [040 · Заполнение пропусков серединой отсортированных обучающих значений](l040-07-choose-missing-value-replacement-by-sorting-training-values-and-taking-upper-middle/)
- [ ] [041 · Числовое кодирование категорий: назначение номеров категориям из обучающих данных](l041-07-encode-categories-by-assigning-numeric-identifiers-to-training-categories/)
- [ ] [042 · Проверка влияния тестовых данных на статистики, используемые при обучении](l042-07-show-how-test-data-can-contaminate-training-statistics/)
- [ ] [043 · Практика: проверка данных, разделение и подготовка только по обучающей части](l043-07-practice-data-validation-splitting-and-training-only-preparation/)

## 08. Воспроизводимый эксперимент

- [ ] [044 · Повторение случайной последовательности из одного начального числа](l044-08-repeat-random-sequence-from-same-starting-number/)
- [ ] [045 · Простая модель для сравнения: прогноз самого частого обучающего класса](l045-08-build-baseline-classifier-by-predicting-most-common-training-class/)
- [ ] [046 · Чтение настроек эксперимента из командной строки](l046-08-read-experiment-settings-from-command-line/)
- [ ] [047 · Запись ошибки после каждого прохода по обучающим данным](l047-08-record-error-after-each-training-pass/)
- [ ] [048 · Вычисление отпечатка содержимого для обнаружения изменений данных](l048-08-calc-content-fingerprint-to-detect-dataset-changes/)
- [ ] [049 · Практика: повторяемое обучение, простая модель для сравнения и версия данных](l049-08-practice-repeatable-training-with-simple-comparison-and-data-version/)

## 09. Линейная регрессия

- [ ] [050 · Средняя квадратичная ошибка прогноза: сумма квадратов ошибок, делённая на число примеров](l050-09-calc-mean-squared-error-by-summing-squared-errors-and-dividing-by-count/)
- [ ] [051 · Средняя абсолютная ошибка прогноза: сумма модулей ошибок, делённая на число примеров](l051-09-calc-mean-absolute-error-by-summing-absolute-errors-and-dividing-by-count/)
- [ ] [052 · Линейный прогноз: умножение входного значения на вес и прибавление смещения](l052-09-calc-linear-prediction-by-multiplying-input-and-adding-constant-weight/)
- [ ] [053 · Ограничение сложности модели: добавление штрафа за большой вес](l053-09-penalize-model-complexity-by-adding-large-weight-penalty/)
- [ ] [054 · Проверка прогноза по прямой на данных, не использованных для обучения](l054-09-check-weighted-input-plus-constant-weight-on-unused-data/)
- [ ] [055 · Практика: подбор прямой и проверка ошибок прогноза](l055-09-practice-fitting-a-line-and-checking-prediction-errors/)

## 10. Логистическая регрессия

- [ ] [056 · Вероятность класса через сигмоиду: единица, делённая на сумму единицы и e в степени, противоположной оценке модели](l056-10-calc-class-probability-as-one-over-one-plus-e-to-neg-score/)
- [ ] [057 · Ошибка классификации: отрицательный логарифм вероятности правильного класса](l057-10-calc-classification-loss-as-neg-log-correct-class-probability/)
- [ ] [058 · Преобразование взвешенного входа со смещением в вероятность положительного класса](l058-10-convert-weighted-input-plus-constant-weight-to-pos-class-probability/)
- [ ] [059 · Выбор класса сравнением вероятности с порогом](l059-10-choose-class-by-comparing-probability-with-threshold/)
- [ ] [060 · Практика: обучение прогнозу вероятности класса и выбор порога](l060-10-practice-learning-class-probabilities-and-choosing-threshold/)

## 11. Метрики и дисбаланс классов

- [ ] [061 · Подсчёт верных и ошибочных положительных и отрицательных прогнозов](l061-11-count-binary-classification-outcomes-from-targets-and-predictions/)
- [ ] [062 · Исходы классификации: сравнение оценок с порогом и подсчёт меток](l062-11-count-binary-classification-outcomes-from-targets-and-scores-at-threshold/)
- [ ] [063 · Доля верных прогнозов: число правильных ответов, делённое на общее число](l063-11-calc-prediction-accuracy-as-correct-predictions-divided-by-all-predictions/)
- [ ] [064 · Точность положительных прогнозов: доля верных среди всех положительных прогнозов](l064-11-calc-pos-prediction-precision-as-true-poss-divided-by-pos-predictions/)
- [ ] [065 · Полнота обнаружения: доля найденных среди всех действительно положительных примеров](l065-11-calc-pos-detection-recall-as-true-poss-divided-by-actual-poss/)
- [ ] [066 · Оценка F1: удвоенное произведение точности и полноты, делённое на их сумму](l066-11-calc-f1-score-as-twice-precision-times-recall-divided-by-their-sum/)
- [ ] [067 · F1 из счётчиков: вычисление точности и полноты и их гармонического среднего](l067-11-calc-f1-score-from-counts-by-multiplying-precision-and-recall-by-two-then-dividing-by-sum/)
- [ ] [068 · Качество ранжирования (ROC-AUC): доля правильно упорядоченных положительных и отрицательных пар](l068-11-calc-ranking-quality-as-share-of-correctly-ordered-pos-neg-pairs/)
- [ ] [069 · Качество поиска положительных примеров: сумма точности, умноженной на прирост полноты](l069-11-calc-average-precision-by-summing-precision-times-recall-increases/)
- [ ] [070 · Практика: оценка прогнозов, когда один класс встречается редко](l070-11-practice-checking-predictions-when-one-class-is-rare/)

## 12. Метод ближайших соседей

- [ ] [071 · Квадрат расстояния между примерами: сложение квадратов разностей признаков](l071-12-calc-squared-example-dist-by-summing-squared-feature-diffs/)
- [ ] [072 · Приведение признаков к сопоставимым масштабам перед измерением расстояния](l072-12-put-features-on-comparable-scales-before-measuring-dist/)
- [ ] [073 · Выбор числа ближайших примеров, голосующих за класс](l073-12-choose-how-many-nearby-examples-vote-for-class/)
- [ ] [074 · Подсчёт сравнений координат при поиске среди всех обучающих точек](l074-12-count-coord-comparisons-when-searching-all-training-points/)
- [ ] [075 · Практика: выбор класса по ближайшим примерам после изменения масштаба признаков](l075-12-practice-class-voting-by-nearby-examples-after-feature-scaling/)

## 13. Наивный Байес

- [ ] [076 · Оценка совместного появления признаков и класса: произведение вероятностей](l076-13-calc-joint-class-and-feature-score-by-multiplying-probabilities/)
- [ ] [077 · Начальные вероятности классов: доли их примеров в обучающем наборе](l077-13-estimate-class-probabilities-as-class-counts-divided-by-training-size/)
- [ ] [078 · Защита от нулевых вероятностей слов: добавление единицы к частотам](l078-13-avoid-zero-word-probabilities-by-adding-one-to-counts/)
- [ ] [079 · Практика: выбор класса текста по вероятностям слов](l079-13-practice-choosing-text-class-by-word-probabilities/)

## 14. Дерево решений

- [ ] [080 · Неопределённость класса (энтропия): отрицательная сумма долей, умноженных на их логарифмы](l080-14-calc-class-entropy-as-neg-sum-of-shares-times-logarithms/)
- [ ] [081 · Смешанность классов (мера Джини): единица минус сумма квадратов долей классов](l081-14-calc-class-mixing-as-one-minus-sum-of-squared-class-shares/)
- [ ] [082 · Выбор порога, который лучше всего разделяет классы](l082-14-choose-threshold-that-best-separates-classes/)
- [ ] [083 · Сравнение ошибок на обучающих и новых данных при увеличении глубины дерева](l083-14-compare-training-and-new-data-errors-as-tree-grows/)
- [ ] [084 · Практика: дерево пороговых проверок с разделением классов и ограничением глубины](l084-14-practice-threshold-tree-with-class-separation-and-depth-limit/)

## 15. Ансамбли

- [ ] [085 · Повторные обучающие выборки: набор примеров с возвращением и возможными повторами](l085-15-create-bootstrap-training-samples-by-drawing-examples-with-replacement/)
- [ ] [086 · Обучение нескольких моделей на разных повторных выборках](l086-15-train-several-models-on-different-resampled-data/)
- [ ] [087 · Выбор класса большинством голосов моделей](l087-15-choose-class-by-majority-of-model-votes/)
- [ ] [088 · Измерение среднего смещения прогнозов и их разброса](l088-15-measure-average-prediction-offset-and-prediction-spread/)
- [ ] [089 · Практика: обучение моделей на повторных выборках и голосование за класс](l089-15-practice-models-trained-on-resampled-data-and-majority-voting/)

## 16. Бустинг и идеи CatBoost

- [ ] [090 · Обучение следующего дерева на ошибках текущих прогнозов](l090-16-fit-next-tree-to-errors-of-current-predictions/)
- [ ] [091 · Симметричное дерево решений: общая пороговая проверка для всех узлов одного уровня](l091-16-predict-tree-output-by-choosing-leaf-with-shared-threshold-tests/)
- [ ] [092 · Кодирование категории: среднее предыдущих ответов без ответа текущей строки](l092-16-encode-categories-as-average-previous-targets-with-prior-weight/)
- [ ] [093 · Исправление ошибок моделями, обученными только на предыдущих строках](l093-16-correct-errors-using-models-trained-only-on-earlier-rows/)
- [ ] [094 · Объединение средних по предыдущим строкам категории с деревьями общих пороговых проверок](l094-16-combine-earlier-category-averages-with-shared-level-threshold-trees/)

## 17. Кросс-валидация и подбор параметров

- [ ] [095 · Поочерёдное выделение каждой группы данных для проверки модели](l095-17-take-turns-holding-out-each-data-group-for-validation/)
- [ ] [096 · Сохранение близких долей классов в разных группах данных](l096-17-keep-class-shares-similar-across-data-groups/)
- [ ] [097 · Выбор настроек на внутренних группах данных и проверка на внешних](l097-17-choose-settings-on-inner-data-groups-and-check-on-outer-groups/)
- [ ] [098 · Расчёт подготовки признаков только по текущей обучающей группе](l098-17-fit-feature-preparation-only-on-current-training-group/)
- [ ] [099 · Практика: вложенное разделение данных с сохранением долей классов и без подсказок из проверочных ответов](l099-17-practice-nested-data-splits-with-class-balance-and-no-answer-leakage/)

## 18. Кластеризация k-means

- [ ] [100 · Центр группы точек: усреднение каждой координаты](l100-18-calc-group-center-by-averaging-point-coords/)
- [ ] [101 · Выбор начальных центров для объединения близких точек в группы](l101-18-choose-starting-centers-for-grouping-nearby-points/)
- [ ] [102 · Разброс внутри групп: сумма квадратов расстояний от точек до центров их групп](l102-18-calc-within-group-spread-as-sum-of-squared-dists-to-centers/)
- [ ] [103 · Выбор числа групп: сравнение сумм квадратов расстояний до центров](l103-18-choose-group-count-by-comparing-squared-dist-sums/)
- [ ] [104 · Практика: распределение точек по ближайшим центрам и пересчёт центров](l104-18-practice-assigning-points-to-nearest-centers-and-updating-centers/)

## 19. Снижение размерности PCA

- [ ] [105 · Центрирование признака: вычитание среднего по обучающим данным](l105-19-center-feature-values-by-subtracting-training-mean/)
- [ ] [106 · Совместное изменение признаков (ковариация): умножение парных отклонений, сложение и деление на число наблюдений минус один](l106-19-calc-covariance-by-multiplying-paired-diffs-from-mean-then-dividing-sum/)
- [ ] [107 · Главное направление данных: поиск наибольшего разброса проекций точек](l107-19-find-principal-direction-by-maximizing-projected-point-spread/)
- [ ] [108 · Сохранённая доля разброса: деление разброса вдоль выбранного направления на общий](l108-19-calc-explained-spread-share-by-dividing-direction-spread-by-total/)
- [ ] [109 · Практика: вычитание средних и проекция точек на направление наибольшего разброса](l109-19-practice-centering-points-and-projecting-onto-largest-spread-direction/)

## 20. Вычислительный граф

- [ ] [110 · Прямой расчёт результата: вычисление промежуточных операций по порядку](l110-20-calc-forward-result-by-evaluating-intermediate-operations-in-order/)
- [ ] [111 · Влияние входа на результат: передача скоростей изменения назад по операциям](l111-20-calc-input-influence-by-passing-output-slopes-back-through-operations/)
- [ ] [112 · Полное влияние входа: сложение вкладов всех путей к результату](l112-20-calc-total-input-influence-by-adding-all-path-contributions/)
- [ ] [113 · Практика: прямой расчёт значений и обратный расчёт скоростей изменения](l113-20-practice-forward-values-and-backward-rates-of-change/)

## 21. Многослойный перцептрон

- [ ] [114 · Выход слоя нейросети: сложение взвешенных входов и прибавление смещений](l114-21-calc-layer-output-by-summing-weighted-inputs-and-adding-constant-weights/)
- [ ] [115 · Выделение весов и смещений сети, которые меняются при обучении](l115-21-identify-adjustable-input-and-constant-weights-in-network/)
- [ ] [116 · Активация ReLU: замена отрицательных выходов слоя нулями](l116-21-calc-rectified-activation-by-replacing-neg-outputs-with-zero/)
- [ ] [117 · Различие нейронов при обучении: назначение разных начальных весов](l117-21-break-neuron-symmetry-by-choosing-different-starting-weights/)
- [ ] [118 · Обновление сети по средним скоростям изменения ошибки для небольшой группы примеров](l118-21-update-network-using-average-error-slopes-from-small-example-group/)
- [ ] [119 · Практика: обучение нескольких взвешенных слоёв с нелинейным преобразованием выходов](l119-21-practice-training-several-weighted-layers-with-nonlinear-outputs/)

## 22. Автоматическое дифференцирование

- [ ] [120 · Вычисление влияния каждого входа на результат обратным проходом по операциям](l120-22-calc-output-change-for-each-input-by-reversing-operations/)
- [ ] [121 · Проверка размеров матриц до и после умножения](l121-22-check-matrix-dimensions-before-and-after-multiplication/)
- [ ] [122 · Смещение строк матрицы: прибавление одного вектора ко всем строкам](l122-22-shift-matrix-rows-by-adding-same-constant-weight-vec-to-each-row/)
- [ ] [123 · Сравнение скоростей изменения по формуле с оценками по соседним значениям](l123-22-compare-formula-rates-of-change-with-nearby-value-estimates/)
- [ ] [124 · Практика: обратный проход по операциям и проверка влияния входов на результат](l124-22-practice-reversing-operations-and-checking-input-rates-of-change/)

## 23. Устойчивое обучение

- [ ] [125 · Обновление веса линейной модели после каждого обучающего примера](l125-23-update-linear-weight-after-each-training-example/)
- [ ] [126 · Обновление с накоплением направления: объединение текущего и прошлых изменений](l126-23-calc-momentum-update-by-combining-current-slope-and-past-direction/)
- [ ] [127 · Адаптивный шаг обучения: масштабирование по накопленным средним скоростей изменения ошибки и их квадратов](l127-23-calc-adaptive-update-from-running-means-of-slopes-and-squared-slopes/)
- [ ] [128 · Центрирование входа для обучения: вычитание среднего обучающего признака](l128-23-center-training-feature-by-subtracting-its-mean-before-model-update/)
- [ ] [129 · Защита от слишком больших обновлений: ограничение скоростей изменения ошибки заданным интервалом](l129-23-prevent-large-updates-by-clamping-error-slopes-to-symmetric-interval/)
- [ ] [130 · Остановка обучения, когда ошибка на проверочных данных перестаёт улучшаться](l130-23-stop-when-error-on-validation-data-no-longer-improves/)
- [ ] [131 · Практика: устойчивое обновление весов и остановка по ошибке на проверочных данных](l131-23-practice-stable-weight-updates-and-stopping-on-validation-error/)

## 24. Свёртки и изображения

- [ ] [132 · Отклик фильтра изображения: сложение пикселей участка, умноженных на веса](l132-24-calc-image-filter-response-by-summing-weighted-local-pixels/)
- [ ] [133 · Перемещение фильтра по изображению с заданным шагом](l133-24-move-pixel-filter-by-fixed-step-across-image/)
- [ ] [134 · Обработка краёв изображения: добавление нулевой рамки перед фильтрацией](l134-24-preserve-image-border-context-by-surrounding-image-with-zeros/)
- [ ] [135 · Уменьшение изображения: выбор максимума в каждом локальном окне](l135-24-reduce-image-size-by-taking-local-window-maxima/)
- [ ] [136 · Поиск локальных особенностей изображения одним и тем же фильтром](l136-24-reuse-same-pixel-filter-to-find-local-image-patterns/)
- [ ] [137 · Практика: перемещение фильтра по изображению, нулевые края и выбор локальных максимумов](l137-24-practice-sliding-image-filter-zero-borders-and-local-maxima/)

## 25. Рекуррентные сети и память

- [ ] [138 · Обновление памяти по взвешенному входу и предыдущему состоянию](l138-25-calc-memory-states-by-applying-tanh-to-weighted-input-plus-weighted-previous-state/)
- [ ] [139 · Влияние параметров памяти на ошибку: обратный проход по предыдущим состояниям](l139-25-calc-memory-parameter-influence-by-passing-error-changes-back-in-time/)
- [ ] [140 · Память и выход ячейки LSTM: сохранение старой информации, добавление новой и управление выходом](l140-25-calc-lstm-memory-and-output-by-mixing-old-memory-with-candidate-then-gating-output/)
- [ ] [141 · Состояние ячейки GRU: смешивание предыдущего состояния и нового кандидата с управляемыми долями](l141-25-calc-gru-state-by-mixing-previous-state-with-candidate-using-update-fraction/)

## 26. WaveNet и авторегрессионный звук

- [ ] [142 · Отклик фильтра без будущих данных: сложение взвешенных текущего и прошлого значений сигнала](l142-26-calc-causal-filter-output-by-summing-weighted-current-and-spaced-past-values/)
- [ ] [143 · Расширение охвата истории: увеличение промежутков между значениями сигнала для фильтра](l143-26-expand-filter-history-by-increasing-gaps-between-used-past-values/)
- [ ] [144 · Управляемый выход сигнала: умножение ограниченного сигнала на долю, задаваемую второй ветвью](l144-26-calc-gated-signal-as-tanh-times-sigmoid-share/)
- [ ] [145 · Остаточный и отдельный выходы блока: прибавление преобразования ко входу и передача его отдельно](l145-26-calc-input-plus-transform-and-separate-transform-output/)
- [ ] [146 · Прогноз следующего значения звука только по предыдущим значениям](l146-26-calc-probability-of-next-sound-sample-from-history/)

## 27. Токенизаторы и подготовка входа

- [ ] [147 · Представление символов текста байтами UTF-8](l147-27-encode-unicode-characters-as-utf8-bytes/)
- [ ] [148 · Выделение частей текста объединением самых частых соседних пар, начиная с байтов](l148-27-train-text-tokenizer-by-repeatedly-merging-most-frequent-adjacent-pair/)
- [ ] [149 · Кодирование и восстановление текста с помощью выученных объединений пар](l149-27-encode-and-decode-text-using-learned-pair-merges/)
- [ ] [150 · Обозначение начала, роли и конца сообщений чата](l150-27-serialize-chat-message-by-adding-start-role-and-end-markers/)
- [ ] [151 · Сравнение разбиения на байты и выученные части текста на новых строках](l151-27-compare-byte-splitting-and-learned-text-pieces-on-new-strings/)

## 28. Токены и эмбеддинги

- [ ] [152 · Кодирование частей текста: назначение номеров из словаря](l152-28-encode-text-pieces-by-assigning-vocabulary-identifiers/)
- [ ] [153 · Выделение номеров для неизвестных слов и границ последовательности](l153-28-reserve-identifiers-for-unknown-words-and-sequence-boundaries/)
- [ ] [154 · Векторное представление слова: список числовых координат](l154-28-create-word-vec-representations-as-numeric-coord-lists/)
- [ ] [155 · Сходство векторов слов: умножение соответствующих координат и сложение результатов](l155-28-calc-word-vec-similarity-by-multiplying-matching-coords-then-adding/)
- [ ] [156 · Практика: номера частей текста и векторы координат слов](l156-28-practice-text-piece-identifiers-and-word-coord-vecs/)

## 29. Языковая модель

- [ ] [157 · Прогноз следующей части текста по частотам соседних пар](l157-29-predict-next-text-piece-from-adjacent-pair-counts/)
- [ ] [158 · Ошибка прогноза следующей части текста: среднее отрицательных логарифмов правильных вероятностей](l158-29-calc-next-token-loss-as-average-neg-log-correct-token-probability/)
- [ ] [159 · Неопределённость языковой модели (перплексия): e в степени среднего отрицательного логарифма вероятности](l159-29-calc-perplexity-as-e-to-average-neg-log-probability/)
- [ ] [160 · Случайный выбор следующей части текста согласно вероятностям](l160-29-randomly-choose-next-text-piece-according-to-probabilities/)
- [ ] [161 · Практика: модель текста по частотам пар, оценка ошибки и генерация продолжения](l161-29-practice-pair-count-language-model-error-and-text-generation/)

## 30. Поиск и retrieval

- [ ] [162 · Поиск документов, содержащих слова запроса](l162-30-find-documents-containing-query-words/)
- [ ] [163 · Значимость слова для поиска: умножение частоты на меру редкости среди документов](l163-30-calc-word-importance-by-weighting-frequency-with-document-rarity/)
- [ ] [164 · `cos` угла между векторами запроса и документа: умножение координат, сложение и деление на длины](l164-30-calc-query-document-cos-of-angle-between-vecs/)
- [ ] [165 · Выбор документов с наибольшими оценками](l165-30-select-documents-with-highest-scores/)
- [ ] [166 · Практика: поиск документов по совпадениям слов, их редкости и направлениям векторов](l166-30-practice-document-search-by-word-matches-rarity-and-vec-direction/)

## 31. Механизм внимания

- [ ] [167 · Преобразование координат позиции в вектор запроса для поиска подходящего контекста](l167-31-transform-position-coords-into-search-query-vec/)
- [ ] [168 · Сравнение запроса с ключом позиции через умножение соответствующих координат](l168-31-compare-query-with-position-key-by-multiplying-coords/)
- [ ] [169 · Контекст позиции: объединение векторов значений с заданными весами](l169-31-calc-context-by-combining-value-vecs-with-weights/)
- [ ] [170 · Масштабированная оценка совпадения: умножение координат запроса и ключа, сложение и деление на корень из числа координат](l170-31-calc-scaled-match-score-by-multiplying-query-and-key-then-dividing-sum/)
- [ ] [171 · Веса вероятностей (softmax): вычисление экспонент оценок и деление каждой на их сумму](l171-31-calc-probability-weights-by-exponentiating-scores-and-dividing-by-sum/)
- [ ] [172 · Запрет использования будущих позиций текста при сборе контекста](l172-31-forbid-using-future-text-positions-in-context/)
- [ ] [173 · Практика: сравнение запросов с ключами и взвешенное сложение значений](l173-31-practice-query-key-matching-and-weighted-sums-of-values/)

## 32. Блок Transformer

- [ ] [174 · Построение контекста каждой позиции по позициям той же последовательности](l174-32-build-each-position-context-from-other-positions-in-sequence/)
- [ ] [175 · Выход с остаточной связью: прибавление исходного входа к преобразованию](l175-32-calc-output-by-adding-original-input-to-transformed-output/)
- [ ] [176 · Нормализация координат: вычитание среднего и деление на корень из среднего квадрата отклонений](l176-32-normalize-coords-by-subtracting-mean-and-dividing-by-root-mean-square/)
- [ ] [177 · Выход слоя для каждой позиции: взвешенное преобразование координат](l177-32-calc-position-layer-output-by-weighted-coord-transformation/)
- [ ] [178 · Практика: сбор контекста, прибавление входа и преобразование координат](l178-32-practice-context-mixing-input-addition-and-coord-transformation/)

## 33. Vision Transformer

- [ ] [179 · Последовательность участков изображения: разбиение на неперекрывающиеся квадраты](l179-33-extract-nonoverlapping-square-patches-from-square-image/)
- [ ] [180 · Обмен информацией между всеми участками изображения через взвешенное сложение](l180-33-mix-information-between-all-image-blocks-using-weights/)
- [ ] [181 · Объединение информации об участках изображения в один итоговый вектор](l181-33-combine-image-block-information-into-one-summary-vec/)

## 34. Двунаправленный encoder и BERT

- [ ] [182 · Построение контекста текста по предыдущим и следующим позициям](l182-34-calc-visible-context-by-summing-states-weighted-by-exponentiated-coord-scores/)
- [ ] [183 · Исключение добавленных пустых позиций из взвешенного контекста](l183-34-exclude-padding-positions-from-weighted-context/)
- [ ] [184 · Прогноз скрытой части текста по окружающему контексту](l184-34-predict-hidden-text-piece-from-surrounding-context/)

## 35. GPT: decoder-only языковая модель

- [ ] [185 · Векторы текста с учётом позиции: сложение векторов частей текста и позиций](l185-35-create-position-aware-text-vecs-by-adding-text-and-position-vecs/)
- [ ] [186 · Вероятностные веса: экспоненты с вычитанием максимума и делением на сумму](l186-35-calc-softmax-probability-weights-by-exponentiating-shifted-scores-then-dividing-by-sum/)
- [ ] [187 · Контекст без будущих данных: сложение текущих и прошлых значений с весами совпадений запроса и ключей](l187-35-calc-past-context-by-summing-current-and-past-values-weighted-by-query-key-matches/)
- [ ] [188 · Объединение контекстов от нескольких способов сравнения запросов и ключей](l188-35-combine-contexts-from-several-query-key-comparisons/)
- [ ] [189 · Выход блока декодера: нормализация перед сбором контекста и преобразованием координат](l189-35-calc-decoder-block-output-by-adding-past-context-and-transformed-normalized-values/)
- [ ] [190 · Ошибка прогноза следующей части текста: отрицательный логарифм правильной вероятности](l190-35-calc-next-token-loss-as-neg-log-of-target-probability-from-exponentiated-scores/)
- [ ] [191 · Контекстные векторы текста: сложение вектора токена, позиции и прошлого контекста](l191-35-calc-text-context-vecs-by-adding-position-and-weighted-past-context/)
- [ ] [192 · Преобразование номеров частей текста в контекст и оценки следующей части](l192-35-convert-text-identifiers-to-context-then-to-next-token-scores/)
- [ ] [193 · Обучение выходных весов при неизменной модели построения контекста](l193-35-train-output-weights-while-keeping-context-model-fixed/)

## 36. Компоненты семейства Qwen3

- [ ] [194 · Нормализация масштаба вектора: деление координат на корень из среднего квадрата и умножение на веса](l194-36-normalize-vec-scale-by-dividing-coords-by-root-mean-square-then-applying-weights/)
- [ ] [195 · Учёт позиции в тексте: поворот пар координат запроса и ключа](l195-36-rotate-vec-coord-pair-by-token-position/)
- [ ] [196 · Общее представление контекста: использование одних ключей и значений для нескольких групп запросов](l196-36-reduce-context-computation-by-sharing-keys-and-values-across-query-groups/)
- [ ] [197 · Масштабирование запросов и ключей по корню из среднего квадрата координат](l197-36-scale-query-and-key-vecs-by-their-root-mean-square/)
- [ ] [198 · Выход управляемого слоя: умножение двух ветвей с плавным управлением вкладом](l198-36-calc-gated-layer-output-as-silu-gate-times-up-value/)
- [ ] [199 · Повторное использование контекста: сохранение прошлых ключей и значений при генерации](l199-36-avoid-recomputing-past-context-by-reusing-saved-keys-and-values/)
- [ ] [200 · Выход выбранных ветвей: выбор двух обработчиков и объединение результатов](l200-36-calc-selected-branch-output-by-combining-two-chosen-branches/)
- [ ] [201 · Выход блока последовательности: масштабирование, повороты, общий контекст и управляемые ветви](l201-36-calc-sequence-block-output-by-normalizing-rotating-and-mixing-past-values-and-gated-features/)

## 37. Адаптация и сжатие LLM

- [ ] [202 · Адаптация весов модели: умножение двух небольших матриц и прибавление результата к исходным весам](l202-37-adapt-model-weights-by-multiplying-small-matrices-then-adding-result/)
- [ ] [203 · Сжатие весов модели: масштабирование и округление до восьмибитных целых чисел](l203-37-compress-model-weights-by-scaling-and-rounding-to-eight-bit-integers/)

## 38. Retrieval augmented generation

- [ ] [204 · Передача найденного фрагмента документа как контекста для ответа](l204-38-provide-found-document-fragment-as-answer-context/)
- [ ] [205 · Ограничение числа найденных фрагментов для размещения в контексте ответа](l205-38-limit-found-fragment-count-to-fit-answer-context/)
- [ ] [206 · Добавление номера исходного документа в ответ](l206-38-include-source-document-identifier-in-answer/)
- [ ] [207 · Отказ от ответа при слишком низкой оценке соответствия источника](l207-38-decline-answer-when-source-match-score-is-too-low/)
- [ ] [208 · Практика: ответы по найденным документам с указанием и проверкой источника](l208-38-practice-answers-from-found-documents-with-source-checks/)

## 39. Диффузионные модели

- [ ] [209 · Зашумлённый сигнал: смешивание сигнала и шума с весами из корней долей их разброса](l209-39-calc-noisy-signal-by-mixing-signal-and-noise-using-square-roots-of-variance-shares/)
- [ ] [210 · Обучение модели взвешенного входа прогнозу добавленного шума](l210-39-train-weighted-input-model-to-predict-added-noise/)
- [ ] [211 · Восстановленный сигнал: вычитание взвешенного шума и деление на масштаб исходного сигнала](l211-39-recover-clean-signal-by-subtracting-scaled-noise-then-dividing-by-signal-scale/)

## 40. Модели состояния и селективная память

- [ ] [212 · Последовательность состояний памяти: прибавление взвешенного входа к сохранённой доле прошлого состояния](l212-40-calc-memory-states-by-repeatedly-adding-weighted-input-to-retained-previous-state/)
- [ ] [213 · Управляемое забывание памяти: выбор сохраняемой доли прошлого состояния по текущему входу](l213-40-calc-memory-states-by-adding-input-to-retained-state-or-resetting-to-input/)
- [ ] [214 · Сравнение постоянной и управляемой входом доли сохраняемой памяти](l214-40-calc-memory-states-by-adding-input-to-retained-state-or-resetting-to-input/)

## 41. Обучение с подкреплением

- [ ] [215 · Описание положения агента и возможных состояний среды](l215-41-describe-agent-position-and-available-world-states/)
- [ ] [216 · Перемещение агента влево или вправо в границах среды](l216-41-move-agent-left-or-right-within-world-boundaries/)
- [ ] [217 · Назначение награды за переход агента между состояниями](l217-41-assign-reward-to-agent-state-transition/)
- [ ] [218 · Выбор действия с наибольшей оценкой ожидаемой награды](l218-41-choose-action-with-highest-estimated-reward/)
- [ ] [219 · Поиск выгодных действий: периодический случайный выбор вместо лучшего известного действия](l219-41-balance-exploration-and-known-rewards-by-sometimes-choosing-random-action/)
- [ ] [220 · Практика: обучение оценкам действий по перемещениям и наградам](l220-41-practice-learning-action-values-from-movement-and-rewards/)

## 42. Надёжность и оценка AI

- [ ] [221 · Сравнение средних значений признаков для обнаружения изменений данных](l221-42-compare-feature-means-to-detect-changed-data/)
- [ ] [222 · Проверка вероятностей: сравнение прогнозов с наблюдаемой частотой событий](l222-42-check-probability-calibration-by-comparing-predictions-with-event-frequencies/)
- [ ] [223 · Сравнение ошибок прогноза в разных подгруппах данных](l223-42-compare-prediction-errors-across-data-subgroups/)
- [ ] [224 · Определение выводов, которые нельзя сделать по малому проверочному набору](l224-42-explain-what-small-test-samples-cannot-establish/)
- [ ] [225 · Практика: проверка изменений данных, вероятностей и ошибок по подгруппам](l225-42-practice-checking-data-changes-probabilities-and-subgroup-errors/)

## 43. Сохранение модели

- [ ] [226 · Сохранение весов модели в заданных полях файла](l226-43-save-model-weights-in-defined-file-fields/)
- [ ] [227 · Чтение версии файла модели перед загрузкой весов](l227-43-read-model-file-version-before-loading-weights/)
- [ ] [228 · Проверка числа полей модели и отклонение бесконечных и неопределённых весов](l228-43-validate-model-field-count-and-reject-nonfinite-weights/)
- [ ] [229 · Загрузка поддерживаемых старой и новой версий файла модели](l229-43-load-both-supported-old-and-new-model-file-versions/)
- [ ] [230 · Практика: сохранение, загрузка и проверка версий файлов модели](l230-43-practice-saving-loading-and-validating-versioned-model-files/)

## 44. Инференс через CLI

- [ ] [231 · Определение столбцов входного CSV и выходных прогнозов](l231-44-define-csv-input-and-prediction-output-columns/)
- [ ] [232 · Получение прогнозов для нескольких строк CSV за один запуск](l232-44-predict-values-for-several-csv-rows-in-one-run/)
- [ ] [233 · Сообщение об ошибочных входных данных с номером строки](l233-44-report-invalid-input-with-its-row-number/)
- [ ] [234 · Измерение времени получения прогнозов при увеличении числа строк](l234-44-measure-prediction-time-for-increasing-row-counts/)
- [ ] [235 · Практика: чтение CSV и получение прогнозов из командной строки](l235-44-practice-reading-csv-and-producing-predictions-from-command-line/)

## 45. Мониторинг и дрейф

- [ ] [236 · Обнаружение изменений данных: сравнение числа значений в интервалах признака](l236-45-detect-feature-distribution-changes-by-comparing-interval-counts/)
- [ ] [237 · Проверка прогнозов выпущенной модели по новым известным ответам](l237-45-check-released-model-predictions-against-new-known-answers/)
- [ ] [238 · Измерение времени от запроса прогноза до ответа](l238-45-measure-time-from-prediction-request-to-response/)
- [ ] [239 · Предупреждение при превышении порога оценки изменения данных](l239-45-warn-when-data-change-score-exceeds-threshold/)
- [ ] [240 · Практика: наблюдение за изменениями данных, ошибками, временем ответа и предупреждениями](l240-45-practice-monitoring-data-changes-errors-response-time-and-alerts/)

## 46. Итоговый проект: сравнение, обучение и запуск модели прогнозирования — `l241-46-project-compare-train-and-run-prediction-model`

- [ ] [241 · Итоговый проект: сравнение, обучение и запуск модели прогнозирования](l241-46-project-compare-train-and-run-prediction-model/)

## 47. Итоговый проект: сравнение способов решения задачи и разбор ошибок — `l242-47-project-compare-solution-methods-and-explain-errors`

- [ ] [242 · Итоговый проект: сравнение способов решения задачи и разбор ошибок](l242-47-project-compare-solution-methods-and-explain-errors/)

## 48. MNIST: распознавание рукописных цифр

- [x] [243 · MNIST: классификация по ближайшему среднему изображению класса](l243-48-classify-mnist-digits-by-nearest-class-mean/)

## 49. MNIST: Линейный классификатор и softmax

- [ ] [244 · Линейный классификатор и softmax](l244-49-classify-mnist-with-linear-softmax/README.md)

## 50. MNIST: Нейросеть с одним скрытым слоем

- [ ] [245 · Нейросеть с одним скрытым слоем](l245-50-classify-mnist-with-hidden-layer/README.md)

## 51. MNIST: Свёрточная нейросеть для PNG

- [ ] [246 · Свёрточная нейросеть для PNG](l246-51-classify-mnist-with-convolutional-network/README.md)

## 52. Makemore на CPU

- [ ] [247 · Makemore на CPU](l247-52-generate-names-with-makemore-mlp/README.md)

## 53. Makemore на GPU с cuTile

- [ ] [248 · Makemore на GPU с cuTile](l248-53-train-makemore-mlp-with-cutile/README.md)

## 54. BatchNorm и глубокая сеть

- [ ] [249 · BatchNorm и глубокая сеть](l249-54-makemore-batch-normalization/README.md)

## 55. Float32: арифметика через целые числа и биты

- [ ] [250 · Явная реализация Float32](l250-55-calc-float32-arithmetic-using-integer-bits/)

## 56. Токенизация tiktoken: от символов к byte-level BPE

- [ ] [251 · Токенизация tiktoken: от символов к byte-level BPE](l251-56-tokenize-by-byte-pair-merges/README.md)

## 57. SentencePiece: нормализация и Unigram

- [ ] [252 · SentencePiece: нормализация и Unigram](l252-57-tokenize-with-sentencepiece-unigram/README.md)

## 58. GPT на Rust: обучение decoder Transformer

- [ ] [253 · Обучение GPT с нуля на Tiny Shakespeare](l253-58-build-gpt-from-scratch/README.md)

## 59. Обучение с подкреплением: PPO-Clip

- [ ] [254 · PPO-Clip на чистом Rust](l254-59-train-agent-with-ppo-clip/README.md)

## 60. DeepSeek-V4.1-Flash-1214

- [ ] [255 · Prefill и decode](l255-60-prefill-and-decode-window/README.md)
- [ ] [256 · Частичный RoPE и общий KV](l256-60-partial-rope-and-shared-kv/README.md)
- [ ] [257 · Сжатие и выбор глобальной памяти](l257-60-compress-and-select-memory/README.md)
- [ ] [258 · CSA2 и источники кэша](l258-60-share-cache-across-layers/README.md)
- [ ] [259 · Остаточные потоки mHC](l259-60-mix-residual-streams/README.md)
- [ ] [260 · Условная память Engram](l260-60-recall-ngram-memory/README.md)
- [ ] [261 · Выбор экспертов в DeepSeek](l261-60-route-token-to-experts/README.md)
- [ ] [262 · Как изображение попадает в текстовую модель](l262-60-merge-image-patches/README.md)
- [ ] [263 · Проверка черновика и DSpark](l263-60-verify-draft-tokens/README.md)
- [ ] [264 · Путь токена через 40 слоёв](l264-60-trace-deepseek-v41-flash/README.md)

## 61. Обновление параметров

- [ ] [265 · Общая норма градиента · Global gradient clipping](l265-61-global-gradient-clipping/README.md)
- [ ] [266 · Затухание весов · Weight decay в AdamW](l266-61-adamw-weight-decay/README.md)

## 62. Память процессора и CUDA

- [ ] [267 · NUMA · процессор и локальность памяти](l267-62-numa-memory-locality/README.md)
- [ ] [268 · Объединение ядер · CUDA kernel fusion (fused)](l268-62-cuda-kernel-fusion/README.md)

## 63. Индексы и векторный поиск

- [ ] [269 · Инвертированный индекс · пересечение списков](l269-63-inverted-index/README.md)
- [ ] [270 · LSM-tree · обновление поискового индекса](l270-63-lsm-tree/README.md)
- [ ] [271 · IVF-Flat · поиск по группам векторов](l271-63-ivf-flat/README.md)
- [ ] [272 · HNSW · поиск по слоям графа](l272-63-hnsw-search/README.md)
- [ ] [273 · NVIDIA cuVS · пакетный поиск на GPU](l273-63-nvidia-cuvs/README.md)

## 64. Политика и критик

- [ ] [274 · Actor-Critic · действие и оценка](l274-64-actor-critic/README.md)

## 65. Поток, признаки и внимание

- [ ] [275 · Остаточный поток · Residual stream](l275-65-residual-stream/README.md)
- [ ] [276 · Разреженный автоэнкодер · Sparse autoencoder](l276-65-sparse-autoencoder/README.md)
- [ ] [277 · FlashAttention · softmax по блокам](l277-65-flash-attention/README.md)

## 66. Оценка и калибровка

- [ ] [278 · HellaSwag · выбор продолжения](l278-66-hellaswag/README.md)
- [ ] [279 · I-quants · importance matrix и legacy](l279-66-importance-quantization/README.md)

## 67. Дообучение по демонстрациям

- [ ] [280 · Supervised Fine-Tuning · SFT](l280-67-supervised-fine-tuning/README.md)
- [ ] [281 · Instruction fine-tuning · обучение инструкциям](l281-67-instruction-tuning/README.md)
- [ ] [282 · Reasoning fine-tuning · обучение на решениях](l282-67-reasoning-fine-tuning/README.md)

## 68. Предпочтения и награды

- [ ] [283 · Preference fine-tuning · пары ответов](l283-68-preference-fine-tuning/README.md)
- [ ] [284 · RLHF · обучение с обратной связью людей](l284-68-rlhf/README.md)
- [ ] [285 · DPO · Direct Preference Optimization](l285-68-direct-preference-optimization/README.md)
- [ ] [286 · RLVR · Reinforcement Learning with Verifiable Rewards](l286-68-rlvr/README.md)

## 69. Шаг оптимизатора и память обучения

- [ ] [328 · Обмен памяти на повторный расчёт · Activation checkpointing / recomputation](l328-69-activation-checkpointing/README.md)
- [ ] [327 · Накопление по микробатчам · Gradient accumulation](l327-69-gradient-accumulation/README.md)
- [ ] [330 · Постепенный разгон шага · Warmup](l330-69-warmup/README.md)
- [ ] [293 · Убывание шага по косинусу · Cosine decay](l293-69-cosine-decay/README.md)
- [ ] [313 · Округление до BF16 · BF16](l313-69-bf16/README.md)
- [ ] [329 · Точность накопителя · Mixed precision](l329-69-mixed-precision/README.md)

## 70. Память последовательности

- [ ] [340 · Как вход меняет время хранения · Selective state space model (SSM)](l340-70-selective-state-space-model/README.md)

## 71. Как выбирается продолжение

- [ ] [300 · Управление случайностью · Temperature](l300-71-temperature/README.md)
- [ ] [324 · Оставляем фиксированное число токенов · Top-k sampling](l324-71-top-k-sampling/README.md)
- [ ] [301 · Порог накопленной вероятности · Top-p / nucleus sampling](l301-71-top-p/README.md)

## 72. Данные и бюджет обучения

- [ ] [289 · Пропорции источников · Data mixture](l289-72-data-mixture/README.md)
- [ ] [287 · Обучение на продолжениях · Pre-training](l287-72-pre-training/README.md)
- [ ] [291 · Как разделить бюджет · Scaling laws](l291-72-scaling-laws/README.md)
- [ ] [292 · Совпадения теста с обучением · Contamination / decontamination](l292-72-contamination/README.md)
- [ ] [311 · Успех среди нескольких попыток · Pass@1 и Pass@k](l311-72-pass-at-k/README.md)

## 73. От запроса до выхода блока

- [ ] [337 · Куда уходит вес внимания · Attention sink](l337-73-attention-sink/README.md)
- [ ] [322 · Где нормализовать поток · Pre-norm / post-norm](l322-73-pre-norm/README.md)
- [ ] [321 · Запрос из другой последовательности · Cross-attention](l321-73-cross-attention/README.md)
- [ ] [341 · Мягкая граница логитов · Logit soft-capping](l341-73-logit-soft-capping/README.md)
- [ ] [320 · Одна матрица на вход и выход · Weight tying / tied embeddings](l320-73-weight-tying/README.md)

## 74. Что кодируют активации

- [ ] [348 · Больше признаков, чем координат · Superposition](l348-74-superposition/README.md)
- [ ] [349 · Что означает сильная активация · Monosemanticity / polysemanticity](l349-74-monosemanticity/README.md)
- [ ] [350 · Вмешательство в активацию · Activation steering](l350-74-activation-steering/README.md)
- [ ] [351 · От вклада к проверке связи · Circuit tracing / attribution graph](l351-74-circuit-tracing/README.md)
- [ ] [352 · Один признак предсказывает два слоя · Cross-layer transcoder (CLT)](l352-74-cross-layer-transcoder/README.md)
- [ ] [353 · Текст между двумя проекциями · Natural language autoencoder (NLA)](l353-74-natural-language-autoencoder/README.md)
- [ ] [312 · Отключение компонента · Ablation study](l312-74-ablation-study/README.md)

## 75. Контекст и варианты внимания

- [ ] [298 · Расширение диапазона RoPE · YaRN](l298-75-yarn/README.md)
- [ ] [299 · Доступность факта в длинном тексте · Long context](l299-75-long-context/README.md)
- [ ] [336 · Вентиль после внимания · Gated attention](l336-75-gated-attention/README.md)
- [ ] [338 · Исправляем память по ключу · Linear attention / delta rule](l338-75-linear-attention/README.md)
- [ ] [296 · Сжимаем признаки истории · Multi-head Latent Attention (MLA)](l296-75-multi-head-latent-attention/README.md)
- [ ] [339 · Как растёт память гибрида · Hybrid attention](l339-75-hybrid-attention/README.md)
- [ ] [335 · Откуда берутся оценки индексатора · DSA / Lightning Indexer](l335-75-dsa/README.md)

## 76. Представление весов

- [ ] [314 · Форматы FP8 возле единицы · FP8](l314-76-fp8/README.md)
- [ ] [347 · Кодируем уровни и масштабы · NormalFloat 4 (NF4) / double quantization](l347-76-normalfloat-4/README.md)
- [ ] [346 · Адаптер поверх сжатой базы · QLoRA](l346-76-qlora/README.md)

## 77. Эксперты и распределённые вычисления

- [ ] [295 · Плотный слой и выбор ветви · Dense model](l295-77-dense-model/README.md)
- [ ] [294 · Сколько весов работает для токена · Active / activated parameters](l294-77-active-parameters/README.md)
- [ ] [323 · Как измерить перекос маршрутов · Expert load balancing / auxiliary loss](l323-77-expert-load-balancing/README.md)
- [ ] [315 · Делим батч между репликами · Data parallelism (DP)](l315-77-data-parallelism/README.md)
- [ ] [316 · Делим матрицу по столбцам · Tensor parallelism (TP)](l316-77-tensor-parallelism/README.md)
- [ ] [317 · Простой конвейера · Pipeline parallelism (PP)](l317-77-pipeline-parallelism/README.md)
- [ ] [318 · Где живут эксперты · Expert parallelism (EP)](l318-77-expert-parallelism/README.md)
- [ ] [344 · Пересылка токенов экспертам · All-to-all / dispatch / combine](l344-77-all-to-all/README.md)
- [ ] [345 · Совмещаем обмен и вычисления · DualPipe / computation–communication overlap](l345-77-dualpipe/README.md)
- [ ] [343 · Внимание по кольцу устройств · Ring Attention](l343-77-ring-attention/README.md)

## 78. Обучение после базовой модели

- [ ] [288 · От базовой модели к настройке ответа · Post-training](l288-78-post-training/README.md)
- [ ] [325 · Как роли становятся токенами · Chat template](l325-78-chat-template/README.md)
- [ ] [310 · Примеры в контексте · Zero-shot / few-shot](l310-78-zero-shot/README.md)
- [ ] [290 · Фильтрация ответов учителя · Synthetic data](l290-78-synthetic-data/README.md)
- [ ] [303 · Мягкие цели учителя · Distillation](l303-78-distillation/README.md)
- [ ] [356 · Учимся на шумной разметке · Weak-to-strong generalization](l356-78-weak-to-strong-generalization/README.md)
- [ ] [302 · Явные промежуточные шаги · Chain of Thought (CoT)](l302-78-chain-of-thought/README.md)
- [ ] [305 · Демонстрации перед RL · Cold start](l305-78-cold-start/README.md)

## 79. Обратная связь и проверка

- [ ] [306 · Ответы старой политики · On-policy / off-policy](l306-79-on-policy/README.md)
- [ ] [307 · Отношение двух распределений · KL divergence](l307-79-kl-divergence/README.md)
- [ ] [308 · Преимущество внутри группы · Group Relative Policy Optimization (GRPO)](l308-79-group-relative-policy-optimization/README.md)
- [ ] [309 · Когда награда расходится с целью · Reward hacking](l309-79-reward-hacking/README.md)
- [ ] [304 · Отбор демонстраций по проверке · Rejection sampling](l304-79-rejection-sampling/README.md)
- [ ] [326 · Бюджет на один ответ · Test-time compute / thinking budget](l326-79-test-time-compute/README.md)
- [ ] [354 · Оценка шагов и итога · Process / outcome supervision (PRM / ORM)](l354-79-process-outcome-supervision/README.md)
- [ ] [355 · Проверяем проверяющего · Self-verification / meta-verification](l355-79-self-verification/README.md)
- [ ] [357 · Зависит ли ответ от пояснения · CoT faithfulness](l357-79-cot-faithfulness/README.md)
- [ ] [358 · Наблюдатель за шагами · CoT monitorability](l358-79-cot-monitorability/README.md)

## 80. Оценка поведения и инструменты

- [ ] [359 · Ошибка или отказ от догадки · Hallucination / abstention](l359-80-hallucination/README.md)
- [ ] [362 · Проверка модели-судьи · LLM-as-a-judge](l362-80-llm-as-a-judge/README.md)
- [ ] [363 · Меняем ответы местами · Position bias](l363-80-position-bias/README.md)
- [ ] [364 · Зависимость от мнения пользователя · Sycophancy](l364-80-sycophancy/README.md)
- [ ] [365 · Лишние отказы · Refusal / over-refusal](l365-80-refusal/README.md)
- [ ] [360 · Текст вызова и выполнение · Tool use / tool calling](l360-80-tool-use/README.md)
- [ ] [366 · Отделяем документ от инструкций · Indirect prompt injection](l366-80-indirect-prompt-injection/README.md)
- [ ] [361 · Сравнение двух расписаний агентов · Single-agent / multi-agent](l361-80-single-multi-agent/README.md)

## 81. Обслуживание запросов

- [ ] [331 · Адреса блоков KV · PagedAttention](l331-81-pagedattention/README.md)
- [ ] [332 · Общая часть двух запросов · Prefix caching](l332-81-prefix-caching/README.md)
- [ ] [333 · Замена запроса между шагами · Continuous batching](l333-81-continuous-batching/README.md)
- [ ] [334 · Измеряем ожидание ответа · TTFT / ITL / TPOT](l334-81-ttft-itl-tpot/README.md)
- [ ] [319 · Скорость сервера под нагрузкой · Throughput](l319-81-throughput/README.md)

## 82. Зрение и прогноз нескольких токенов

- [ ] [342 · Подробные фрагменты изображения · Pan & Scan](l342-82-pan-scan/README.md)
- [ ] [297 · Несколько горизонтов прогноза · Multi-Token Prediction (MTP)](l297-82-multi-token-prediction/README.md)
