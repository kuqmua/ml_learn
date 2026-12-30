'use strict'
// Russian aliases are for matching and search. Only the English term is a label.
const courseTerms = (() => {
  const topics = new Map()
  for (const row of `
1 Скалярное произведение|dot product
2 Манхэттенская норма|L1 norm (Manhattan norm)
3 Евклидова норма|L2 norm (Euclidean norm)
4 Квадрат расстояния|squared Euclidean distance
5 Евклидово расстояние|Euclidean distance
6 Косинусное сходство|cosine similarity
7 Сравнение векторов|vector comparison
8 Построчное хранение|row-major order
9 Транспонирование|transpose
10 Умножение матрицы на вектор|matrix-vector product
11 Произведение матриц|matrix product
12 Метод исключения|elimination method for linear systems
13 Транспонирование и умножение|matrix transposition and multiplication
14 Производная|derivative
15 Частная производная|partial derivative
16 Цепное правило|chain rule
17 Градиент|gradient
18 Центральная разность|central difference
19 Проверка градиента|gradient check
20 Градиентный спуск|gradient descent
21 Итерация|iteration
22 Локальный минимум|local minimum
23 Градиент по группе|batch gradient
24 Скорость обучения|learning rate
25 Условная вероятность|conditional probability
26 Независимость событий|independence
27 Формула Байеса|Bayes’ rule
28 Математическое ожидание|expected value
29 Моделирование|simulation
30 Среднее|mean
31 Медиана|median
32 Выборочная дисперсия|sample variance
33 Квантиль|quantile
34 Доверительный интервал|confidence interval
35 Бутстрэп|bootstrap
36 Описательная статистика|descriptive statistics
37 Проверка схемы данных|schema validation
38 Разбор полей|parsing
39 Разбиение данных|data split
40 Заполнение пропусков|imputation
41 Кодирование категорий|categorical encoding
42 Утечка данных|data leakage
43 Предобработка|preprocessing
44 Начальное значение генератора|random seed
45 Прогноз по большинству|majority baseline
46 Разбор аргументов|argument parsing
47 Журнал обучения|training log
48 Отпечаток данных|data fingerprint
49 Воспроизводимость|reproducibility
50 Средний квадрат ошибки|mean squared error, MSE
51 Средняя абсолютная ошибка|mean absolute error, MAE
52 Линейная регрессия|linear regression
53 Штраф за квадрат весов|L2 penalty
54 Отложенная выборка|holdout set
55 Метод наименьших квадратов|least squares
56 Сигмоида|sigmoid
57 Логарифмические потери|log loss
58 Логистическая регрессия|logistic regression
59 Порог решения|decision threshold
60 Двоичный классификатор|binary classifier
61 Матрица ошибок|confusion matrix
62 Порог решения|decision threshold
63 Доля верных ответов|accuracy
64 Точность среди найденных|precision
65 Полнота|recall
66 Гармоническое среднее|harmonic mean
67 F1-мера|F1 score
68 Площадь под ROC-кривой|area under the ROC curve, ROC AUC
69 Средняя точность поиска|average precision, AP
70 Дисбаланс классов|class imbalance
71 Ближайший сосед|nearest neighbor
72 Масштабирование признаков|feature scaling
73 Метод k ближайших соседей|k-nearest neighbors, kNN
74 Полный перебор|brute-force search
75 Поиск соседей после масштабирования|scaled kNN
76 Наивный байесовский классификатор|naive Bayes classifier
77 Априорная вероятность класса|class prior
78 Сглаживание Лапласа|Laplace smoothing
79 Логарифм правдоподобия|log-likelihood
80 Энтропия|entropy
81 Неоднородность Джини|Gini impurity
82 Критерий разбиения|split criterion
83 Переобучение|overfitting
84 Дерево решений|decision tree
85 Выборка с возвращением|bootstrap sample
86 Бэггинг|bootstrap aggregating, bagging
87 Голосование большинства|majority vote
88 Смещение и дисперсия|bias and variance
89 Ансамбль деревьев|tree ensemble
90 Бустинг|boosting
91 Симметричное дерево|oblivious tree
92 Упорядоченное целевое кодирование|ordered target encoding
93 Упорядоченный бустинг|ordered boosting
94 Бустинг с категориальными признаками|categorical boosting
95 Перекрёстная проверка|cross-validation
96 Стратификация|stratification
97 Вложенная перекрёстная проверка|nested cross-validation
98 Предобработка внутри разбиения|within-fold preprocessing
99 Выбор модели|model selection
100 Центроид|centroid
101 Инициализация|initialization
102 Внутрикластерная сумма квадратов|inertia
103 Число кластеров|cluster count
104 Метод k средних|k-means
105 Центрирование|centering
106 Ковариация|covariance
107 Главное направление|principal direction
108 Доля объяснённой дисперсии|explained variance ratio
109 Метод главных компонент|principal component analysis, PCA
110 Прямой проход|forward pass
111 Обратное распространение ошибки|backpropagation
112 Накопление градиента|gradient accumulation
113 Производная гиперболического тангенса|tanh derivative
114 Полносвязный слой|fully connected layer, dense layer
115 Вес и смещение|weight and bias
116 Линейный выпрямитель|rectified linear unit, ReLU
117 Нарушение симметрии|symmetry breaking
118 Мини-батч|mini-batch
119 Исключающее «или»|exclusive OR, XOR
120 Обратный режим дифференцирования|reverse-mode differentiation
121 Проверка формы массива|shape check
122 Расширение размерностей|broadcasting
123 Проверка градиента|gradient check
124 Градиент по матрице|matrix gradient
125 Стохастический градиентный спуск|stochastic gradient descent, SGD
126 Инерция|momentum
127 Адаптивная оценка моментов|adaptive moment estimation, Adam
128 Центрирование входов|input centering
129 Ограничение градиента|gradient clipping
130 Ранняя остановка|early stopping
131 Устойчивое обновление|stable update
132 Свёртка|convolution
133 Шаг свёртки|stride
134 Дополнение нулями|zero padding
135 Выбор максимума в окне|max pooling
136 Совместное использование весов|weight sharing
137 Свёртка и объединение|convolution and pooling
138 Рекуррентная нейронная сеть|recurrent neural network, RNN
139 Обратное распространение во времени|backpropagation through time, BPTT
140 Долгая краткосрочная память|long short-term memory, LSTM
141 Управляемый рекуррентный блок|gated recurrent unit, GRU
142 Причинная свёртка|causal convolution
143 Расширенная свёртка|dilated convolution
144 Активация с вентилем|gated activation
145 Остаточная и обходная связи|residual and skip connections
146 Авторегрессионная генерация звука|autoregressive audio generation
147 Байтовая кодировка Юникода|UTF-8
148 Кодирование парами байтов|byte pair encoding, BPE
149 Обратимость кодирования|BPE round trip
150 Шаблон чата|chat template
151 Сжатие последовательности|sequence compression
152 Словарь токенов|vocabulary
153 Служебные токены|special tokens
154 Поиск эмбеддинга|embedding lookup
155 Сходство представлений|embedding similarity
156 Обучение эмбеддингов|embedding training
157 Биграмма|bigram
158 Отрицательный логарифм правдоподобия|negative log-likelihood, NLL
159 Перплексия|perplexity
160 Выбор из категориального распределения|categorical sampling
161 Сглаживание с добавлением единицы|add-one smoothing
162 Инвертированный индекс|inverted index
163 Частота термина и обратная частота документа|term frequency–inverse document frequency, TF-IDF
164 Косинусное сходство|cosine similarity
165 Ранжирование|ranking
166 Векторный поиск|vector search
167 Проекция запроса|query projection
168 Оценка внимания|attention score
169 Взвешенная сумма|weighted sum
170 Масштабированное скалярное произведение|scaled dot product
171 Нормализация оценок|softmax
172 Причинная маска|causal mask
173 Причинное внимание|causal self-attention
174 Вектор контекста|context vector
175 Остаточная связь|residual connection
176 Нормализация слоя|layer normalization, LayerNorm
177 Сеть прямого распространения|feed-forward network, FFN
178 Блок трансформера с нормализацией после сложения|post-norm Transformer block
179 Разбиение на патчи|patchification
180 Внимание между патчами|patch attention
181 Объединение с помощью внимания|attention pooling
182 Двунаправленное внимание|bidirectional attention
183 Маска заполнителя|padding mask
184 Предсказание скрытых токенов|masked language modeling, MLM
185 Позиционный эмбеддинг|positional embedding
186 Устойчивая нормализация оценок|stable softmax
187 Причинный контекст|causal context
188 Многоголовое внимание|multi-head attention, MHA
189 Декодер с предварительной нормализацией|pre-norm decoder
190 Сдвинутые цели|shifted targets
191 Контекстные эмбеддинги|contextual embeddings
192 Жадное декодирование|greedy decoding
193 Выходная голова|output head
194 Нормализация по среднеквадратичному значению|root mean square normalization, RMSNorm
195 Позиционный поворот|rotary position embedding, RoPE
196 Внимание с группировкой запросов|grouped-query attention, GQA
197 Нормализация запроса и ключа|query-key normalization, QK-Norm
198 Вентиль с активацией Swish|Swish gated linear unit, SwiGLU
199 Кэш ключей и значений|key-value cache, KV cache
200 Смесь экспертов|mixture of experts, MoE
201 Блок с предварительной нормализацией|pre-norm block
202 Адаптация малого ранга|low-rank adaptation, LoRA
203 Восьмибитное целочисленное квантование|INT8 quantization
204 Генерация с поиском по источникам|retrieval-augmented generation, RAG
205 Бюджет контекста|context budget
206 Привязка утверждения к источнику|attribution
207 Порог отказа от ответа|abstention threshold
208 Ответ с опорой на источники|grounded answer
209 Прямой процесс диффузии|forward diffusion
210 Предсказание шума|noise prediction
211 Удаление шума|denoising
212 Затухание состояния|state decay
213 Сброс состояния|state reset
214 Избирательная память|selective memory
215 Состояние|state
216 Переход|transition
217 Накопленная награда|return
218 Жадный выбор действия|greedy action
219 ε-жадная стратегия|epsilon-greedy policy
220 Обучение ценности действий|Q-learning
221 Сдвиг среднего|mean shift
222 Калибровка|calibration
223 Оценка по подгруппам|subgroup evaluation
224 Размер выборки|sample size
225 Оценка модели|model evaluation
226 Сериализация|serialization
227 Проверка версии|version check
228 Проверка данных|data validation
229 Миграция формата|format migration
230 Сохранение и обратное чтение|round trip
231 Контракт данных CSV|CSV data contract
232 Пакетный прогноз|batch inference
233 Ошибка разбора|parse error
234 Задержка|latency
235 Конвейер прогнозирования|prediction pipeline
236 Гистограмма|histogram
237 Отложенные метки|delayed labels
238 Хвост распределения задержек|tail latency
239 Оповещение|alert
240 Мониторинг|monitoring
241 Выбор модели|model selection
242 Разбор ошибки|error analysis
243 Ближайший центроид|nearest centroid
244 Линейный классификатор|linear classifier
245 Скрытый слой|hidden layer
246 Свёрточная нейронная сеть|convolutional neural network, CNN
247 Символьный многослойный перцептрон|character-level multilayer perceptron
248 Дополнение батча на графическом процессоре|GPU batch padding
249 Нормализация по батчу|batch normalization, BatchNorm
250 Число с плавающей точкой одинарной точности|single-precision floating point, float32
251 Ранг слияния|merge rank
252 Сегментация по униграммам|unigram segmentation
253 Символьный трансформер|character-level GPT
254 Проксимальная оптимизация политики с ограничением|proximal policy optimization, PPO-Clip
255 Заполнение кэша и пошаговая генерация|prefill and decode
256 Частичный позиционный поворот и общая память|partial RoPE and shared KV
257 Сжатая память|compressed memory
258 Повторное использование кэша|cache reuse
259 Связи между остаточными потоками|manifold-constrained hyper-connections, mHC
260 Память коротких последовательностей|Engram
261 Маршрутизация экспертов|expert routing
262 Объединение патчей|patch merging
263 Проверка черновика|speculative decoding
264 Архитектура модели|DeepSeek-V4.1-Flash-1214 architecture
265 Ограничение общей нормы градиента|global gradient norm clipping
266 Независимое затухание весов|decoupled weight decay, AdamW
267 Неравномерный доступ к памяти|non-uniform memory access, NUMA
268 Объединение ядер|CUDA kernel fusion
269 Пересечение списков документов|postings list intersection
270 Дерево слияния с журнальной структурой|log-structured merge tree, LSM-tree
271 Поиск по инвертированным спискам|IVF-Flat
272 Иерархический граф близости|hierarchical navigable small world, HNSW
273 Пакетный поиск ближайших соседей|batched nearest neighbor search with NVIDIA cuVS
274 Актор и критик|actor-critic
275 Остаточный поток|residual stream
276 Разреженный автоэнкодер|sparse autoencoder, SAE
277 Нормализация оценок по блокам|FlashAttention and online softmax
278 Оценка продолжений|HellaSwag completion scoring
279 Взвешивание по важности|importance weighting, I-quants
280 Дообучение с учителем|supervised fine-tuning, SFT
281 Дообучение на инструкциях|instruction fine-tuning
282 Дообучение на решениях|reasoning fine-tuning
283 Дообучение на предпочтениях|preference fine-tuning
284 Обучение с подкреплением по обратной связи людей|reinforcement learning from human feedback, RLHF
285 Прямая оптимизация предпочтений|direct preference optimization, DPO
286 Обучение с подкреплением с проверяемой наградой|reinforcement learning with verifiable rewards, RLVR
287 Предварительное обучение|pre-training
288 Последующее обучение|post-training
289 Пропорции источников данных|data mixture
290 Синтетические данные|synthetic data
291 Законы масштабирования|scaling laws
292 Загрязнение тестовых данных и его устранение|contamination / decontamination
293 Косинусное убывание шага|cosine decay
294 Активные параметры|active parameters
295 Плотная модель|dense model
296 Многоголовое внимание со скрытым представлением|multi-head latent attention, MLA
297 Предсказание нескольких токенов|multi-token prediction, MTP
298 Расширение контекста с помощью RoPE|YaRN
299 Длинный контекст|long context
300 Температура|temperature
301 Выбор по накопленной вероятности|nucleus sampling, top-p
302 Цепочка рассуждений|chain of thought, CoT
303 Дистилляция знаний|knowledge distillation
304 Выборка с отклонением|rejection sampling
305 Холодный старт|cold start
306 Обучение по текущей и другой политике|on-policy / off-policy learning
307 Расхождение Кульбака — Лейблера|Kullback–Leibler divergence, KL divergence
308 Групповая относительная оптимизация политики|group relative policy optimization, GRPO
309 Использование лазеек в награде|reward hacking
310 Без примеров и с несколькими примерами|zero-shot / few-shot
311 Успех за одну или k попыток|pass@1 / pass@k
312 Исследование с отключением компонентов|ablation study
313 Число с плавающей точкой в формате BF16|bfloat16
314 Восьмибитные числа с плавающей точкой|8-bit floating point, FP8
315 Параллелизм по данным|data parallelism, DP
316 Тензорный параллелизм|tensor parallelism, TP
317 Конвейерный параллелизм|pipeline parallelism, PP
318 Параллелизм по экспертам|expert parallelism, EP
319 Пропускная способность|throughput
320 Совместное использование входных и выходных весов|weight tying, tied embeddings
321 Перекрёстное внимание|cross-attention
322 Нормализация до и после подслоя|pre-norm / post-norm
323 Балансировка нагрузки экспертов и вспомогательные потери|expert load balancing / auxiliary loss
324 Выбор среди k лучших|top-k sampling
325 Шаблон чата|chat template
326 Вычислительный бюджет на этапе ответа|test-time compute, thinking budget
327 Накопление градиента|gradient accumulation
328 Сохранение и пересчёт активаций|activation checkpointing / recomputation
329 Смешанная точность|mixed precision
330 Постепенный разгон шага|learning rate warmup
331 Постраничная организация внимания|PagedAttention
332 Кэширование префикса|prefix caching
333 Непрерывное формирование батчей|continuous batching
334 Время до первого токена и интервалы между токенами|TTFT / ITL / TPOT
335 Разреженное внимание DeepSeek и быстрый индексатор|DeepSeek Sparse Attention, DSA / Lightning Indexer
336 Внимание с вентилем|gated attention
337 Поглотитель внимания|attention sink
338 Линейное внимание и дельта-правило|linear attention / delta rule
339 Гибридное внимание|hybrid attention
340 Селективная модель пространства состояний|selective state space model, SSM
341 Мягкое ограничение логитов|logit soft-capping
342 Разбиение изображения на фрагменты|Pan & Scan
343 Кольцевое внимание|ring attention
344 Обмен всех со всеми, отправка и сбор|all-to-all, dispatch / combine
345 Совмещение вычислений и обмена|computation–communication overlap, DualPipe
346 Адаптация малого ранга для квантованной модели|quantized low-rank adaptation, QLoRA
347 Четырёхбитный формат и двойное квантование|NormalFloat 4, NF4 / double quantization
348 Наложение признаков|superposition
349 Однозначность и многозначность признаков|monosemanticity / polysemanticity
350 Управление активациями|activation steering
351 Отслеживание связей и граф вкладов|circuit tracing / attribution graph
352 Межслойный транскодер|cross-layer transcoder, CLT
353 Автоэнкодер с представлением на естественном языке|natural language autoencoder, NLA
354 Оценка процесса и результата|process / outcome supervision, PRM / ORM
355 Самопроверка и проверка проверяющего|self-verification / meta-verification
356 Обобщение от слабого учителя к сильной модели|weak-to-strong generalization
357 Верность цепочки рассуждений|CoT faithfulness
358 Наблюдаемость цепочки рассуждений|CoT monitorability
359 Галлюцинация и отказ от догадки|hallucination / abstention
360 Использование и вызов инструментов|tool use / tool calling
361 Один агент и несколько агентов|single-agent / multi-agent
362 Языковая модель в роли судьи|LLM-as-a-judge
363 Позиционное смещение|position bias
364 Подстраивание под мнение пользователя|sycophancy
365 Отказ и чрезмерный отказ|refusal / over-refusal
366 Косвенное внедрение инструкций|indirect prompt injection
901 Ближайший сосед|Iris · nearest neighbor classification
902 Прогноз по большинству|SMS spam detection · majority class baseline
903 Базовая линейная модель|Wine quality · linear regression baseline
`
    .trim()
    .split('\n')) {
    const [label, en] = row.split('|')
    const split = label.indexOf(' ')
    topics.set(Number(label.slice(0, split)), [label.slice(split + 1), en])
  }

  // Short keys also occur in figures. An ID refers to the same pair as the
  // lesson heading. Extra spellings include the forms used in explanations.
  const lookup = new Map()
  const lower = (word) => word.toLowerCase().replaceAll('ё', 'е')
  function entry(key, ru, en, variants = '') {
    const term = { key, ru, en }
    for (const word of [key, ru, ...variants.split('|')]) {
      if (word && !/^\d+$/.test(word)) lookup.set(lower(word), term)
    }
  }
  for (const [id, [ru, en]] of topics) {
    // Don't infer meanings for ordinary short words or operational IDs.
    if (ru.includes(' ')) lookup.set(lower(ru), { key: String(id), ru, en })
    if (en.includes(' ') && !en.includes(',')) lookup.set(lower(en), { key: String(id), ru, en })
  }
  for (const line of `
vector|Вектор|vector|вектора|вектору|вектором|векторе|векторы|векторов|векторам|векторами
matrix|Матрица|matrix|матрицы|матрицу|матрице|матрицей|матриц|матрицами|матрицах
coordinate|Координата|coordinate|координату|координаты|координат|координате|координатам
dimension|Размерность|dimension|размерности|размерностью
shape|Форма массива|array shape|формы массива|форму массива
axis|Ось массива|axis
dot product|1|скалярного произведения|скалярные произведения
derivative|14|производную|производной|производных|производные
gradient|17|градиента|градиенту|градиентом|градиенты|градиентов|градиентами
gradient descent|20|градиентного спуска
learning rate|24|скорости обучения|скоростью обучения
probability|Вероятность|probability|вероятности|вероятностью|вероятностей|вероятностям
distribution|Распределение|distribution|распределения|распределению|распределении
median|31|медиану|медианы
variance|Дисперсия|variance|дисперсию|дисперсии
quantile|33|квантиля|квантилей
bootstrap|35|бутстрэпа|бутстреп
SE|Стандартная ошибка среднего|standard error of the mean, SE
CSV|Данные с разделителями-запятыми|comma-separated values, CSV
ID|Идентификатор|identifier, ID
feature|Признак|feature|признаки|признака|признаков|признакам|признаку|признаками
target|Целевое значение|target|целевая переменная
label|Метка класса|class label
seed|44|начальное значение генератора
baseline|Базовая модель|baseline
MSE|50
MAE|51
sigmoid|56|сигмоиду|сигмоиды|сигмоидой
threshold|59|порога решения
TP|Истинно положительный ответ|true positive, TP
TN|Истинно отрицательный ответ|true negative, TN
FP|Ложноположительный ответ|false positive, FP
FN|Ложноотрицательный ответ|false negative, FN
accuracy|63
precision|64
recall|65
F1|67|F1-score
ROC-AUC|68|ROC AUC
AP|69
kNN|73|k-NN|k соседей
prior|Априорная вероятность|prior probability|априорной вероятности
initial mean|Начальное среднее|initial mean
ML|Машинное обучение|machine learning, ML|машинного обучения
LLM|Большая языковая модель|large language model, LLM
fold|Часть разбиения|fold|фолд|фолда|фолды
cluster|Кластер|cluster|кластере|кластера|кластеры|кластеров|кластеру
centroid|100|центроиды|центроидов
entropy|80|энтропию|энтропии
overfitting|83|переобучения
bagging|86
boosting|90|бустинга
cross-validation|95|перекрёстной проверки
k-means|104
covariance|106|ковариации
PCA|109
weight|Вес|weight|веса|весу|весов|весами
bias|Смещение|bias|смещения|смещению|смещением
parameter|Параметр модели|model parameter|параметры модели|параметров модели
neuron|Нейрон|neuron|нейрона|нейрону|нейронов|нейроны
activation|Активация|activation|активации|активацию|активаций
activation function|Функция активации|activation function|функцию активации|функции активации
forward pass|110|прямого прохода|прямом проходе
backpropagation|111|обратный проход|обратного прохода
ReLU|116
XOR|119
SGD|125
Adam|127
AdamW|266
optimizer|Оптимизатор|optimizer|оптимизатора|оптимизатору
batch|Батч|batch|батча|батчу|батчи|батчей|батче|батчам|батчами
mini-batch|118|мини-батча|мини-батчу|мини-батче
microbatch|Микробатч|microbatch|микробатча|микробатчей|микробатчам
epoch|Эпоха|epoch|эпохи|эпоху
clipping|Ограничение по координатам|element-wise clipping
gradient clipping|129|ограничение градиента
convolution|132|свёртки|свёртку|свёртке
stride|133
padding|Дополнение|padding
max pooling|135|MaxPool
pooling|Объединение признаков|pooling
CNN|246
RNN|138
gate|Вентиль|gate|вентиля|вентили|вентилем|вентилей
LSTM|140
GRU|141
UTF-8|147
BPE|148
merge|Слияние|merge|слияний|слияния|слияние пары
Unigram|252
BOS|Начало последовательности|beginning of sequence, BOS
EOS|Конец последовательности|end of sequence, EOS
UNK|Неизвестный токен|unknown token, UNK
PAD|Токен заполнения|padding token, PAD
MASK|Токен маски|mask token, MASK
attention masking|Маска|mask|маску|маски|маске|маской
token|Токен|token|токены|токена|токенов|токену|токенам|токенами|токене|токеном|токенах
tokenization|Токенизация|tokenization|токенизации|токенизацию
tokenizer|Токенизатор|tokenizer|токенизатора|токенизатором
embedding|Эмбеддинг|embedding|эмбеддинга|эмбеддинги|эмбеддингов|эмбеддинге|эмбеддингу|эмбеддингом|эмбеддингами
loss|Потери|loss|потеря|потерю|потерь|потери|потерях
loss function|Функция потерь|loss function|функции потерь|функцию потерь
cross-entropy|Перекрёстная энтропия|cross-entropy|кросс-энтропия|кросс-энтропию|кросс-энтропии
bigram|157|биграммы|биграмм
perplexity|159|перплексии|перплексию
NLL|158
TF|Частота термина|term frequency, TF
IDF|Обратная частота документа|inverse document frequency, IDF
TF-IDF|163
Q|Запрос|query, Q|query|запросы|запросом|запросу|запроса|запросов
K|Ключ|key, K|key|ключа|ключи|ключами|ключей|ключу|ключом
V|Значение|value, V
KV|Ключи и значения|keys and values, KV|ключей и значений
attention|Внимание|attention|внимания|внимании|вниманием|вниманию
attention head|Голова внимания|attention head|голов внимания|головы внимания
attention score|168|оценки внимания|оценок внимания
attention weights|Веса внимания|attention weights|весов внимания
self-attention|Самовнимание|self-attention|самовнимания
softmax|171
causal mask|172|причинной маски|причинную маску|маска будущего
causal self-attention|173|причинного внимания|причинном внимании|причинным вниманием
residual connection|175|остаточную связь|остаточной связи|остаточные связи
residual stream|275|остаточный поток|остаточного потока|остаточные потоки|остаточных потоков
LayerNorm|176|layer normalization
MLP|Многослойный перцептрон|multilayer perceptron, MLP
FFN|177|feed-forward
Transformer|Трансформер|Transformer|трансформера|трансформере|трансформеров
patch|Патч|patch|патчи|патча|патчей|патчами|патчу|патче
encoder|Энкодер|encoder|энкодера|энкодере|энкодером
decoder|Декодер|decoder|декодера|декодере|декодером
logit|Логит|logit|логиты|логитам|логита|логиту|логитов|логитами|logits
argmax|Индекс максимума|argmax
RMSNorm|194
RoPE|195|rotary position embedding
MHA|188
GQA|196
SwiGLU|198
SiLU|Сигмоидный линейный блок|sigmoid linear unit, SiLU
GELU|Гауссов линейный блок|Gaussian error linear unit, GELU
KV-кэш|199|KV-cache|кэш KV|KV cache|KV-кэша|KV-кэше|KV-кэшу|KV-кеш|KV-кеша
MoE|200|mixture of experts|смеси экспертов|смесью экспертов
router|Маршрутизатор|router|маршрутизатора|маршрутизатором
routed expert|Выбираемый эксперт|routed expert|маршрутизируемых экспертов|выбранных экспертов
shared expert|Общий эксперт|shared expert|общего эксперта
LoRA|202
quantization|Квантование|quantization|квантования|квантованию
INT8|Восьмибитное целое со знаком|signed 8-bit integer, INT8
RAG|204
retrieval|Поиск документов|retrieval
chunk|Фрагмент документа|chunk|фрагмента документа|фрагменты документа|чанк|чанков
policy|Политика|policy|политики|политику|политикой
reward|Награда|reward|награды|награду|наград|наградам
advantage|Преимущество|advantage|преимущества|преимуществ
RL|Обучение с подкреплением|reinforcement learning, RL|обучения с подкреплением
NaN|Не число|not a number, NaN
MNIST|Набор рукописных цифр|Modified National Institute of Standards and Technology database, MNIST
CPU|Центральный процессор|central processing unit, CPU
GPU|Графический процессор|graphics processing unit, GPU
BatchNorm|249|batch normalization
GPT|Генеративный предобученный трансформер|generative pre-trained Transformer, GPT
PPO|Проксимальная оптимизация политики|proximal policy optimization, PPO
PPO-Clip|254
prefill|Первичное заполнение кэша|prefill|первое заполнение памяти
decode|Пошаговая генерация|decode
Full|Создание записей и адресов|Full
Reindex|Перевыбор адресов|Reindex
Reuse|Повторное чтение по готовым адресам|Reuse
SWA|Внимание в скользящем окне|sliding window attention, SWA
ViT|Зрительный трансформер|Vision Transformer, ViT
Engram|260
mHC|259
DSpark|Ветвь чернового предсказания|DSpark
CSA2|Сжатое разреженное внимание|CSA2
indexer|Индексатор|indexer|индексатора|индексатору|индексатором
aligner|Проектор зрительных признаков|aligner
NUMA|267
CUDA|Платформа параллельных вычислений|Compute Unified Device Architecture, CUDA
SFT|280
RLHF|284
DPO|285
RLVR|286
MLA|296
MTP|297
YaRN|298
sampling|Сэмплирование|sampling|сэмплирования|семплирование|семплирования
temperature|300|температуре|температуры|температуру
top-p|301|nucleus sampling
CoT|302|цепочки рассуждений
distillation|303|дистилляция|дистилляции
KL|307|KL-дивергенция|KL divergence|KL-дивергенции
GRPO|308
Pass@k|Успех хотя бы в одной из k попыток|pass@k
BF16|313|bfloat16
FP8|314
FP4|Четырёхбитные числа с плавающей точкой|4-bit floating point, FP4
float32|250|f32|FP32
E5M2|Пять битов порядка и два бита дроби|E5M2
E4M3|Четыре бита порядка и три бита дроби|E4M3
top-k|324|top-k sampling
TTFT|Время до первого токена|time to first token, TTFT
ITL|Интервал между токенами|inter-token latency, ITL
TPOT|Время на выходной токен|time per output token, TPOT
PRM|Модель награды за шаги|process reward model, PRM
ORM|Модель награды за результат|outcome reward model, ORM
NF4|Четырёхбитный формат NormalFloat|NormalFloat 4, NF4
QLoRA|346
train|Обучающая выборка|training set, train|обучающей выборке
validation|Проверочная выборка|validation set|валидация|валидации|валидацию|проверочной выборке
test|Тестовая выборка|test set|тестовой выборке
ln|Натуральный логарифм|natural logarithm, ln
exp|Экспонента|exponential function, exp|экспоненты|экспоненту
tanh|Гиперболический тангенс|hyperbolic tangent, tanh
`
    .trim()
    .split('\n')) {
    const [key, ru, ...fields] = line.split('|')
    if (/^\d+$/.test(ru)) entry(key, ...topics.get(+ru), fields.join('|'))
    else entry(key, ru, fields.shift(), fields.join('|'))
  }

  entry('DP', ...topics.get(315))
  entry('PP', ...topics.get(317))
  entry('EP', ...topics.get(318))
  entry('QKV', 'Запрос, ключ и значение', 'query, key, value, QKV')
  entry('QK', 'Запрос и ключ', 'query and key, QK')
  entry('BPTT', ...topics.get(139))
  entry('QK-Norm', ...topics.get(197))
  entry('temperature', ...topics.get(300), 'температуры|температуру|температурой')
  entry('top-p', ...topics.get(301), 'nucleus sampling')
  entry('vocabulary', 'Словарь', 'vocabulary', 'словаря|словаре|словарю|словарём|словари|словарей')
  entry('model', 'Модель', 'model', 'модели|моделью|моделей')
  entry('layer', 'Слой', 'layer', 'слоя|слои|слое|слоёв|слоях')
  entry('MLM', ...topics.get(184))
  entry('context', 'Контекст', 'context', 'контекста|контексте|контексту|контекстом')
  entry('projection', 'Проекция', 'projection', 'проекции|проекцию|проекций|проекциями')
  entry('attention mask', 'Маска внимания', 'attention mask', 'маску внимания|маски внимания')
  entry('normalization', 'Нормализация', 'normalization', 'нормализации|нормализацию|нормализацией')
  entry('cache', 'Кэш', 'cache', 'кэширование данных|кэша|кэше|кэшу')
  entry('training', 'Обучение', 'training', 'обучения|обучении|обучением')
  entry('inference', 'Выполнение модели', 'inference', 'инференс|инференса|инференсе')
  entry('neural network', 'Нейронная сеть', 'neural network', 'нейронной сети|нейросеть|нейросети')
  entry('expert', 'Эксперт', 'expert', 'эксперты|экспертами|эксперта|экспертов|эксперту')
  entry('routing', 'Маршрутизация', 'routing', 'маршрутизации|маршрутизацию')
  entry('sink', ...topics.get(337), 'поглотителя внимания|attention sink|пустой вклад|пустого вклада')
  entry('pre', 'Коэффициенты чтения потоков', 'pre')
  entry('post', 'Коэффициенты добавления результата', 'post')
  entry('comb', 'Коэффициенты смешивания потоков', 'comb')
  entry('softplus', 'Сглаженный выпрямитель', 'softplus')
  entry('cos', 'Косинус', 'cosine, cos', 'косинусом|косинуса')
  entry('sin', 'Синус', 'sine, sin', 'синуса|синусом')
  entry('log', 'Логарифм', 'logarithm, log', 'логарифма|логарифму|логарифмы')
  entry('nprobe', 'Число просматриваемых групп', 'nprobe')
  entry('efSearch', 'Размер списка кандидатов при поиске', 'efSearch')
  entry('p95', '95-й процентиль', '95th percentile, p95')
  entry('LSM-tree', ...topics.get(270))
  entry('DualPipe', ...topics.get(345))
  entry('pre-norm', 'Нормализация до подслоя', 'pre-norm')
  entry('post-norm', 'Нормализация после сложения', 'post-norm')
  entry(
    'ROC',
    'Кривая зависимости доли верных обнаружений от доли ложных тревог',
    'receiver operating characteristic, ROC',
  )
  entry('AUC', 'Площадь под кривой', 'area under the curve, AUC')
  entry('TD', 'Временная разность', 'temporal difference, TD')
  entry('autoencoder', 'Автоэнкодер', 'autoencoder', 'автоэнкодера|автокодировщик')
  entry('sliding window', 'Скользящее окно', 'sliding window', 'скользящего окна|скользящем окне')
  entry('chat template', ...topics.get(325), 'шаблона чата|шаблоном чата')
  entry('masking', 'Маскирование', 'masking', 'маскирования')
  entry(
    'causal encoder-decoder',
    'Причинный энкодер и декодер',
    'causal encoder-decoder',
    'причинном энкодере и декодере',
  )
  entry('attention query', 'Запрос внимания', 'query, Q', 'запроса внимания|запросы внимания')
  entry('input prompt', 'Входной запрос', 'prompt', 'входного запроса')
  entry('tensor', 'Тензор', 'tensor', 'тензора|тензору|тензоры|тензоров|тензоре')
  entry('array', 'Массив', 'array', 'массива|массиву|массивов|массивы|массиве|массивам')
  entry('sample', 'Выборка', 'sample', 'выборку|выборке|выборки|выборках')
  entry('residual streams', 'Остаточные потоки', 'residual streams', 'остаточных потоков')
  entry('hidden layer', ...topics.get(245), 'скрытом слое|скрытого слоя')
  entry('frequency', 'Частота', 'frequency', 'частоты|частоту')
  entry('distance', 'Расстояние', 'distance', 'расстояния|расстоянию|расстояний')
  entry('matrix multiplication', ...topics.get(11), 'умножение матриц|произведения матриц|умножения матриц')
  entry('error', 'Ошибка прогноза', 'prediction error', 'ошибки прогноза|ошибку прогноза')
  entry('contribution', 'Вклад', 'contribution', 'вклада|вкладов|вклады|вкладу|вкладами')
  entry('SSE', 'Сумма квадратов ошибок', 'sum of squared errors, SSE')
  entry('RMSE', 'Корень из среднего квадрата ошибки', 'root mean squared error, RMSE')
  entry('BCE', 'Двоичная перекрёстная энтропия', 'binary cross-entropy, BCE')
  entry('TPR', 'Доля найденных положительных примеров', 'true positive rate, TPR')
  entry('FPR', 'Доля ложных тревог среди отрицательных примеров', 'false positive rate, FPR')
  entry('HNSW', ...topics.get(272))
  entry('IVF-Flat', ...topics.get(271))
  entry('FlashAttention', ...topics.get(277))
  entry('DSA', 'Разреженное внимание DeepSeek', 'DeepSeek Sparse Attention, DSA')
  entry('SSM', ...topics.get(340))
  entry('SAE', ...topics.get(276))
  entry('CLT', ...topics.get(352))
  entry('NLA', ...topics.get(353))
  entry('warmup', ...topics.get(330))
  entry('dropout', 'Случайное отключение нейронов', 'dropout')
  entry('fine-tuning', 'Дообучение', 'fine-tuning', 'дообучения|дообучении')
  entry('pre-training', ...topics.get(287), 'pretraining|предобучение|предобучении|предобучения')
  entry('prompt', 'Запрос к модели', 'prompt', 'промпт|промпта|промпту|промпте|промпты|промптов')
  entry('logits', 'Логиты', 'logits')
  entry('classification', 'Классификация', 'classification', 'классификации|классификацию')
  entry('regression', 'Регрессия', 'regression', 'регрессии|регрессию')
  entry('classifier', 'Классификатор', 'classifier', 'классификатора|классификатору')
  entry('dataset', 'Набор данных', 'dataset', 'набора данных|наборе данных|датасет|датасета')
  entry('sampling', 'Сэмплирование', 'sampling', 'сэмплирования|семплирование|семплирования')
  entry('decoding', 'Декодирование', 'decoding', 'декодирования|декодировании')
  entry('position', 'Позиция', 'position', 'позиции|позицию|позициям|позиций|позициях')
  entry('bias term', 'Смещение нейрона', 'bias term')
  entry('bias position', ...topics.get(363), 'позиционного смещения')
  entry('bootstrap sample', 'Выборка с возвращением', 'sampling with replacement')
  entry('neighbor count', 'Число соседей', 'number of neighbors', 'k соседей')
  entry('mean', 'Среднее арифметическое', 'arithmetic mean')
  entry('L1', ...topics.get(2))
  entry('L2', ...topics.get(3))
  // Some experiments focus on one component of the larger lesson.
  const focus = new Map([
    [109, ['Проекция на главную ось', 'PCA projection']],
    [143, ['Шаг между элементами ядра', 'dilation']],
    [255, ['Скользящее окно', 'sliding window']],
    [256, ['Частичный позиционный поворот', 'partial rotary embedding']],
    [259, ['Остаточные потоки', 'residual streams']],
    [264, ['Учебный прямой проход DeepSeek', 'DeepSeek forward pass']],
    [272, ['Поиск по графу', 'graph search']],
    [295, ['Плотные и разреженные вычисления', 'dense versus sparse computation']],
    [302, ['Промежуточные шаги', 'intermediate steps']],
    [306, ['Поправка по отношению вероятностей', 'importance weight']],
    [308, ['Преимущество относительно группы', 'group relative advantage']],
    [354, ['Награда за ход решения', 'process reward']],
    [361, ['Планирование работы нескольких агентов', 'multi-agent scheduling']],
    [366, ['Приоритеты инструкций', 'instruction hierarchy']],
  ])
  const escape = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  const normalize = (s) =>
    lower(s)
      .replaceAll('кеш', 'кэш')
      .replace(/[\s‑–—_-]+/g, '')
  const searchNames = new Map([
    [2, ['норма L1']],
    [3, ['норма L2']],
    [11, ['умножение матриц', 'матричное умножение', 'matrix multiplication']],
    [50, ['ошибки прогноза', 'квадратичная ошибка']],
    [51, ['ошибки прогноза', 'абсолютная ошибка']],
    [53, ['L2 регуляризация', 'регуляризация L2']],
    [55, ['МНК', 'метод наименьших квадратов']],
    [90, ['градиентный бустинг', 'gradient boosting', 'GBDT']],
    [127, ['оптимизатор Adam']],
    [148, ['БПЕ', 'байтовое парное кодирование']],
    [183, ['padding attention mask', 'маска дополнения']],
    [266, ['оптимизатор AdamW']],
  ])
  // Reuse the glossary's case forms and spellings without inserting them in headings.
  const related = new Map([
    ['TP', [61, 64, 65]], ['FP', [61, 64]], ['TN', [61]], ['FN', [61, 65]],
    ['MLP', [245, 247, 248]], ['RL', [215, 216, 217, 218, 219, 220, 254, 284, 286, 308]],
    ['attention mask', [172, 183]],
  ])
  const byEnglish = new Map()
  for (const [id, [, en]] of topics) {
    if (!byEnglish.has(en)) byEnglish.set(en, [])
    byEnglish.get(en).push(id)
  }
  for (const [word, term] of lookup) {
    if (word.length < 2) continue
    for (const id of related.get(term.key) || byEnglish.get(term.en) || []) {
      if (!searchNames.has(id)) searchNames.set(id, [])
      searchNames.get(id).push(word, term.en)
    }
  }
  function searchIndex(id, fields) {
    const names = [...topics.get(id), ...(focus.get(id) || []), ...(searchNames.get(id) || []), ...fields]
    // Keep word starts for abbreviations and field boundaries for compound names.
    const words = lower(names.join(' ')).replaceAll('кеш', 'кэш').split(/[^\p{L}\p{N}]+/u)
    return { words: new Set(words), text: names.filter(Boolean).map(normalize).join('\n') }
  }
  function filter(query) {
    const needle = normalize(query)
    const number = /^l[12]$/.test(needle) ? null : needle.match(/^(?:урок|lesson|l)?[№#]?(\d+)$/)
    if (number) return (id) => id === Number(number[1])
    const exactWord = /^(l1|l2|lora|adam|mae|mse|auc|roc|pca|mlp|dpo|ppo|grpo|kl|rl|rnn|cnn|bpe|gpt|tp|fp|tn|fn|kv|rag|sft|moe)$/.test(needle)
    const parts = query.trim().split(/\s+/).map(normalize).filter(Boolean)
    return (_, { words, text }) => exactWord ? words.has(needle)
      : text.includes(needle) || (parts.length > 1 && parts.every(part => words.has(part)))
  }
  const english = (en) => `<em class="term-en" lang="en">${escape(en)}</em>`
  const sectionAliases = [
    'Векторы и матрицы',
    'Производные и оптимизация',
    'Вероятность и статистика',
    'Данные и воспроизводимость',
    'Регрессия и классификация',
    'Как оценивать прогнозы',
    'Соседи и наивный Байес',
    'Деревья и ансамбли',
    'Валидация, кластеры и PCA',
    'Граф вычислений и нейросети',
    'Обучение и численная точность',
    'Свёртки и распознавание цифр',
    'Память последовательности и сигналы',
    'Токены, словари и эмбеддинги',
    'Языковая модель и обучение на именах',
    'Распределение работы между устройствами',
    'Поиск и ответы по документам',
    'Диффузия и обучение с подкреплением',
    'Оценка, сохранение и запуск модели',
    'Внимание и выбор токенов',
    'Transformer и зрение',
    'От декодера к обучению GPT',
    'Корпус, масштаб и оценка',
    'Современные блоки и варианты внимания',
    'Адаптация и сжатие весов',
    'Представления и интерпретация',
    'От базовой модели к демонстрациям',
    'Обратная связь и проверка решений',
    'Оценка поведения и инструменты',
    'Обслуживание запросов',
    'Длинная память и эксперты',
    'От мультимодального входа к DeepSeek-V4.1-Flash-1214',
    'Практикум lesson-datasets',
  ]
  const sections = [
    'Vectors and matrices',
    'Derivatives and optimization',
    'Probability and statistics',
    'Data and reproducibility',
    'Regression and classification',
    'Prediction metrics',
    'Nearest neighbors and naive Bayes',
    'Trees and ensembles',
    'Validation, clustering and PCA',
    'Computation graphs and neural networks',
    'Training and numerical precision',
    'Convolutions and digit recognition',
    'Sequence memory and signals',
    'Tokens, vocabularies and embeddings',
    'Language modeling and training on names',
    'Distributed computing',
    'Retrieval and document question answering',
    'Diffusion and reinforcement learning',
    'Model evaluation, saving and inference',
    'Attention and token selection',
    'Transformers and computer vision',
    'From the decoder to GPT training',
    'Corpora, scaling and evaluation',
    'Modern blocks and attention variants',
    'Weight adaptation and compression',
    'Representations and interpretability',
    'From the base model to demonstrations',
    'Feedback and solution verification',
    'Behavior evaluation and tools',
    'Model serving',
    'Long-term memory and experts',
    'Multimodal input and DeepSeek-V4.1-Flash-1214',
    'Dataset exercises',
  ]
  const section = (j, title) => english(sections[j] || title)
  const heading = (i, title) => english(topics.get(i)?.[1] || title)

  // Collect glossary entries without changing the wording of examples or formulas.
  const quoted = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replaceAll('е', '[её]')
  const phrases = [...lookup.keys()].sort((a, b) => b.length - a.length).map(quoted)
  const pattern = new RegExp(`(?<![\\p{L}\\p{N}_])(?:${phrases.join('|')})(?![\\p{L}\\p{N}_])`, 'giu')
  const common = new Set(['model', 'position', 'layer', 'training', 'context', 'expert'])
  function meaning(word, i) {
    const term = lookup.get(lower(word))
    if (!term) return
    const { key } = term
    if (key === 'TP' && i >= 315 && i <= 318) return { key, ru: topics.get(316)[0], en: topics.get(316)[1] }
    if (key === 'Q' && (i === 220 || i === 218 || i === 219) && word === 'Q')
      return { key, ru: 'Ценность действия', en: 'action value, Q' }
    if (['Q', 'K', 'V', 'KV', 'QKV', 'QK'].includes(key)) {
      if (word.length === 1 && word !== key) return
      if (key === 'V' && word !== 'V') return
      if (
        !(
          (i >= 167 && i <= 201) ||
          [
            1, 253, 255, 256, 257, 258, 259, 264, 275, 277, 296, 321, 331, 332, 335, 336, 337, 338, 339, 343,
          ].includes(i)
        )
      ) {
        if (key === 'Q' && i >= 162 && i <= 166) return { key, ru: 'Поисковый запрос', en: 'search query' }
        return
      }
    }
    if (key === 'L2' && i === 53) return { key, ru: topics.get(53)[0], en: topics.get(53)[1] }
    if (key === 'bias' && (i < 50 || i === 363)) return
    if (key === 'advantage' && i < 215) return
    if ((key === 'Full' || key === 'Reuse' || key === 'Reindex') && ![258, 264].includes(i)) return
    if (key === 'MASK' && word !== 'MASK') return lookup.get('маска')
    if (['pre', 'post', 'comb'].includes(key) && i !== 264 && i !== 259) return
    return term
  }
  function decorate(root, i, card = null, seen = new Set()) {
    if (!root || root.dataset.terms) return
    root.dataset.terms = '1'
    const legacy = root.matches('.guide li')
    seen.add(topics.get(i)?.[1])
    const captions = legacy
      ? '.matrix, .bars'
      : 'h2, h3, .board, .ds-circuit, .ds-inspector, .ds-stage > div:not(.ds-refs, .ds-switch), .ds-stage > section, .task > article:not(.explain), .trace, .task > .equation, .task > .scroll'
    const pending = new Map()
    const remember = (term, word) => {
      if (!seen.has(term.en) && !pending.has(term.en)) pending.set(term.en, { term, word })
    }
    const prose = legacy
      ? 'p'
      : '.task > p, .explain p, .workspace > .take p, .paper > b, .task > article > p, .ds-stage > p, .ds-note, .ds-inspector p'
    // Read each text node separately so adjacent cells (e.g. TP, FP) cannot
    // turn into a single unknown word. Use only visible steps, never solutions.
    const nodes = [...root.querySelectorAll(`${prose}, ${captions}`)]
    if (card) nodes.push(card)
    for (const node of nodes) {
      const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT)
      for (let text = walker.nextNode(); text; text = walker.nextNode()) {
        if (!/[a-zа-яё]/i.test(text.data) || text.parentElement.closest('details,code,.term-en,.quiz'))
          continue
        for (const m of text.data.matchAll(pattern)) {
          const term = meaning(m[0], i)
          if (i === 264 && term?.key === 'Q' && /[а-яё]/i.test(m[0])) continue
          if (term) remember(term, m[0])
        }
      }
    }
    const list = [...pending.values()].filter(
      ({ term, word }) => !seen.has(term.en) && (!common.has(term.key) || !/[а-яё]/i.test(word)),
    )
    if (!list.length) return
    const key = document.createElement('div')
    key.className = 'term-key'
    const item = ({ term }) => english(term.en)
    // Keep the most useful symbols visible, even on a narrow phone.
    const priority = ({ term, word }) => ({ Q: 0, K: 1, V: 2, KV: 3 })[term.key] ?? (/[а-яё]/i.test(word) ? 5 : 4)
    list.sort((a, b) => priority(a) - priority(b))
    list.forEach(({ term }) => seen.add(term.en))
    key.innerHTML = list.map(item).join(' · ')
    const before = root.querySelector(
      ':scope > .ds-refs, :scope > .trail, :scope > .ds-controls, :scope > .challenge, :scope > .trace',
    )
    root.insertBefore(key, before)
  }
  const experiment = (i) => (focus.has(i) ? english(focus.get(i)[1]) : '')
  return { topics, sections, sectionAliases, section, heading, focus, experiment, normalize, searchIndex, filter, notation: english, decorate, meaning }
})()

// A second, independent pencil-and-paper example per lesson. The exact
// same material is used in the standalone lessons and in the Rust preview.
const extraExamples = new Map(
  `
1 Когда два ненулевых вектора дают ноль?|[2, 1] · [3, −6] → 2 × 3 + 1 × (−6) → 6 − 6 = 0|Вклады погасили друг друга. Если заменить −6 на −5, второй вклад вырастет на 1, поэтому сумма станет 1. Нулевой результат сам по себе ничего не говорит о количестве ненулевых координат.
2 До почты три квартала вправо и четыре вниз. Что изменится, если пойти четыре вверх?|[3, −4] → 3 + 4 = 7. Для [3, 4] тоже получаем 7.|Модуль стирает знак до сложения. Из длины можно восстановить число пройденных рёбер, но направление потеряно. Вернуться к началу по той же дороге стоит ещё 7.
3 Две дороги по семь кварталов. Одинаковы ли прямые расстояния?|[3, 4] → √(9 + 16) = 5. Для [7, 0] получаем √(49 + 0) = 7.|Первый путь делает поворот, и диагональ срезает угол. Во втором случае весь путь лежит на одной прямой, сокращать нечего.
4 Датчик сдвинулся из [2, 1] в [5, 5]. Что даст обратный путь?|Вперёд получаем 3² + 4² = 25. Назад получаем (−3)² + (−4)² = 25.|При смене направления обе разности меняют знак. Квадрат стирает знак, поэтому порядок точек роли не играет.
5 Как выбрать ближайший склад без извлечения корня?|От дома до А смещения [3, 4], до Б [0, 6]. Суммы квадратов равны 25 и 36. Длины равны 5 и 6.|Корень сохраняет порядок. Для выбора склада можно остановиться на 25 и 36, а для расчёта стоимости проезда нужны сами длины.
6 Удвоим все признаки документа. Станет ли он ближе к запросу [1, 0]?|Для [3, 4] получаем 3 / (1 × 5) = 0,6. Для [6, 8] получаем 6 / (1 × 10) = 0,6.|Числитель удвоился вместе с длиной. Деление убрало масштаб, направление осталось тем же.
7 Какой сосед лучше для [1, 0] — А [10, 0] или Б [1, 1]?|Расстояния равны 9 и 1. Косинусы равны 1 и 1/√2 ≈ 0,707.|По близости координат выигрывает Б. Если важны только пропорции, А в точности воспроизводит направление.
8 Почему индекс 4 ведёт в разные ячейки одного массива?|Уложим числа от 1 до 12 по три в ряд. Тогда 4 = 1 × 3 + 1. По четыре в ряд получим 4 = 1 × 4 + 0.|Число 5 осталось на месте в памяти, но номер столбца изменился.
9 Как столбец превращается в строку?|Возьмём числа от 1 до 12 по три в ряд. Столбец 1 содержит [2, 5, 8, 11]. Это новая строка 1.|Индексы поменялись ролями. Элемент 5 сохранил оба индекса 1, потому что лежал на диагонали.
10 Что вернёт матрица A для входа [0, 1, 0]?|Из строк [1, 2, 2], [3, 4, 1], [2, 1, 3] остаются вторые элементы: [2, 4, 1].|Вход обнулил вклад крайних столбцов. Так можно проверить чтение столбца 1.
11 Поменяем местами первые два столбца B. Что изменится?|Строка [1, 2, 2] даёт [21, 26, 11]. После перестановки получим [26, 21, 11].|Каждый столбец задаёт отдельный выход. Перестановка меняет адрес суммы, сохраняя пары множителей.
12 Почему иногда исключение неизвестного оставляет только нули?|Дано x + y = 4 и 2x + 2y = 8. Вычитаем удвоенное первое уравнение из второго → 0 = 0.|Вторая строка повторяет первое условие. Подходят и [1, 3], и [2, 2]. Если справа поставить 9, останется противоречие 0 = 1.
13 Как собрать попарные совпадения столбцов?|Первые два столбца A дают 1 × 2 + 3 × 4 + 2 × 1 = 16. Сами с собой они дают 14 и 21.|В произведении AᵀA строками слева стали исходные столбцы. На диагонали стоят суммы квадратов.
14 У квадрата в точке ноль наклон нулевой. Почему значение всё же меняется?|При x = 0,1 прирост равен 0,01, отношение к шагу равно 0,1. При x = 0,01 получаем 0,0001 / 0,01 = 0,01.|Отношение стремится к нулю вместе с шагом. Производная описывает локальный наклон, а при конечном шаге остаётся квадрат шага.
15 Как влияют стороны прямоугольника на площадь?|Было 2 × 5 = 10. Увеличим только ширину на 1 → 3 × 5 = 15. Вернём её и увеличим высоту → 2 × 6 = 12.|Каждая единица ширины добавляет целую полосу высотой 5. Поэтому две частные производные различны — 5 и 2.
16 Что станет с малым возмущением после двух функций?|Сначала y = 3x, потом z = 2y + 1. Для x = 1 путь 1 → 3 → 7. Для 1,1 путь 1,1 → 3,3 → 7,6.|Первый участок утроил изменение, второй удвоил его. Общий множитель равен 3 × 2 = 6. Постоянная единица сократилась при сравнении.
17 Куда двигаться, чтобы уменьшить 2x − 3y?|В точке [1, 1] значение −1. Градиент [2, −3]. Вычитаем его десятую часть → [0,8; 1,3]. Получаем 1,6 − 3,9 = −2,3.|У y множитель отрицательный. Поэтому уменьшение функции требует увеличения y, хотя x мы уменьшаем.
18 Откуда в знаменателе берётся двойка?|Для x² около 2 берём соседей 1,5 и 2,5. Разность значений 6,25 − 2,25 = 4. Расстояние между входами 2,5 − 1,5 = 1.|Каждый сосед отстоит от центра на 0,5. Если поделить на 0,5 вместо полного расстояния, наклон удвоится до 8.
19 Как найти перепутанные компоненты градиента?|Для 3x + y кто-то записал [1, 3]. От [0, 0] сдвигаем только x на 0,1 → выход 0,3. Затем только y → 0,1.|Делим каждый прирост на 0,1 и получаем [3, 1]. Одновременный сдвиг скрыл бы ошибку, ведь обе суммы равны 4.
20 Можно ли перелететь через минимум и всё же улучшить ответ?|Потери x², старт x = 2, наклон 4. При шаге 0,75 получаем 2 − 0,75 × 4 = −1. Потери упали с 4 до 1.|Знак сменился, но расстояние до нуля сократилось. Проверять нужно потери после обновления.
21 Почему нельзя повторять первый градиент три раза?|Для x² и шага ¼ правило x ← x − ¼ × 2x даёт 4 → 2 → 1 → 0,5.|Наклон меняется после каждого присваивания. Если всё время вычитать первые 2, путь будет 4 → 2 → 0 → −2.
22 Почему нулевой наклон ещё не гарантирует минимум?|В точке 0 у x² и −x² наклон одинаков и равен 0. На обоих соседях ±1 первая функция даёт 1, вторая −1.|У первой функции соседи выше центра, у второй ниже. Остановка по одному наклону не различит эти случаи.
23 Два объекта требуют противоположных поправок. Изменится ли вес?|Один градиент равен 6, второй −2. Средний (6 − 2) / 2 = 2. При весе 1 и шаге 0,1 получим 0,8.|В среднем сохранилась часть первого сигнала. Если второй станет −6, шаг исчезнет, хотя каждый объект по отдельности просит изменения.
24 Как заставить обучение ходить по кругу?|Для потерь x² возьмём шаг 1. Тогда x − 1 × 2x = −x. Путь 3 → −3 → 3 даёт потери 9 → 9 → 9.|Шаг всякий раз переносит нас на такое же расстояние с другой стороны. При шаге ½ сразу попадём в ноль.
25 В коробке 8 писем, 3 со ссылкой, из них 2 нежелательных. Каков риск среди писем со ссылкой?|Оставляем 3 подходящих письма. Искомая доля 2/3. Доля среди всех писем, одновременно нежелательных и со ссылкой, равна 2/8.|Условие меняет множество, по которому делим. Числитель остался равен двум.
26 Два раза тянем шар из двух красных и двух синих. Важен ли возврат?|С возвратом два красных имеют шанс ½ × ½ = ¼. Без возврата после первого красного остаётся один из трёх → ½ × ⅓ = ⅙.|Во втором опыте первый выбор изменил состав коробки. Перемножать две исходные доли уже нельзя.
27 Важна ли редкость спама для фильтра?|Из 1000 писем спамом оказались 10. Фильтр отметил 9 из них и ещё 99 обычных. Среди отмеченных спама 9 / 108 = 1/12.|Высокая доля обнаружения 9/10 относится только к спаму. В папку попадают также ложные тревоги из гораздо большей группы.
28 Можно ли ожидать 2,5 монеты, если столько никогда не дают?|Три равновероятные карточки дают по 0, четвёртая даёт 10. Среднее (0 + 0 + 0 + 10) / 4 = 2,5.|Десять распределили между четырьмя равновероятными исходами. За одну попытку получим только 0 или 10.
29 Достаточно ли четырёх попыток, чтобы увидеть шанс ¼?|Правило успеха — случайное число меньше 0,25. Фиксированный ряд 0,3 / 0,7 / 0,8 / 0,9 даёт 0 попаданий.|В этой серии доля 0/4. Она зависит от выпавших чисел, тогда как интервал успеха занимает четверть отрезка от 0 до 1.
30 Почему среднее средних иногда ошибочно?|В группе А один ответ 10, в Б три ответа по 2. Среднее по группам (10 + 2) / 2 = 6. По ответам (10 + 6) / 4 = 4.|В первой формуле один ответ А весил столько же, сколько три из Б вместе.
31 Что будет с медианой после замены 100 на 1000?|У ряда 1, 3, 5, 100 два центра — 3 и 5. Полусумма 4. После замены в центре снова 3 и 5.|Крайнее значение осталось справа от обеих середин. Среднее при этом вырастет на 900 / 4 = 225.
32 Почему два разбросанных числа дают делитель 1?|У 2 и 6 среднее 4. Отклонения −2 и 2. Выборочная дисперсия (4 + 4) / (2 − 1) = 8.|После оценки среднего отклонения обязаны дать в сумме ноль. Свободно выбрать можно лишь одно из двух.
33 Почему у разных квантилей может быть один ответ?|В ряду 1, 1, 1, 1, 9 и четверть, и половина пути по индексам от 0 до 4 попадают на единицы.|Квантиль выбирает место в отсортированном ряду. На разных местах может лежать одно число.
34 Что сужает интервал для среднего при том же разбросе?|Возьмём стандартное отклонение 6 и учебный множитель 2. Для 9 независимых наблюдений полуширина 2 × 6 / √9 = 4. Для 36 получаем 2.|В знаменателе стоит корень. Чтобы уменьшить полуширину вдвое при этих условиях, пришлось собрать вчетверо больше данных.
35 Почему в повторной выборке может исчезнуть единственный большой ответ?|Из [1, 1, 10] с возвращением берём индексы [0, 1, 0] → среднее 1. Индексы [2, 2, 1] дают 7.|Один индекс разрешено взять несколько раз. Поэтому средние меняются даже при неизменной длине выборки.
36 Достаточно ли среднего времени ответа?|Сервер А отвечает за [5, 5, 5] мс, Б за [1, 1, 13] мс. У обоих среднее 15 / 3 = 5 мс.|У Б два быстрых запроса компенсировали задержку третьего. Максимум 13 и медиана 1 показывают, что испытали разные клиенты.
37 Два столбца читаются как числа. Почему нужно проверить заголовок?|Ждём «цена,количество», получили «количество,цена» и строку 2,90. При чтении по позиции единица товара стоит 2 вместо 90.|Проверка типа пропустит подмену. Проверка порядка полей ловит её ещё до вычисления признаков.
38 Что теряется, если молча заменить ошибку разбора нулём?|В колонке количества лежат 4, «нет» и 0. После замены среднее 4/3. Среди двух известных значений среднее 4/2 = 2.|Ноль тоже является измерением. Подстановка добавила наблюдение и изменила знаменатель.
39 Почему после случайного разбиения нужно проверить состав частей?|Из пяти объектов только один положительный. Он целиком попал в проверку, в обучении осталось четыре отрицательных.|Модель не увидит ни одного примера нужного класса. Одним перемешиванием невозможно поместить единственный объект в обе независимые части.
40 Что изменится, если вместо верхней медианы выбрать среднее?|В обучении известны суммы 2 и 6. Верхняя медиана равна 6, а среднее равно 4. Применим второе правило к суммам «?» и 100. Вместо вопроса ставим 4.|Если включить 100 в расчёт среднего, подстановка станет 36. Ответ для первого клиента начнёт зависеть от случайного соседа по партии.
41 Можно ли кодировать города числами 1, 2, 3 и сравнивать расстояния?|Разности кодов между первым и вторым равны 1, между первым и третьим — 2. При отдельных индикаторах [1,0,0], [0,1,0], [0,0,1] обе суммы квадратов равны 2.|Нумерация создала порядок, которого в исходной категории не было.
42 Модель угадывает отмену заказа по сумме возврата. В чём подвох?|В момент заказа сумма ещё неизвестна. Через день у отменённых заказов она положительна. На архиве проверка «возврат больше нуля» выглядит убедительно.|В архив попало последствие целевого события. Для честной проверки нужно восстановить поля, известные именно на момент прогноза.
43 Почему тестовая точка может выйти за диапазон обучения?|В обучении минимум 2, максимум 6. Преобразуем 8 по тем же границам → (8 − 2) / (6 − 2) = 1,5.|Прежняя шкала сохраняет информацию о превышении. Пересчёт максимума на тесте замаскировал бы его.
44 Достаточно ли одного и того же начального числа генератора?|Пусть получились индексы 2, 0, 1. Для [а, б, в] первым будет «в». Для [в, б, а] по тем же индексам первым будет «а».|Генератор повторил индексы. Чтобы повторились объекты, нужен ещё и прежний порядок данных.
45 Что предскажет модель, которая никогда не видела признаков?|В обучении метки А, А, Б. Всем выдаём А. На проверке Б, Б, А правильным окажется 1 ответ из 3.|Класс выбирается по обучению. Если выбрать Б по проверке, оценка 2/3 будет уже подогнана под проверочные ответы.
46 Почему нужно сохранять параметры после разбора аргументов?|В первом запуске доля проверки задана явно как 0,2. Во втором аргумент пропущен и действует такое же значение по умолчанию. Из 100 строк берём 20 в обоих случаях.|Если значение по умолчанию поменяется, повтор второй команды даст другое разбиение. В журнале полезно видеть фактические 0,2.
47 Какая запись в журнале помогает заметить переобучение?|На двух эпохах потери обучения 4 → 2, проверки 5 → 7. Разрыв вырос с 1 до 5.|По одному обучающему ряду всё улучшается. Именно парные измерения показывают, что на отложенных примерах стало хуже.
48 Можно ли обнаружить перестановку строк по их количеству?|Файлы с порядком А, Б и Б, А содержат по две строки. При чтении по байтам первое различие встречается уже в первом символе.|Отпечаток упорядоченных байтов помогает обнаружить изменение входа. Одно число строк его не показывает.
49 Где сравнивать два запуска, если разошлись итоговые оценки?|В обоих файлах строки 0…4. В первом запуске проверяли 0 и 3, во втором 0 и 4. Предсказание для 0 совпадает.|Уже набор проверочных объектов разный. Пока разбиение не восстановлено, приписывать разницу новому алгоритму рано.
50 Одинакова ли цена промахов [2, 2] и [0, 4]?|(4 + 4) / 2 = 4 против (0 + 16) / 2 = 8.|Сумма модулей одна и та же. Возведение в квадрат усилило редкий большой промах.
51 Почему модуль не даёт ошибкам исчезнуть?|Промахи −3 и 3 в среднем дают 0. У модулей среднее (3 + 3) / 2 = 3.|Направления разные, но оба прогноза пришлось бы поправить на три единицы.
52 Как разделить плату за посадку и за расстояние?|За 2 км берут 9 монет, за 5 км — 18. Дополнительный километр стоит (18 − 9) / (5 − 2) = 3. Посадка стоит 9 − 2 × 3 = 3.|В разности постоянная часть сократилась. Вернув её, получаем прогноз для 4 км в 15 монет.
53 Выход один. Зачем выбирать меньшие веса?|При входе [1, 1] веса [4, 0] и [2, 2] дают 4. Суммы квадратов равны 16 и 8.|Положительный коэффициент штрафа отдаст предпочтение второй паре. На входе [1, 0] прогнозы уже разойдутся.
54 Какая прямая лучше продолжает ряд?|На паре (1, 2) правила 2x и x + 1 оба точны. На отложенной паре (3, 6) получаем 6 и 4.|В точке пересечения прямых невозможно различить наклоны. Новый вход проявил разницу.
55 Почему ошибка на входе 0 меняет только смещение?|Прогноз 3 × 0 + 1 = 1, цель 5. Для квадрата ошибки множитель 2 × (1 − 5) = −8. По весу −8 × 0 = 0, по смещению −8 × 1 = −8.|Изменение веса всегда умножится на ноль. При шаге 0,1 смещение вырастет до 1,8, вес останется 3.
56 Как получить долю ¾ без подбора?|Подставляем ln 3. Тогда exp(−ln 3) = ⅓, а 1 / (1 + ⅓) = ¾.|Если сменить знак входа, в знаменателе будет 1 + 3. Доля превратится в дополняющую ¼.
57 Два неверных решения с порогом ½. Одинаков ли штраф?|Правильный класс получил 0,4 или 0,01. Потери −ln 0,4 ≈ 0,916 и −ln 0,01 ≈ 4,605.|Во втором случае модель почти исключила правильный ответ. Логарифм резко увеличил цену уверенной ошибки.
58 Как один признак меняет шанс при неизменном смещении?|Оценка 2x − 2. Для x = 1 она нулевая, доля ½. Для x = 2 оценка 2, доля 1 / (1 + exp(−2)) ≈ 0,881.|Сначала меняется сумма. sigmoid ограничивает выход, поэтому прибавка 2 к оценке даёт прибавку примерно 0,381 к доле.
59 Что делать с оценкой ровно на границе?|При пороге 0,7 правило «не меньше» примет 0,7, строгое «больше» отклонит. Для 0,69 оба откажут.|Только равенство различает две реализации. Это полезный вход для граничного теста.
60 Почему классификатор с нулевым весом всё же выдаёт класс?|Для любого x оценка 0 × x + 1 = 1, доля ≈ 0,731. При пороге 0,5 ответ всегда 1.|Смещение само пересекло границу. Смена признака ничего не меняет.
61 Система всегда говорит «да». В какой клетке окажется ошибка?|Истина [1, 0, 0], прогноз [1, 1, 1]. Получаем TP, FP, FP. Пропусков FN нет.|Каждый реальный минус превратился в ложную тревогу. Нулевое число пропусков ещё не означает полезный фильтр.
62 Можно ли сдвинуть порог, сохранив все решения?|Оценки 0,2 и 0,8. Пороги 0,4 и 0,6 дают [0, 1]. При пороге 0,9 получим [0, 0].|Решение меняется только при переходе границы через конкретную оценку.
63 Может ли одна исправленная ошибка изменить оценку на 25 пунктов?|Из четырёх ответов верны два. Исправляем один → было 2/4 = 50 %, стало 3/4 = 75 %.|Каждая строка весит ¼. В выборке из ста строк одна правка дала бы лишь один процентный пункт.
64 Сколько тревог можно оставить без проверки вручную?|Из пяти тревог три настоящие. Точность 3/5. Убрали одну ложную → 3/4.|Числитель остался равен трём. Доля выросла, потому что среди объявленных тревог стало меньше лишних.
65 Как испортить полноту, сохранив идеальную точность?|Из четырёх событий нашли три без ложных тревог. Ужесточили фильтр и нашли одно. Полнота ¾ → ¼, точность 3/3 → 1/1.|Пропуски не входят в число объявленных тревог. Проверять нужно ещё и весь список настоящих событий.
66 Почему среднее 20 % и 80 % может оказаться 32 %?|Обычное среднее равно 50 %. Гармоническое равно 2 / (1/0,2 + 1/0,8) = 2 / 6,25 = 0,32.|В знаменателе меньшая доля превращается в большее число. Именно она сильнее ограничивает результат.
67 Как изменится F1 при обмене ложной тревоги на пропуск?|Два TP, три FP и один FN дают 4 / (4 + 3 + 1) = ½. При двух FP и двух FN снова ½.|В знаменателе ошибки входят с одинаковым весом. Для разной цены ошибок стоит отдельно смотреть оба счётчика.
68 Влияет ли калибровка на порядок пар?|Плюс оценён в 0,4, минусы в 0,1 и 0,5. Выиграна одна пара из двух. Удвоим оценки → 0,8 против 0,2 и 1. Снова ½.|Умножение на положительное число сохранило порядок. При фиксированном пороге 0,5 решение для плюса поменялось.
69 Почему полезно поднять правильную ссылку наверх?|Выдача [−, +, +] даёт точности ½ и ⅔ на верных позициях, среднее 7/12. Для [+, −, +] получим (1 + ⅔) / 2 = 5/6.|Последний результат не сдвинулся. Выигрыш целиком пришёл от первой полезной ссылки.
70 Фильтр с 99 % верных ответов поймал хотя бы одну аварию?|В журнале 99 обычных событий и одна авария. Постоянный ответ «штатно» даёт 99/100 верных и 0/1 найденных аварий.|Большая группа почти целиком определяет общую долю. Для аварий нужен отдельный счётчик.
71 Почему при малом движении ответ соседа скачет?|А стоит в 0, Б в 10. У запроса 4,9 расстояния 4,9 и 5,1. У 5,1 они меняются местами.|По разные стороны середины побеждают разные строки. Класс выбирается целиком, хотя расстояния менялись плавно.
72 Может ли смена единиц поменять соседа?|От начала до А [2, 0] длина 2, до Б [0, 3] длина 3. Перевели первую ось из метров в сантиметры → 200 против 3.|Первая координата получила в сто раз больший масштаб. Численная близость теперь отвечает другому правилу.
73 Ближайший объект ошибочно размечен. Помогут ли ещё два соседа?|По возрастанию расстояния классы Б, А, А. Для k = 1 ответ Б. Для k = 3 счёт 2 против 1 в пользу А.|При равном голосе каждого объекта самый близкий теряет право единолично определить ответ.
74 Можно ли остановиться на первом близком совпадении?|Расстояния в порядке хранения 8, 2, 5, 1. Текущий минимум 8 → 2 → 2 → 1.|После второй строки нет гарантии, что оставшиеся дальше. Ранняя остановка здесь упустила бы последнюю строку.
75 Что изменит деление первой оси на десять?|От запроса до А смещения [8, 0], до Б [0, 2]. Суммы квадратов 64 и 4. После деления получаем 0,64 и 4.|Теперь А ближе. Один и тот же делитель нужен обучающим точкам и запросу, иначе они окажутся в разных шкалах.
76 Могут ли два слабых признака перевесить редкость класса?|Для А оценка 0,2 × 0,8 × 0,8 = 0,128. Для Б получаем 0,8 × 0,3 × 0,3 = 0,072.|Оба признака чаще встречаются у А. Перемножение опирается на допущение об их независимости внутри класса.
77 Какой ответ выбрать до чтения письма?|В обучении 8 обычных и 2 рекламных письма. Начальные доли 0,8 и 0,2. Нейтральный признак с шансом ½ даёт оценки 0,4 и 0,1.|Одинаковый множитель сохранил исходное отношение 4 к 1.
78 Зачем менять знаменатель при добавлении единицы?|В словаре три слова, частоты [2, 0, 0]. После добавки [3, 1, 1] → доли [3/5, 1/5, 1/5].|Мы добавили три условных наблюдения. Деление на старую сумму 2 дало бы невозможную сумму долей 2,5.
79 Как сравнить две цепочки без перемножения шансов?|А даёт ½ × ½ = ¼. Б даёт ½ × ¼ = ⅛. В логарифмах по основанию 2 суммы равны −1 − 1 = −2 и −1 − 2 = −3.|Логарифм сохраняет порядок. Большее значение −2 указывает на более вероятную цепочку А.
80 Сколько неопределённости у четырёх равных исходов?|Каждая доля ¼ даёт −¼ × log₂(¼) = ½. Четыре вклада дают 2 бита.|Два последовательных вопроса с равными половинами делят четыре варианта до единственного ответа.
81 Как трактовать неоднородность через два выбора?|Доли классов ¾ и ¼. При независимых выборах одинаковые классы выпадут с вероятностью 9/16 + 1/16 = 10/16.|Остаток 6/16 — шанс несовпадения. Если останется один класс, совпадение станет гарантированным.
82 Почему один чистый лист не делает всё дерево идеальным?|Слева один объект и неоднородность 0. Справа четыре с неоднородностью ½. Взвешенный итог 1/5 × 0 + 4/5 × ½ = 0,4.|Среднее 0,25 переоценило бы маленький лист. Учитываем, куда попало большинство объектов.
83 Стоит ли запомнить редкое исключение?|После нового разреза на обучении стало 10/10 вместо 9/10, на проверке 6/10 вместо 8/10.|Разрез мог подстроиться под случайную строку. Улучшение на знакомых данных само по себе не подтверждает пользу.
84 Какие признаки вообще будут прочитаны?|Сначала проверяем возраст. До 18 лет сразу выдаём А, иначе проверяем стаж. Для возраста 16 смена стажа с 0 на 2 не меняет лист.|Первое условие уже завершило путь. Значение признака вне пройденной ветви не участвует в прогнозе.
85 Как определить, кто остался вне выборки?|Из строк 0…3 взяли [2, 2, 0, 2]. Уникальные индексы [0, 2]. Не выбраны 1 и 3.|Четыре извлечения дали только два разных объекта. Остальные можно использовать для отдельной проверки этого дерева.
86 Когда усреднение убирает ошибку?|Правильный ответ 5. Три дерева выдали 3, 5, 7 → среднее 5. Если все выдают 3, среднее тоже 3.|Разнонаправленные отклонения компенсируются. Общая систематическая ошибка остаётся.
87 Победит ли единственный очень уверенный голос?|Три дерева назвали А, Б, Б. Подсчёт классов даёт 1 против 2 в пользу Б.|Уверенность первого дерева не входит в счётчик. Усреднение вероятностей было бы другим правилом.
88 Можно ли получить правильное среднее и нестабильный прогноз?|Цель 4. Два запуска дают 1 и 7. Среднее 4, отклонения −3 и 3, средний квадрат отклонений 9.|Смещение среднего равно нулю, но каждый отдельный запуск промахивается на три.
89 Что меняет отказ одного дерева?|Прогнозы 2, 2 и 8 дают среднее 4. Без последнего дерева получим 2.|Вклад 8 тянул итог вверх. После удаления пересчитываем и сумму, и число участников.
90 Почему второй шаг учится на остатке?|Цель 10, прогноз 6. Остаток 4. Добавляем половину → 8. Новый остаток 2, ещё половина → 9.|Каждая поправка меняет задачу следующего шага. Повторять исходный остаток означало бы игнорировать уже сделанную работу.
91 Как два вопроса задают четыре листа?|Первый ответ кодируем как 2 за «да», второй как 1. Путь «да, нет» даёт индекс 2 + 0 = 2, «да, да» даёт 3.|Вопрос на каждой глубине общий для всех ветвей. Поэтому путь можно записать двумя битами.
92 Как не подсмотреть собственный ответ категории?|У первой строки категории нет прошлого. Берём условное среднее ½ с весом 1. После ответа 1 для второй строки код равен (½ + 1) / 2 = ¾.|Ответ первой строки доступен только следующим. Иначе редкая категория могла бы выдать собственную цель.
93 Какую ошибку передать следующему дереву?|Перед третьей строкой модель по первым двум даёт 4. Цель третьей 7, остаток 3. Модель, уже видевшая 7, могла бы дать 6 и остаток 1.|Порядок определяет, какая информация допустима при построении поправки.
94 Одинаковый цвет всегда даёт одинаковую поправку?|У категории «синий» прошлые цели 2 и 6. Их среднее 4. Если дерево выдаёт +1 для среднего выше 3, новый прогноз 5 станет 6.|У категории с единственным прошлым ответом 2 эта ветвь не сработает. Сначала строится числовой признак, затем применяется правило дерева.
95 Сколько раз объект служит проверкой?|Шесть строк разбиваем на три пары. По очереди откладываем [0,1], [2,3], [4,5]. Строка 2 дважды участвует в обучении и один раз в проверке.|Каждую оценку для строки получаем у модели, обученной без неё.
96 Как поделить шесть минусов и два плюса пополам?|Из каждого класса отдаём половину в обе части → в каждой 3 минуса и 1 плюс.|Доля плюсов осталась ¼. Простое деление по порядку могло оставить первую часть без плюсов.
97 Зачем нужна ещё одна внешняя проверка?|Отложили строки 8 и 9. По строкам 0…7 сравнили k = 1 и k = 3, выбрали 3. Только теперь считаем ответы для 8 и 9.|Если использовать эти ответы для выбора k, оценка будет включать выигрыш от перебора.
98 Где брать среднее при проверке по частям?|Оставили 100 для проверки, учимся на 1 и 3. Центр равен 2, проверочное значение после вычитания равно 98.|Общий центр 104/3 уже учитывал бы отложенную точку. Поэтому преобразование строят заново внутри каждой части.
99 Может ли лучший отдельный результат проиграть по среднему?|Оценки А по трём частям 1, ½, ½. У Б три раза ¾. Средние ⅔ и ¾.|По одной удачной части выбрали бы А. При равном весе частей побеждает Б.
100 Куда сдвинется центр после новой точки?|Точки 0 и 4 дают центр 2. Добавим 8 → (0 + 4 + 8) / 3 = 4.|Новая точка тянет центр на треть своего отрыва от прежнего центра — на (8 − 2) / 3.
101 Почему два одинаковых старта могут оставить пустую группу?|Центры 2 и 2. У точек 1 и 5 расстояния до обоих центров попарно равны. При выборе первого в ничьей обе уйдут к нему.|Для второго центра нечего усреднять. Нужна явная обработка пустой группы.
102 Чем среднее лучше соседнего центра?|Для точек 1 и 5 центр 3 даёт 4 + 4 = 8. Центр 4 даёт 9 + 1 = 10.|При сдвиге к одной точке выиграли 3, но потеряли 5 на другой.
103 Почему нельзя выбирать число групп по одной только ошибке?|У точек 0, 2, 10 при трёх отдельных центрах сумма квадратов нулевая. При центрах 1 и 10 она равна 2.|Разрешив по центру на объект, можно просто запомнить данные. Для выбора нужна ещё цена сложности.
104 Как точка меняет владельца после пересчёта центра?|Точки 0, 4, 5, 20. Начальные центры 0 и 6. Ко второму уходят 4, 5, 20 → новый центр 29/3.|Теперь 4 ближе к нулю, чем к 9,67. Обновление центров меняет границы следующего распределения.
105 Уничтожит ли вычитание среднего различия?|У 7 и 11 центр 9. Получаем −2 и 2. Разность 2 − (−2) = 4, как и 11 − 7.|Одинаковый сдвиг сократился при вычитании. Изменилось начало отсчёта.
106 Почему ковариация отрицательная?|После центрирования признаки равны [−1, 1] и [2, −2]. Попарные произведения −2 и −2, сумма −4.|На обеих строках один признак выше своего среднего, другой ниже. Деление на положительный знаменатель сохранит знак.
107 Какая ось сохранит различие двух точек?|Для [−3, 0] и [3, 0] проекции на первую ось −3 и 3. На вторую — 0 и 0.|Всё изменение идёт вдоль первой оси. Второй координатой точки различить нельзя.
108 Сколько разброса потеряем при сокращении до одной оси?|Вдоль двух главных осей разброс 9 и 1. Сохраняем 9 / (9 + 1) = 90 %.|Оставшиеся 10 % могут быть важны для редкого класса. Доля разброса сама по себе не измеряет точность классификации.
109 Почему разные точки после проекции совпали?|Центр [1, 1], направление [1, 0]. Из [4, 2] и [4, 9] вычитаем центр → [3, 1] и [3, 8]. Обе проекции равны 3.|Вторую координату умножили на ноль. Восстановить её по одному числу 3 невозможно.
110 Где исчезает отрицательное число?|Вход −2, вес 3, смещение 5. Сначала −2 × 3 + 5 = −1. После ReLU получаем 0. При смещении 7 до функции будет 1 и после неё 1.|Первое расхождение возникает при сложении. Нелинейная функция решает, какая часть результата дойдёт дальше.
111 Как передать ошибку через умножение на −3?|Выход y = −3x. Наклон потерь по y равен 2. По x он равен 2 × (−3) = −6.|Малое увеличение x снижает y. Поэтому обратный сигнал меняет и знак, и величину.
112 Два пути к одному входу могут погасить градиент?|У функции 4x + (−4x) первая ветвь передаёт 4, вторая −4. Складываем и получаем 0.|Присваивание вместо прибавления оставило бы только −4, хотя весь выход постоянно равен нулю.
113 Почему насыщение мешает передаче ошибки?|Наклон tanh равен 1 − y², где y уже вычисленный выход. При y = 0 выходит 1, при y = 0,9 остаётся 0,19.|Из одного и того же входящего градиента 10 назад пройдут 10 или 1,9. Близость выхода к границе уменьшает отклик.
114 Как один вход участвует в двух выходах слоя?|Вход [2, 1], строки весов [1, 3] и [−1, 2], смещения нулевые. Ответы 2 + 3 = 5 и −2 + 2 = 0.|Увеличение первой координаты на 1 даст [6, −1]. Разные знаки весов направили один сигнал в разные стороны.
115 Как разделить влияние веса и смещения?|У правила 3x + 2 на входах 0 и 1 получаем 2 и 5. У правила 4x + 2 получаем 2 и 6.|В нуле вес не виден. Зато разность ответов на соседних входах точно равна весу.
116 Может ли нейрон включаться при уменьшении входа?|Пусть он измеряет нехватку до 5. Правило max(0, 5 − x) даёт на 7, 5 и 2 ответы 0, 0 и 3.|Вес −1 меняет направление. Чем меньше x ниже границы, тем больше нехватка.
117 Зачем двум нейронам разные стартовые веса?|Оба начали с 1 и получили одинаковый градиент 2. После шага 0,1 у обоих 0,8. При равных последующих градиентах равенство сохранится.|Дубли остаются взаимозаменяемыми. Различная инициализация даёт шанс получить разные отклики и градиенты.
118 Почему две партии нельзя всегда усреднять поровну?|Первая содержит три градиента по 2, последняя один градиент 10. По объектам среднее (6 + 10) / 4 = 4. По двум партиям (2 + 10) / 2 = 6.|При равном весе партий единственный последний объект получил половину влияния.
119 Как собрать XOR из двух выпрямителей?|Для битов x и y сложим max(0, x − y) и max(0, y − x). У [1, 0] получаем 1 + 0. У [1, 1] получаем 0 + 0.|Каждая ветвь замечает свой порядок разных битов. У равных битов обе разности нулевые.
120 Сколько путей ведут от x к x × y + x?|При x = 2, y = 3 выход 8. По первой ветви к x приходит 3, по прямой 1. Итого 4. К y приходит 2.|В обратном проходе общая переменная собирает оба вклада. Для проверки увеличь x на 1 — выход станет 12.
121 Достаточно ли совпадения числа элементов для умножения?|У двух матриц формы [3, 4] по двенадцать элементов. В строке первой четыре числа, в столбце второй только три.|После транспонирования второй получим [3, 4] × [4, 3] и девять выходов.
122 Куда прибавляется смещение [10, 20, 30]?|Для строк матрицы A получаем [11, 22, 32], [13, 24, 31] и [12, 21, 33].|Каждый столбец получил своё число во всех строках. Если дать столбец смещений, по одному числу получит целая строка.
123 Почему численная проверка может спорить с ReLU в нуле?|По обе стороны берём ±0,01. Получаем (0,01 − 0) / 0,02 = ½. Слева наклон 0, справа 1.|В точке излома нет единственной производной. Сравни реализацию в соседней гладкой точке, например при x = 1.
124 Какой вес не получит поправки?|Вход [3, 0], обратный сигнал выхода 2. Производные по двум весам [2 × 3, 2 × 0] = [6, 0].|Второй вес умножался на ноль. Даже большой внешний сигнал не даёт ему вклада от этой строки.
125 Важен ли порядок двух одиночных обновлений?|Начнём с w = 0. На каждом объекте идём на полпути к цели. Цели 2, 6 дают 0 → 1 → 3,5. Порядок 6, 2 даёт 0 → 3 → 2,5.|Второй градиент считается уже в изменённой точке. Поэтому перестановка объектов изменила итог.
126 Почему модель с инерцией движется при нулевом градиенте?|Учебное правило v ← ½v + g. Было v = 4, сейчас g = 0. Получили v = 2. При шаге 0,1 вес 1 станет 0,8.|В обновление попала сохранённая часть предыдущего движения. На следующем нулевом градиенте она снова уменьшится вдвое.
127 Откуда у Adam похожий первый шаг при разных градиентах?|После коррекции начального смещения на первом шаге для g = 2 получаем 2 / √4 = 1, для g = 20 получаем 20 / √400 = 1. Малую добавку здесь опустили.|Масштаб сократился при делении. На следующих шагах уже влияют накопленные значения.
128 Как центрирование ослабляет связь веса со смещением?|Входы 9 и 11 умножаем на добавку веса 1. Прогнозы сдвигаются на 9 и 11. После вычитания среднего 10 сдвиги равны −1 и 1.|Суммарный сдвиг стал нулевым. Теперь изменение веса не сдвигает средний прогноз на этих строках.
129 Сохранится ли направление при обрезке по координатам?|Ограничим каждое число диапазоном от −1 до 1. Градиент [6, 2] станет [1, 1]. Отношение 3 к 1 превратилось в 1 к 1.|Крупную координату уменьшили сильнее. При делении всего вектора на одно число отношение сохранилось бы.
130 Какую эпоху вернуть после остановки?|Проверочные потери 5 → 3 → 4 → 6. Решили остановиться после двух ухудшений. Остановимся на четвёртой эпохе, лучший снимок — со второй.|Последние два измерения понадобились для принятия решения. Поэтому лучшие веса нужно было сохранить заранее.
131 Может ли вес сдвинуться больше чем на 0,1 при ограничении градиента единицей?|Прошлая скорость 1. Градиент 5 ограничиваем до 1. При инерции 0,8 новая скорость 0,8 × 1 + 1 = 1,8. Из веса 3 вычитаем 0,1 × 1,8 → 2,82.|Ограничение применили до добавления инерции. Шаг 0,18 возможен, поэтому по-прежнему проверяем потери на отложенных данных.
132 Что обнаруживает фильтр [−1, 1]?|Строка [4, 4, 9, 9] даёт разности 4 − 4, 9 − 4, 9 − 9 → [0, 5, 0].|Одинаковые соседние значения сокращаются. Весь отклик сосредоточен на границе двух участков.
133 Как шаг меняет видимость границы?|Для тех же [4, 4, 9, 9] и фильтра [−1, 1] с шагом 2 берём только пары [4, 4] и [9, 9]. Ответы [0, 0].|Единственная пара с перепадом начиналась на индексе 1. Окно её перескочило.
134 Откуда на ровной полосе взялись две границы?|Дополним [3, 3, 3] нулями → [0, 3, 3, 3, 0]. Соседние разности равны [3, 0, 0, −3].|Ненулевые отклики создали добавленные значения. Если продолжить край тройками, оба исчезнут.
135 Можно ли восстановить положение яркого пикселя по максимуму?|Окна [1, 8, 2] и [8, 1, 2] дают 8.|Максимум сохраняет силу отклика. Для восстановления места пришлось бы отдельно записать индекс победителя.
136 Как один фильтр находит один узор в двух местах?|Фильтр [2, −1] для [3, 1, 3, 1] выдаёт 6 − 1, 2 − 3, 6 − 1 → [5, −1, 5].|Первое и третье окна одинаковы. Повторное применение той же пары весов гарантирует равенство ответов.
137 Поменяем местами фильтр и максимум. Сохранится ли ответ?|У [1, 5, 2, 4] соседние разности [4, −3, 2], максимум 4. Если сначала взять максимумы двух пар [5, 4], их разность −1.|Объединение заранее выбросило 1. Поэтому обнаружить исходный скачок от 1 к 5 уже невозможно.
138 Почему порядок двух одинаковых наборов чисел важен?|Память начинается с нуля, новое состояние равно половине старого плюс вход. Для [2, 4] путь 0 → 2 → 5. Для [4, 2] путь 0 → 4 → 4.|Ранний элемент прошёл дополнительное деление пополам. Последний поступил без ослабления.
139 Дойдёт ли ошибка с конца цепочки к первому входу?|Каждый переход умножает состояние на ½. Единичный обратный сигнал за три перехода станет ½ → ¼ → ⅛.|При каждом шаге назад снова применяется тот же множитель. На длинной цепочке вклад раннего входа может почти исчезнуть.
140 Обязательно ли хранимое число сразу видно снаружи?|Память 4, забывание ½, запись 0. Остаётся 2. При закрытом выходе получим 0, при открытом — tanh(2) ≈ 0,964.|В предельном случае вентиля 0 внутреннее число сохраняется скрытым. Чтение и запись управляются отдельно.
141 Как удержать старое состояние при противоречивом кандидате?|Пусть доля нового равна ¼. Старое 0,8, кандидат −0,4. Смесь ¾ × 0,8 + ¼ × (−0,4) = 0,5.|Кандидат отрицателен, однако большая часть прежнего сигнала осталась. При доле нового ¾ вышло бы −0,1.
142 Когда замена последнего отсчёта станет заметна?|На каждом шаге складываем текущий и предыдущий, слева ноль. [2, 3, 5] → [2, 5, 8]. Для [2, 3, 9] получим [2, 5, 12].|Окна первых двух выходов заканчиваются раньше изменённой позиции. Это проверка причинности.
143 Можно ли охватить пять позиций тремя весами?|На строке [1, 9, 2, 9, 3] берем индексы 0, 2, 4. При единичных весах получим 1 + 2 + 3 = 6.|Промежутки увеличили охват. Обе девятки лежат внутри него, но напрямую в сумму не входят.
144 Как ослабить сигнал, сохранив знак?|После tanh получили −0,8. Оценка вентиля 0 даёт sigmoid ½. Произведение равно −0,4.|Фактор от 0 до 1 уменьшает модуль. Перевести его через ноль таким умножением нельзя.
145 Зачем вести две суммы параллельно?|Учебный блок получил состояние 2, поправку 3 и вклад в общий выход 7. В следующий блок идёт 2 + 3 = 5, в накопитель с прежним 1 идёт 1 + 7 = 8.|Остаточная ветвь меняет вход следующего блока. Обходная ветвь коротким путём участвует в общем ответе.
146 Почему ошибка в первом звуке меняет продолжение?|Условный генератор выбирает после А звук Б, после Б звук В. С началом А получим АБВ. Заменив первый звук на Б, уже вторым получаем В.|Собственный выбор возвращается на вход. Даже прежнее правило теперь получает другую историю.
147 Один символ всегда занимает один байт?|У строки AЯ два символа. В UTF-8 это [65, 208, 175]. Первые два байта заканчиваются посередине буквы Я.|Байтовая граница после 208 ещё не даёт целую строку. Сначала нужно дочитать 175.
148 Означают ли три пары три замены?|В «aaaa» пара «aa» начинается в позициях 0, 1, 2. Заменяя слева без перекрытий на X, получим XX.|После первой замены обе буквы уже заняты. Пара с позиции 1 использовала бы одну из них повторно.
149 Как проверить, что пробелы пережили сжатие?|Условный словарь 7 → «а», 8 → « б», 9 → « ». Для [7, 9, 8] собираем «а», отдельный пробел и пробел перед «б».|Между буквами два пробела. Если склеить только очищенные слова, исходную строку уже не вернуть.
150 Почему одинаковый текст у разных ролей даёт разные входы?|В учебном шаблоне 1 открывает слова пользователя, 2 — ответ, 3 закрывает реплику. Для «да» с ID 8 получаем [1,8,3] и [2,8,3].|Первый ID задаёт происхождение реплики. При удалении этой метки две разные истории совпадут.
151 Всегда ли короткое представление экономит целые позиции?|Условная пара «аб» получает один ID. В «абабв» пять исходных единиц превращаются в три. В «ааавв» остаются пять.|Длина текста одинакова. Экономия зависит от того, сколько выученных сочетаний реально встретилось.
152 Означает ли ID 4 одно и то же в двух словарях?|В словаре А строка 4 содержит «мир», в Б — «дом». Передаём число 4 из А декодеру Б → «дом».|Идентификатор является адресом. Чтобы прочитать его, нужна та же таблица.
153 Можно ли заменить конец фразы заполнителем?|Учебные ID 2 — конец, 0 — пустое место. У [8,2,0] полезная последовательность заканчивается на 2. В [8,0,0] после исключения заполнителей видим только 8.|При такой замене исчезла цель, на которой модель училась бы останавливаться.
154 Почему в двух местах появился один вектор?|Вход [2, 0, 2]. В строках таблицы 2 и 0 лежат [3, 4] и [7, 1]. Получаем [3, 4], [7, 1], [3, 4].|Два одинаковых ID прочитали один адрес. Различия позиций и окружения появятся при последующих операциях.
155 Что ближе к [1, 0] по направлению?|Кандидаты [0, 1] и [100, 0]. Косинусы 0 / 1 = 0 и 100 / 100 = 1.|Второй вектор гораздо длиннее. После нормировки он точно совпал с запросом.
156 Куда попадут два градиента для одного token?|В позиции 0 для ID 7 пришёл [1, 2], в позиции 3 для того же ID пришёл [−1, 4]. Сумма [0, 6].|Обновляется одна строка таблицы. Первая координата сохранится, по второй при шаге 0,1 вычтем 0,6.
157 Почему модель из пар путает две истории?|В корпусе «он любит чай» и «она любит кофе». После «любит» по одному разу идут «чай» и «кофе» → ½ и ½.|В ключе таблицы только последнее слово. «Он» и «она» до него в ключ не попали.
158 Какой из двух tokens создал основную потерю?|Верные продолжения получили ½ и ⅛. В натуральных логарифмах штрафы ln 2 ≈ 0,693 и ln 8 ≈ 2,079.|Во втором случае шанс вчетверо меньше. Штраф вырос на ln 4, поэтому именно второй token сильнее повлиял на сумму.
159 Что означает perplexity 4?|На двух шагах правильным ответам дали ½ и ⅛. Произведение 1/16, корень ¼, обратная величина 4.|Такую же среднюю логарифмическую потерю дала бы доля ¼ на каждом шаге. Отдельные шаги могли сильно различаться.
160 Что произойдёт ровно на границе интервалов?|Доли [0,2; 0,5; 0,3] задают границы 0,2 и 0,7. При включённой левой границе 0,199 попадает в первый интервал, 0,2 во второй.|Распределение осталось тем же. Изменилось только число, по которому выбирали интервал.
161 Что предсказывать после невиданного слова?|У трёх продолжений счётчики [0, 0, 0]. Прибавляем по единице → [1, 1, 1]. После деления на 3 у каждого ⅓.|В пустой строке деление на исходную сумму было невозможно. Симметричная добавка даёт одинаковые шансы.
162 Как найти документы, в которых встречаются оба слова?|«Кот» встречается в документах [1, 3, 5], «спит» в [2, 3, 5]. Сверяем номера → общие [3, 5].|Условия относятся к одному документу. Простое объединение включило бы 1 и 2, где есть лишь одно из слов.
163 Почему повторение общего слова может ничего не дать?|При IDF = ln(N/df) слово из всех четырёх документов получает ln(4/4) = 0. Даже пять повторов дают 5 × 0 = 0.|У слова только из одного документа IDF равен ln 4. В этой версии формулы оно помогает различить документы.
164 Два документа описывают одно и то же в разных объёмах. Как их сравнить?|Запрос [1, 1], документы [1, 1] и [3, 3]. dot products 2 и 6. После деления на произведения длин оба сходства равны 1.|Длинный документ потерял преимущество, вызванное одним лишь повторением тех же слов.
165 Когда увеличение числа результатов помогает?|Оценки А, Б, В равны 0,9 / 0,8 / 0,7. Подтверждение есть только в Б. При лимите 1 читаем А, при 2 — А и Б.|Порядок не изменился. Второй лимит дал следующему этапу доступ к нужной строке.
166 Можно ли найти документ без точного совпадения слов?|Учебный запрос «авто» имеет вектор [1, 0]. Для «машина» зададим [0,8; 0,6], для «сад» [0, 1]. Косинусы 0,8 и 0.|Близость здесь заложена в выбранных координатах. Сам поиск не научил систему понимать синонимы.
167 В каком случае разные входы породят один запрос?|Пусть проекция берёт x − y. Из [4, 1] получим 3. Из [7, 4] тоже 3.|Обе координаты выросли на 3. Вычитание уничтожило общий сдвиг, поэтому по запросу исходную пару уже не восстановить.
168 Большой ключ обязательно получит высокую оценку?|Запрос [1, 0]. Ключ А [0, 100] даёт 1 × 0 + 0 × 100 = 0. Ключ Б [2, 0] даёт 2.|Вся большая координата А умножилась на ноль. Сработало совпадение с направлением запроса.
169 Откуда в выходе ноль, если обе доли положительны?|Значения 6 и −2, доли ¼ и ¾. Вклады 1,5 и −1,5. Сумма 0.|Доля определяет масштаб, знак приходит из значения. Если заменить −2 на 2, при тех же долях получим 3.
170 Зачем делить на корень из числа координат?|Четыре попарных произведения равны 1. Сумма 4, делитель √4 = 2, оценка 2. При втором кандидате с оценкой 0 доля лидера падает с ≈ 0,982 до ≈ 0,881.|Деление уменьшило разрыв до экспоненты. Для независимых произведений с единичной дисперсией оно также удерживает разброс суммы при росте ширины.
171 Две нулевые оценки означают отсутствие выбора?|Вычитаем максимум 0 → [0, 0]. Берём exp → [1, 1]. Делим на 2 → [½, ½].|Ноль после экспоненты стал единицей. Прибавка 100 к обеим оценкам исчезнет при вычитании максимума, доли останутся прежними.
172 Почему замена оценки будущего на ноль опасна?|Оценки [1, 1, 0] после сдвига дают [0, 0, −1]. Экспоненты [1, 1, ≈0,368]. Доля последнего ≈ 0,368 / 2,368 ≈ 15,5 %.|Строгий запрет требует нулевого вклада в знаменатель. При оценке −∞ экспонента равна 0, разрешённые позиции делят всё пополам.
173 Можно ли испортить прошлое одним большим значением справа?|Для второй позиции разрешённые оценки [0, 0], значения [2, 6]. Выход ½ × 2 + ½ × 6 = 4. Справа добавляем 100 с той же оценкой.|Причинная маска оставляет знаменатель 2 и ответ 4. При утечке будущего получится (2 + 6 + 100) / 3 = 36.
174 Откуда в контексте координаты, которых нет ни в одной строке?|Строки [8, 0] и [0, 4], доли ¼ и ¾. Сначала [2, 0] и [0, 3]. Сумма [2, 3].|Каждая ось собирается отдельно одними и теми же долями. Итог может отличаться от любого источника.
175 Как восстановить пропущенную ветвь?|Состояние до внимания [1, 5], после сложения [3, 4]. Вычитаем вход по координатам → [3 − 1, 4 − 5] = [2, −1].|Вторая координата уменьшилась, хотя операция была сложением. Значит поправка по ней была отрицательной.
176 Какие две разные строки после нормализации станут одинаковыми?|[1, 5] имеет среднее 3, [11, 15] — 13. Обе центрируются в [−2, 2]. Средний квадрат равен 4, делим на √4 и получаем [−1, 1].|Общий сдвиг исчез до деления. Вручную опустили малую добавку и взяли единичные коэффициенты.
177 Зачем возвращать ширину после скрытого слоя?|Из [1, 3] получаем три скрытых числа [1, 3, 3 − 2] = [1, 3, 1]. ReLU их сохраняет. Проекция [a + c, b − c] даёт [2, 2].|Три числа нельзя поэлементно прибавить к двум. После проекции можно вернуть исходный вход и получить [3, 5].
178 Что изменит перестановка сложения и нормализации?|Вход [0, 2], ветвь [2, 0]. При сложении перед нормализацией получаем [2, 2]. Среднее 2, отклонения [0, 0], делим на √ε → [0, 0].|Равные координаты теряют общий уровень. Если нормировать только ветвь до сложения, её выход будет примерно [1, −1] и после сложения останется примерно [1, 1].
179 Сколько строк дадут четыре квадрата изображения?|У изображения 6 × 6 берём непересекающиеся квадраты 3 × 3. По две позиции вдоль каждой оси → 4 строки по 9 яркостей.|Всего осталось 36 чисел. Теперь адрес пикселя — номер участка и место внутри участка.
180 Как далёкий участок меняет признак текущего?|Для двух участков оценки равны, значит доли по ½. При значениях 2 и 8 получаем 5. Затем второй участок потемнел, и его значение стало 0 → результат 1.|В опыте запросы и ключи фиксированы. Изменилось содержимое второй строки и через него ответ первой.
181 Чем обучаемое объединение отличается от обычного среднего?|Участки дали 0, 0 и 9. Среднее 3. Для долей [⅙, ⅙, ⅔] взвешенная сумма равна 6.|У последнего участка стало вдвое больше влияния по сравнению с равными долями. В опыте доли заданы вручную.
182 Почему левое слово может зависеть от правого?|Для первой позиции два разрешённых значения 2 и 10 при равных оценках дают 6. Заменим правое на 0 → получим 1.|Двунаправленное чтение допустило соседа справа. При причинном чтении первая строка оба раза вернула бы 2.
183 Зачем закрывать пустую строку, если в ней нулевой вектор?|Значения 4 и 8 дают при равных оценках 6. Добавили доступный ноль с той же оценкой → (4 + 8 + 0) / 3 = 4.|Заполнитель отнял треть доли. Маска убирает его ещё до подсчёта знаменателя.
184 На каких позициях проверять восстановление?|Вход «кот [MASK] дома», исходно «кот спит дома». Вероятность «спит» в середине равна ¼. Потеря этой позиции −ln(¼) ≈ 1,386.|Соседи дают контекст. Если усреднить с двумя лёгкими копиями соседей, измерим уже другую задачу.
185 Почему два одинаковых ID превращаются в разные строки?|embedding [3, 1]. На позиции 0 добавляем [0, 1] → [3, 2]. На позиции 1 добавляем [1, 0] → [4, 1].|Разница пришла из позиционной таблицы. Сама строка словаря осталась общей.
186 Как посчитать доли для [1001, 1000] без переполнения?|Вычитаем 1001 → [0, −1]. Получаем [1, ≈0,368]. Делим на ≈1,368 → [≈0,731, ≈0,269].|Обе экспоненты уменьшились в одно и то же число раз. Общий множитель сокращается в дроби.
187 Зачем сравнивать два запуска на общем начале?|Префиксы [1, 2] и [1, 2, 9] дают для строки 1 при равных оценках (1 + 2) / 2 = 1,5. У последней строки длинного запуска среднее 4.|Новая строка вправе читать старые, старые её не видят. Расхождение в первых двух результатах указало бы на утечку.
188 Почему две головы нельзя просто усреднить?|Предельный пример. Одна голова выбирает только первую строку со значением 2, другая только вторую со значением 8. Сцепление даёт [2, 8], среднее 5.|После сцепления выходная проекция ещё может взять разность 8 − 2 = 6. Из одного среднего разность пропала.
189 Что идёт по короткому пути при предварительной нормализации?|Вход [2, 6] превращается в ветви примерно в [−1, 1]. Пусть ветвь вернула [1, 0]. Итог [2, 6] + [1, 0] = [3, 6].|Хранили исходную строку. Если прибавить нормированную копию, получим примерно [0, 1] и потеряем исходный масштаб.
190 Как случайно научить модель копированию?|Из [7, 8, 9] берём входы [7, 8] и цели [8, 9]. Копирование входа даёт ноль совпадений. При целях [7, 8] совпадений два.|Сдвиг на один задаёт задачу продолжения. Без него token уже присутствует на позиции собственного прогноза.
191 Как различить два употребления слова «ключ»?|Условная исходная строка [1, 1]. После «дверной» добавка [2, 0] даёт [3, 1]. После «родниковый» добавка [0, 2] даёт [1, 3].|Различие появилось после чтения окружения. Выбранные числа лишь показывают путь сигнала.
192 Обязательно ли лучший первый token начинает лучшую пару?|Шансы А и Б равны 0,6 и 0,4. Лучшие продолжения после них имеют доли 0,5 и 0,9. Для пар получаем 0,3 и 0,36.|Жадный выбор оставит А до вычисления второго шага. Ветка с более вероятной парой уже отброшена.
193 Почему оценок больше, чем признаков?|Состояние [2, 3], строки словаря [1, 0], [0, 1], [1, 1]. Три суммы произведений дают [2, 3, 5].|Число строк определяет число кандидатов. Пять — оценка token с индексом 2, а не его ID.
194 Зачем сравнить RMSNorm и LayerNorm на [3, 3]?|Средний квадрат (9 + 9) / 2 = 9. Деление на √9 даёт [1, 1]. С предварительным вычитанием среднего получились бы [0, 0].|RMSNorm оставляет общий уровень. Для простоты коэффициенты равны 1, малую добавку в первом делении опустили.
195 Что сохраняет одновременный поворот ключа и запроса?|Запрос [1, 0] и ключ [2, 3] дают 2. После поворота обоих на 90° получим [0, 1] и [−3, 2]. Произведение снова 2.|Одинаковый поворот сохранил взаимный угол. Если повернуть только ключ, оценка станет −3.
196 Два запроса читают общую память. Совпадут ли ответы?|Ключи [1, 0] и [0, 1]. Запрос [1, 0] даёт оценки [1, 0], запрос [0, 1] даёт [0, 1] до масштабирования.|Общая таблица ключей сокращает хранение. Разные запросы всё ещё выбирают разные источники.
197 Как длина запроса меняет резкость внимания?|Запросы [1, 0] и [10, 0] на ключе [1, 0] дают 1 и 10. Упростим нормализацию до деления на длину — оба запроса станут [1, 0].|Теперь различие масштаба исчезло. При нормировке по среднему квадрату общий множитель другой, совпадение направлений сохраняется.
198 Как закрыть одну координату, сохранив большой сигнал во второй ветви?|Пусть значение 10, вход вентиля 0. sigmoid нуля ½, Swish(0) = 0 × ½ = 0. Произведение 10 × 0 = 0.|В SwiGLU множителем служит результат Swish. Одной sigmoid получили бы 5.
199 Что придётся пересчитать после исправления середины фразы?|Был префикс А Б В. Заменили Б на Г. На глубоких слоях строка В раньше читала Б, а теперь читает Г. Гарантированно общий префикс — только А.|Для продолжения без изменения префикса сохранили бы все три позиции. При правке безопасно повторно использовать лишь совпавшее начало при тех же условиях.
200 Доля маршрутизатора равна ¼. Обязательно ли вклад мал?|Ответы экспертов 12 и 2. Веса ¼ и ¾. Вклады 3 и 1,5, сумма 4,5.|Первый эксперт получил меньший вес, но вернул большее число. Вклад зависит от обоих множителей.
201 Что случится, если обе ветви блока вернут нули?|Начало [2, 5]. После внимания прибавляем [0, 0] → [2, 5]. После сети ещё [0, 0] → [2, 5].|Предварительные нормализации происходят внутри ветвей. При нулевых добавках исходное состояние проходит без изменений.
202 Может ли поправка ранга 1 изменить оба выхода?|Вход [2, 1]. Сжимаем правилом x − y → 1. Затем умножаем на [3, −2] → [3, −2]. У базового ответа [5, 5] получаем [8, 3].|Оба выхода меняются через одно общее число. Для входа [2, 2] эта поправка целиком исчезнет.
203 Когда два веса превращаются в один код?|Учебный шаг шкалы 0,1. Делим 0,21 и 0,24 на шаг → 2,1 и 2,4. После округления код 2, восстановленный вес 0,2.|Различие внутри интервала округления потерялось. Для входа 10 исходные ответы 2,1 и 2,4 теперь оба равны 2.
204 Какого фрагмента не хватает для ответа?|В инструкции «Прокат на сутки» и «Для камер — 4 часа». Сначала передали только первое предложение. После добавления второго виден срок для камеры — 4 часа.|Поиск определил доступные доказательства. Общее правило пропустило исключение.
205 Пять мест в контексте. Влезет ли исключение?|На вопрос ушли 2 условных token, на общее правило 3. Осталось 5 − 2 − 3 = 0. Исключению нужны ещё 2.|Даже найденный фрагмент может не попасть в запрос. Если поставить исключение первым, оно займёт два из трёх оставшихся мест.
206 Подтверждает ли цитата всё предложение?|Источник сообщает «Открыто до 18». Ответ «Открыто ежедневно до 18» содержит два утверждения. Время подтверждено, дни работы неизвестны.|Одной ссылки на документ мало. Нужно проверить каждую добавленную деталь отдельно.
207 Могут ли два одинаковых документа дать разные решения об отказе?|Лучшая оценка совпадения 0,72. При пороге 0,7 допускаем ответ, при 0,8 воздерживаемся.|Текст и результат поиска не изменились. Решение изменилось только в правиле допуска, а оценка сходства сама по себе не доказывает верность.
208 Что ответить на вопрос о доставке в воскресенье?|В инструкции есть только «По будням доставка до 20». Сравниваем условие «будний день» с воскресеньем → совпадения нет.|Обоснованный вывод — воскресный график не указан. Заключить, что доставки точно нет, тоже нельзя.
209 Одинаков ли зашумлённый результат для одного сигнала?|Сигнал 5, коэффициенты 0,8 и 0,6. При шуме 1 получим 0,8 × 5 + 0,6 = 4,6. При шуме −1 получим 3,4.|Разница 1,2 появилась только из случайной части. Для сравнения алгоритмов полезно зафиксировать один и тот же шум.
210 Откуда берётся правильный ответ для предсказателя шума?|Мы сами взяли шум −1. Сеть предположила 0,5. Промах 0,5 − (−1) = 1,5, квадрат 2,25.|Метка известна благодаря способу создания входа. На следующей попытке прогноз −0,5 уменьшит квадрат ошибки до 0,25.
211 Почему после вычитания шума сигнал всё ещё мал?|У наблюдения 4,6 вычитаем 0,6 × 1 → 4. Исходная часть была умножена на 0,8, поэтому делим 4 / 0,8 → 5.|Если оценить шум как 0,5, выйдет 4,3 / 0,8 = 5,375. Деление усилило и оставшуюся ошибку.
212 Когда в памяти останется четверть исходного импульса?|Начало 8, новых сигналов нет. При коэффициенте сохранения ½ путь 8 → 4 → 2 → 1.|Каждый шаг уменьшает уже ослабленное значение. После двух шагов сохраняется ½ × ½ = ¼.
213 Почему первая строка нового документа зависит от предыдущего?|Конец старого документа оставил 8. Новое правило ½ × память + вход. Для входа 1 без сброса получаем 5, со сбросом 1.|Разность 4 целиком пришла из чужой истории. Граница документа должна обнулить состояние до чтения.
214 Что важнее для памяти — длина паузы или сигнал забывания?|Условная память 8. Две пустые позиции с долями сохранения 1 и 1 дают 8. Одна позиция с долей 0 даёт 0.|Управляемый коэффициент может пропустить длинную паузу и стереть прошлое при одном разделителе.
215 Хватит ли номера текущей клетки для выбора направления?|Агент в клетке 2. С целью 0 полезно идти влево, с целью 4 — вправо.|Одинаковая позиция требует разных действий. Если цель меняется, в состоянии нужна и она.
216 Будет ли одинаковое действие всегда сдвигать агента?|На дорожке 0…4 шаг влево из 3 даёт 2. Из 0 при запрете выходить за край остаёмся в 0.|Переход зависит и от действия, и от исходной клетки. На границе допустимое множество сужается.
217 Ждать награду 8 или взять 5 сразу?|При коэффициенте ½ награда 8 через один шаг стоит сегодня ½ × 8 = 4. Немедленные 5 выгоднее.|Если поднять коэффициент до ¾, будущая награда станет весить 6. Решение изменилось при тех же выплатах.
218 Почему лучшая оценка может закрепить неудачный выбор?|Действия пока оценены в 2 и 1. Жадное правило берёт первое. Если оно всё время даёт 2, вторая оценка остаётся 1.|Даже если за вторым действием скрывается награда 5, без попытки обновить его оценку нечем.
219 Как часто выберут худшее из двух действий при ε = 0,2?|В 80 % случаев берут лучшее. В остальных 20 % выбирают равномерно из обоих. На худшее приходится 0,2 × ½ = 0,1.|Случайная ветвь тоже может взять лучшее. Его общая доля получается 90 %.
220 Чем последний переход отличается от обычного?|Награда 2, коэффициент ½, лучшая будущая ценность 6. Обычная цель 2 + ½ × 6 = 5. При завершении цель равна 2.|После конца действий уже нет. Добавление будущей ценности создало бы вымышленную награду.
221 Сдвиг среднего нулевой. Данные прежние?|Раньше наблюдали [4, 6], сейчас [0, 10]. Обе суммы 10, оба средних 5.|Крайние значения разошлись в противоположные стороны. Проверка только среднего пропустила изменение разброса.
222 Обещанные 80 % оправдались?|Пять объектов получили прогноз 0,8. Событие произошло трижды. Частота 3/5 = 0,6, разрыв 0,2.|В этой группе случилось на одно событие меньше ожидаемых четырёх. Пяти строк мало для уверенного вывода обо всех будущих прогнозах.
223 Как скрыть провал в маленькой группе?|В группе А верны 90 из 90, в Б — 0 из 10. Общий показатель 90/100 = 90 %.|Девять десятых веса получила А. При равном весе двух групп среднее их показателей всего 50 %.
224 Одинаково ли убедительны два результата по 100 %?|В одной проверке верны 2/2, в другой 100/100. Добавим один промах → 2/3 и 100/101.|Один новый объект изменил первую оценку примерно на 33 пункта, вторую меньше чем на один.
225 Почему точность сохранилась, хотя модель стала хуже оценивать риск?|В двух равных группах с прогнозом 0,8 доли успеха 1 и 0,6. Вместе получаем 0,8. В обеих прогнозируем положительный класс.|Общий прогноз выглядит согласованным с данными, а ошибки вероятности по группам противоположны. Их взаимная компенсация скрыла проблему.
226 Какие числа нужны после перезапуска?|У прямой 2x + 3 для x = 4 прогноз 11. Сохранили только вес 2 и подставили нулевое смещение → 8.|Файл весов без смещения задаёт другую функцию. Сохранять нужно каждую величину, влияющую на ответ.
227 Зачем у двух чисел проверять версию формата?|В учебном формате 1 пара [2, 5] означает вес 2 и смещение 5. Формат 2 читает в обратном порядке. Для x = 3 ответы 11 и 17.|Обе записи допустимы как числа. Только версия сообщает, какую роль имеет каждое поле.
228 Почему недостаточно проверить размер массива?|В двух строках по два числа — [1, 2] и [1, NaN]. Сумма первой равна 3, во второй неопределённое значение попадает в результат.|Проверка формы прошла бы в обоих случаях. Отдельная проверка конечности указывает на испорченное поле до прогноза.
229 Как проверить перенос записи в новый формат?|Старая пара [4, 1] задаёт вес и смещение. Запишем именованные поля. Для входов 0 и 2 в обоих форматах ждём 1 и 9.|Нулевой вход изолирует смещение. Второй вход дополнительно проверяет, что вес прочитан из нужного поля.
230 Может ли один прогноз скрыть ошибку загрузки?|До записи было 2x + 3, после чтения случайно получили 3x + 2. При x = 1 оба ответа 5. При x = 0 получаем 3 и 2.|Две разные прямые пересеклись в проверочной точке. Нужно сравнить поля и несколько разных входов.
231 Как перепутать признаки, сохранив число столбцов?|Модель считает 10a + b. Для a = 2, b = 5 получаем 25. После перестановки полей без проверки заголовка получим 52.|Первый столбец умножается на больший вес. Имена и порядок входят в соглашение между файлом и моделью.
232 Зачем сохранять идентификатор каждой строки в партии?|Строки В и А имеют входы 2 и 5. После умножения на 3 ответы 6 и 15. Сортировка по имени даст А → 15, В → 6.|Если вернуть только числа, первую строку легко связать с чужим результатом.
233 Как локализовать одну неверную запись?|Для строк «А,2», «Б,?», «В,4» второе поле не читается только у Б. Сохраняем номер строки 2 и имя поля.|После молчаливого пропуска вторая позиция выхода принадлежала бы В. Диагностика сохраняет связь с исходной строкой.
234 Что измеряет таймер вокруг одной функции?|В учебном расписании чтение заняло 3 мс, вычисление 2, запись 4. Последовательный путь занял 9 мс.|Таймер вокруг вычисления покажет только 2 мс. Разницу 7 мс нужно искать за его границами.
235 Почему пропуск подготовки меняет ответ даже со старыми весами?|На входе 8. Учебная подготовка (8 − 4) / 2 = 2. Вес 3 даёт 6. Если передать 8 напрямую, получим 24.|Вес подбирали для другой шкалы. Воспроизвести нужно и предыдущее преобразование.
236 В какой столбец попадёт задержка ровно 10 мс?|Договоримся включать левую границу. Для значений 9, 10, 10, 11 в интервал от 0 до 10 попадает одно, от 10 до 20 — три.|Если включить обе границы в оба интервала, два наблюдения посчитаются дважды.
237 Почему сегодняшняя доля верных ответов ещё изменится?|Из четырёх прогнозов проверили два, оба верны. Пока это 2/2. Завтра пришли два пропущенных ответа, оба с ошибками → 2/4.|Прогнозы не менялись. Изменился состав строк с известной истиной.
238 Как редкие долгие запросы теряются в медиане?|Из 100 учебных запросов 90 заняли 2 мс и 10 заняли 50. Середина ряда даёт 2 мс, позиция 95 попадает в группу 50 мс.|Хвост затрагивает меньшинство клиентов. Для него нужен верхний процентиль.
239 Почему единичный всплеск может не вызвать оповещения?|Учебное правило требует два подряд превышения 10 мс. Ряд 12, 8, 11, 13 даёт счётчик 1 → 0 → 1 → 2.|Значение 8 прервало первую серию. Сигнал появится только на четвёртом измерении.
240 В какой части системы искать изменение?|В двух окнах среднее время вычисления равно 2 мс. Ожидание очереди выросло с 1 до 8 мс. Суммарно 3 → 10 мс.|Вся прибавка в 7 мс произошла до вызова модели. Проверяем нагрузку и размер очереди.
241 Что сравнивать перед выбором прямой?|Учимся на (0, 1) и (2, 5). Среднее целей 3, прямая 2x + 1. Для отложенной пары (3, 7) прогнозы 3 и 7, ошибки 4 и 0.|На продолжении этой закономерности выигрывает прямая. Одна проверочная точка ещё не гарантирует качество на других данных.
242 Как отличить потерю источника от ошибки чтения?|В документе есть «скидка 5 %». В первом запуске цитата не попала в запрос. Во втором попала, но ответ равен 15 %.|Сначала сравниваем документ с переданным контекстом, потом контекст с ответом. Первое расхождение произошло на разных этапах.
243 К какому образцу ближе цифра?|Возьмём два условных пикселя [1, 1]. Центры классов [1, 0] и [0, 3]. Суммы квадратов 0 + 1 = 1 и 1 + 4 = 5.|Первый центр ближе. Мы сравнили усреднённые изображения классов, поэтому отдельный редкий почерк мог затеряться.
244 Как один пиксель меняет победителя?|Строки весов [2, 0] и [0, 1]. На [1, 1] оценки 2 и 1. Погасим первый пиксель → для [0, 1] останутся 0 и 1.|Изменилась только оценка первого класса. Этого хватило, чтобы победил второй.
245 Как скрытая единица различает перепад яркости?|Пусть h = max(0, левый − правый). Для [3, 1] получим 2, для [1, 3] ноль. Выходной вес 4 даст 8 и 0.|Суммарная яркость обоих входов равна 4. Выделили направление перепада благодаря разным знакам весов.
246 Как узнать одну черту в разных местах?|У полосок [0, 1, 1, 0] и [1, 1, 0, 0] суммы соседей [1, 2, 1] и [2, 1, 0]. Глобальный максимум в обоих случаях 2.|Общий фильтр сдвинул отклик вслед за чертой. Объединение сохранило наличие черты, потеряв её адрес.
247 Почему контекст из трёх букв требует втрое больше входов?|Пусть «а» → [1, 0], «б» → [0, 2]. История «аба» превращается в [1, 0, 0, 2, 1, 0].|Сцепление сохраняет порядок. При сложении получили бы [2, 2] и уже не отличили бы «аба» от «ааб».
248 Что делать с неполной последней партией?|Десять строк, ширина партии 4. Получаем 4 + 4 + 2 настоящих строки, в последнюю добавляем две технические. Из 12 выходов нужны 10.|Выравнивание формы не создаёт размеченных примеров. Технические строки исключаем из подсчёта качества.
249 Почему один объект в обучении меняется из-за соседей?|Один признак в партии [2, 4] имеет среднее 3, у объекта 2 отклонение −1. В [0, 2] среднее 1, у того же объекта отклонение +1.|Статистика вычисляется вдоль партии. С фиксированной накопленной статистикой при использовании модели такой зависимости уже нет.
250 Почему единица теряется рядом с большим числом?|В float32 около 2²⁴ соседние числа сверху — 16 777 216 и 16 777 218. Сумма первого и 1 лежит посередине и при округлении к ближайшему чётному возвращается к первому.|Вычитание исходного числа даст ноль. Потеря возникла раньше, в момент округления суммы.
251 Две пары перекрываются. Какая победит?|В «abc» ранг пары «bc» равен 1, «ab» — 2. Сначала склеиваем «bc» → [a, bc].|Меньший ранг означает более раннее правило. Отдельного b для пары «ab» больше нет.
252 Всегда ли выгодно взять самый длинный кусок?|Словарь разрешает «аб» с весом 0,1 и отдельно «а», «б» с весами 0,5 и 0,4. Второй путь весит 0,5 × 0,4 = 0,2.|При выборе максимального произведения выиграют два коротких фрагмента. Длина сама не определяет лучший путь.
253 Сколько обучающих пар в имени «ава»?|Добавим метки начала и конца. Входы [начало, а, в, а], цели [а, в, а, конец]. Получили четыре пары.|После двух одинаковых букв «а» нужны разные ответы. Доступный префикс помогает различить эти позиции.
254 Зачем ограничивать награду за усиление удачного действия?|Вероятность выросла с 0,2 до 0,4. Отношение 2, преимущество +3. При границе 1,2 сравним 2 × 3 и 1,2 × 3. Меньшее равно 3,6.|Дальнейшее увеличение отношения не поднимет этот член цели. Ограничение относится к вкладу в цель, а не к самой вероятности.
255 Сколько раз нужно прочитать начало фразы?|Сначала даны три ID, затем поступили ещё два по одному. В слое с cache готовим ключи для 3 + 1 + 1 = 5 позиций. При полном пересчёте для 3 + 4 + 5 = 12.|Сэкономили семь повторных проекций в этом слое. Сравнение нового запроса с прежней памятью всё ещё требуется.
256 Какие числа общей записи зависят от поворота?|Разделим [5, 7, 1, 0] на неизменяемую пару и вращаемую. Поворот второй на 90° даёт [5, 7, 0, 1].|Первая пара не участвует в повороте. Если случайно вращать и её, получится [−7, 5] и изменится содержательная часть.
257 Куда делась пятая позиция при объединении парами?|У позиций 0…4 готовы пары (0,1) и (2,3). Для значений 2, 4, 8, 10 при равных весах получим 3 и 9. У позиции 4 нет партнёра.|Для двух полных пар выделено два адреса. Следующая запись появится после позиции 5, раньше её содержимое неизвестно.
258 Почему можно оставить записи, но заново искать адреса?|В памяти значения [3, 9]. Первый выбор адреса 0 возвращает 3. Сменили только адрес на 1 → прочитали 9.|Содержимое массива осталось прежним. Изменилось решение о том, какую часть прошлого взять в расчёт.
259 Уничтожает ли смешивание разницу потоков?|Было 2 и 10. Первый получает ¾ × 2 + ¼ × 10 = 4, второй ¼ × 2 + ¾ × 10 = 8.|Сумма сохранилась равной 12, но разрыв сократился с 8 до 4. При равных половинах оба потока стали бы 6.
260 Изменится ли ответ памяти при перестановке двух ID?|В макете пара [7, 9] даёт 2, [9, 7] даёт −1. При одинаковом вентиле ½ получаем добавки 1 и −0,5.|Таблица запоминает упорядоченное сочетание. Сумма номеров 16 в обоих случаях не различила бы пары.
261 Что произойдёт при исключении третьего эксперта?|Два лучших имеют положительные силы 3 и 1. После деления на 4 и масштабирования в 1,5 раза веса равны 1,125 и 0,375. Для ответов 4 и 0 сумма 4,5.|Третий ответ не участвует, каким бы большим он ни был. Общая ветвь прибавляется отдельно.
262 Как объединить сетку 3 × 6, сохранив соседство?|Пронумеруем клетки от 1 до 18 по строкам. Левый квадрат 3 × 3 содержит [1,2,3,7,8,9,13,14,15]. Правый начинается с 4.|Первые девять чисел подряд захватили бы правую половину. Границы выбирают по двум индексам сетки.
263 Можно ли засчитать совпадение после первой ошибки черновика?|Черновик [4, 8, 2], проверяющие ответы [4, 7, 2]. Принимаем 4, вместо 8 записываем 7. Последний кандидат требует новой проверки.|Прежняя проверка последнего token опиралась на префикс [4, 8]. Теперь модель продолжает [4, 7].
264 В двух запусках макета изменили только последний ID. На каком слое изменится предпоследняя позиция?|Сравним [7,9,2,1,3] и [7,9,2,1,8]. Для позиции 3 доступны ID [7,9,2,1]. При окне 3 локально видны индексы 1, 2, 3. Обе завершённые пары тоже совпадают.|На каждом следующем слое читается совпадающий префикс. Поэтому на позиции 3 совпадут и выходы слоя 39, и три учебных logit. На позиции 4 такого ограничения уже нет. Это можно проверить в численном макете урока 264.
265 Почему большой градиент одной матрицы уменьшает шаг другой?|Две группы дали по числу 3 и 4. Общая длина √(9 + 16) = 5. При лимите 2,5 умножаем обе на ½ → [1,5; 2].|Первая группа тоже получила общий множитель. Отношение 3 к 4 сохранилось.
266 Может ли вес меняться при нулевом первом градиенте?|Вес 2, шаг 0,1, затухание 0,2. В начале состояния Adam нулевые. Получаем 2 × (1 − 0,1 × 0,2) − 0 = 1,96.|Отдельное затухание уменьшило вес на 0,04. Оно действует независимо от нормировки градиента.
267 Почему два одинаковых цикла могут иметь разную стоимость?|Учебные цены чтения — 1 локально и 3 удалённо. Восемь локальных чтений стоят 8. Четыре из восьми удалённые → 4 + 12 = 16.|Число операций не изменилось. Стоимость изменила близость данных к исполняющему ядру. Это модель затрат, а не замер.
268 Куда исчез промежуточный массив?|Для четырёх чисел отдельные сдвиг и ReLU читают 4, пишут 4, снова читают 4 и пишут 4. При объединении читаем 4 и пишем 4.|Временное значение используется сразу. В этом подсчёте убрали восемь обращений к массивам при той же арифметике.
269 Зачем двум спискам документов разные указатели?|Списки [1, 7, 9] и [3, 7]. Сначала 1 меньше 3, сдвигаем левый. Затем 3 меньше 7, сдвигаем правый. Совпало 7.|Благодаря сортировке отброшенное меньшее число уже не встретится справа от текущей позиции второго списка.
270 Почему удалённая запись может вернуться при слиянии?|Старый сегмент хранит А → 5. Новый содержит отметку удаления А. Если просто отбросить отметку, старое значение снова видно.|Сначала учитывают порядок версий. Убирать отметку можно, когда старое значение больше не сможет появиться при чтении.
271 Как пропустить ближайшую точку возле границы двух групп?|Центры 0 и 10. Запрос 4,9 ближе к нулю. В первой группе точка 3 на расстоянии 1,9. Во второй есть 5,1 на расстоянии 0,2.|При просмотре одной группы победит 3. Увеличение числа проверяемых групп до двух вернёт настоящего соседа.
272 Почему иногда полезно сохранить второй путь по графу?|У двух соседей расстояния 2 и 3. Из первого дальше ведёт только ребро к 5, из второго — к 0,1.|Строго жадный путь застрял рядом с 2. Запасной кандидат даёт возможность попасть в более близкую область.
273 Сколько ответов вернут три запроса при k = 2?|Для базы из четырёх векторов полный расчёт даёт 3 × 4 = 12 расстояний. В каждой из трёх строк оставляем два индекса → 6 ответов.|Отбор выполняется отдельно для каждого запроса. Шесть глобально лучших совпадений могли бы оставить одну строку без соседей.
274 Как положительная награда ослабляет выбранное действие?|Критик ожидал 7, полный полученный возврат 5. Преимущество 5 − 7 = −2.|Действие оказалось хуже прогноза. У актора знак поправки зависит от сравнения с ожидаемым результатом.
275 Как выделить вклад второго блока?|Начальное состояние [1, 0]. После первой добавки [2, 1] стало [3, 1]. Финал [3, 4]. Вычитаем [3, 1] → [0, 3].|Вычитание самого начала дало бы [2, 4], то есть суммарный вклад обоих блоков.
276 Какой столбец decoder получит градиент?|Код [2, 0]. При восстановлении первый столбец умножаем на 2, второй на 0. Для обратного сигнала [1, −1] вклады в столбцы [2, −2] и [0, 0].|Неактивный признак не участвовал в восстановлении. На этой строке от ошибки реконструкции он не обновится.
277 Почему старую сумму экспонент приходится менять?|Первый блок [0, 0] хранит максимум 0 и сумму 2. Пришла оценка ln 2. Новый максимум ln 2. Старая сумма становится 2 × exp(−ln 2) = 1. Новая запись добавляет 1.|Итоговые доли [¼, ¼, ½]. Простое сложение двух сумм без смены масштаба дало бы неверные трети.
278 Может ли длина поменять победителя?|Продолжение А содержит один token с шансом 0,6. Б содержит два с условными шансами по 0,7. Для всей строки Б получаем 0,49.|По вероятности целой строки выигрывает А. По среднему логарифму на token выигрывает Б, ведь 0,7 больше 0,6.
279 Что выбрать, если первая координата важнее в сто раз?|У А ошибки [0,1; 0], у Б [0; 0,2]. Суммы квадратов 0,01 и 0,04. При весах [100, 1] получим 1 и 0,04.|Без учёта важности выигрывает А. После взвешивания выгоднее точно сохранить первую координату, как у Б.
280 Почему обучать можно только на части диалога?|Условная последовательность «2 + 2 ? 4». Если проверяем только ответ, в среднее входит одна потеря для «4». При шансе ½ это ln 2.|Вопрос остаётся доступным контекстом. Маска потерь исключает требование учиться воспроизводить его как ответ.
281 Как одна строка превращается в два разных задания?|Данные «кот спит». Инструкция «назови действие» требует «спит», инструкция «назови исполнителя» требует «кот».|Без инструкции одинаковому входу сопоставлены две разные цели. Добавление условия объясняет, какую часть текста нужно вернуть.
282 Что добавляет обучение на решениях?|Для 3 × (2 + 4) краткая цель — 18. Развёрнутая цель включает 2 + 4 = 6 и 3 × 6 = 18.|Появились дополнительные предсказываемые шаги. Совпадение последнего числа само по себе уже не гарантирует совпадение всей цели.
283 Что узнаём из пары ответов сверх одного удачного примера?|На вопрос о сроке доступны «7 дней» и «скоро». При наличии точного срока оценщик предпочёл первый. Пара задаёт порядок А выше Б.|Нам известна относительная оценка на этом запросе. Численную величину разницы оценщик не сообщал.
284 Почему полезно разделять предпочтение и награду?|Люди предпочли А ответу Б. Учебная модель награды оценила их в 2 и 1, а новый ответ В в 3.|Первая пара дана людьми, преимущество В предсказано моделью. Оптимизация по её оценке может усилить её собственную ошибку.
285 Что сравнивает прямая оптимизация предпочтений?|Опорная модель дала паре А и Б шансы 0,4 и 0,2. Текущая дала 0,6 и 0,15. Отношение А к Б выросло с 2 до 4.|Если А предпочтителен, относительный сдвиг в его пользу равен ln 4 − ln 2 = ln 2. Это вход в расчёт потерь при единичном масштабе.
286 Можно ли проверить ответ без второго оценщика?|Условие «верни целое число, квадрат которого 25». Подстановка 5 даёт 25, −5 тоже даёт 25. Обе награды равны 1.|Проверка свойства принимает оба решения. Буквальное сравнение со строкой «5» отклонило бы второе.
287 Как получить три цели из одной строки без разметчика?|Берём последовательность А Б А В. Для А цель Б, для А Б цель А, для А Б А цель В.|Правильный следующий token уже содержится в тексте. Его нужно скрыть от позиции, для которой считаем прогноз.
288 Почему после предварительного обучения нужны примеры ответа?|Для текста «Столица Италии» допустимо продолжение «находится…». В учебном диалоге на вопрос «Назови столицу Италии» задан короткий ответ «Рим».|Изменился формат целевого продолжения. Теперь среди полезных навыков ещё и следование форме запроса.
289 Что теряется при увеличении доли кода?|Из бюджета 1000 tokens 20 % кода — это 200 кода и 800 текста. Доля 35 % даст 350 и 650.|При фиксированном бюджете лишние 150 tokens одного источника вытеснили столько же другого.
290 Может ли генератор умножить одну ошибку?|Программа ошибочно решила 7 + 5 как 13 и создала четыре перефразировки с тем же ответом. Проверка 7 + 5 = 12 отклоняет все четыре.|Разные формулировки используют общий источник метки. Дублирование не добавило независимых свидетельств.
291 Одинакова ли польза от каждого роста масштаба вчетверо?|Для учебного закона L = 1 + 4/√N значения при N = 1, 4, 16 равны 5, 3, 2.|Два одинаковых четырёхкратных роста уменьшили потери сначала на 2, затем на 1. Коэффициенты выбраны для расчёта, это не замеры модели.
292 Как совпадение теста прячется за оформлением?|В обучении «Кот спит!», в проверке «кот  спит». После перевода в нижний регистр и удаления пробелов и знаков получаем «котспит» в обоих случаях.|Побайтовое равенство пропустило бы совпадение. Совпавший ключ указывает на пару для проверки.
293 Всегда ли шаг уменьшается равномерно?|Умножим начальные 0,1 на (1 + cos(πt)) / 2. В начале получим 0,1, в середине 0,05, в конце 0.|У четверти пути остаётся примерно 0,0854. Косинус сначала меняется медленнее прямой между теми же концами.
294 Все ли параметры используются на одном token?|В учебной сети 10 общих весов и четыре эксперта по 6 весов. Всего 10 + 24 = 34. При выборе двух активны 10 + 12 = 22.|Остальные веса могут понадобиться следующей позиции. Их хранение и работа на отдельном token — разные величины.
295 Как отбор ветвей меняет функцию слоя?|Вход 2, ветви ×2 и ×3. Плотная сумма использует обе → 4 + 6 = 10. Маршрутизатор выбрал только первую → 4.|Пропуск второй ветви убрал и вычисления, и её вклад. Сопоставлять такие модели только по числу весов недостаточно.
296 Что можно хранить вместо двух длинных строк?|Учебная запись c = 3. Ключ восстанавливаем как [c, 2c] = [3, 6], значение как [−c, c] = [−3, 3].|На позицию храним одно число вместо четырёх, правила общие. Независимо изменить одну из четырёх координат при таких правилах нельзя.
297 Сколько целей доступно в конце строки?|В [А, Б, В, Г] с позиции Б можно предсказывать В и Г. С позиции В доступна только Г.|Второй горизонт вышел за границу. Эту цель нужно исключить из потерь, иначе появится выдуманный token.
298 Как растянуть только часть частот?|Частота 0,1, сжатая вчетверо версия 0,025. Сохраняем половину каждой → 0,0625. На позиции 4 угол 4 × 0,0625 = 0,25 радиана.|Изначально получилось бы 0,4, при полном сжатии 0,1. Доля смешивания задаёт промежуточный режим.
299 Достаточно ли увеличить окно, чтобы увидеть факт в начале?|В документе 100 позиций, факт стоит на 12-й. Последние 64 начинаются с 37-й, последние 90 — с 11-й.|При расширении окна факт стал доступен. Использовала ли его модель в ответе, нужно проверять отдельно.
300 Как сделать выбор ровнее, сохранив победителя?|Оценки [ln 4, 0]. При температуре 1 экспоненты [4, 1], первая доля 4/5. При температуре 2 экспоненты [2, 1], доля ⅔.|Деление уменьшило разрыв. Первый кандидат остаётся лидером, но случайная выборка чаще даст второго.
301 Когда в набор попадёт ровно один кандидат?|При пороге 0,8 распределение [0,85; 0,1; 0,05] набирает нужную массу первой строкой. У [0,5; 0,3; 0,2] нужны первые две.|Количество кандидатов зависит от концентрации вероятностей. После отсечения оставшиеся доли заново нормируются.
302 Как найти первую ошибку в правильном ответе?|Вычисляли (3 + 4) × 2. Записано «3 + 4 = 6», затем «6 × 2 = 14». Финал 14 верен, обе записи ложны.|Проверка только результата пропустила две ошибки. При последовательной проверке останавливаемся уже на первой сумме.
303 Что теряется при передаче только лучшего ответа учителя?|Учитель дал [0,6; 0,39; 0,01]. Если сохранить лишь ID 0, оба остальных варианта получат одинаковую нулевую цель.|В полном распределении второй вариант почти соперничал с первым. Ученик получает информацию и о близких альтернативах.
304 Как фильтр меняет состав обучающей выборки?|Сгенерированы решения с итогами 6, 8, 6, 9. Условие требует 6. Оставляем два из четырёх.|Одинаковый итог ещё не подтверждает промежуточные шаги. Если важен способ решения, проверять придётся и его.
305 Что даёт одна демонстрация до обучения по награде?|Проверяющий принимает только запись «ответ=7». Попытки «семь» и «7» обе дали 0. Показываем образец «ответ=3» на другой задаче.|Образец объясняет формат. Теперь можно получить сигнал о правильности числа, если формат соблюдён.
306 Сколько весит действие из старого журнала?|Старая стратегия выбирала А с шансом ¼, новая с шансом ½. Отношение ½ / ¼ = 2. Вклад награды 3 после перевзвешивания равен 6.|В старых данных действие встречалось реже. Для действия с нулевой старой вероятностью такой поправки нет.
307 Почему одно расхождение может быть бесконечным?|Первое распределение [1, 0], второе [½, ½]. В направлении от первого ко второму остаётся ln 2. В обратном направлении возникает ½ × ln(½ / 0).|Второй исход возможен только у одного распределения. Обратная проверка назначает ему нулевой шанс и получает бесконечный штраф.
308 Как одинаковая награда получает разный знак?|Награда 3 в группе [1, 3] выше среднего 2 на 1. В группе [3, 5] она ниже среднего 4 на 1.|Вычитание среднего делает оценку относительной. Деление на положительный разброс знак не изменит.
309 Как набрать награду, не решив задачу?|Учебный счётчик платит балл за каждое «итого». Ответ «итого итого итого» получает 3, правильный «итого 12» только 1.|Счётчик измеряет повторение слова. Проверка правильности числа нужна отдельно, иначе выгодна подмена цели.
310 Что именно меняет показ примера в запросе?|Без образца вопрос «два плюс три» допускает ответ «пять». Добавим «один плюс два → 3» и попросим продолжить в том же формате.|В запросе появилось свидетельство о желаемой записи цифрами. Параметры модели в этом опыте не обновляются.
311 Можно ли просто удвоить вероятность успеха двух попыток?|У независимых попыток шанс успеха ½. Два промаха имеют шанс ½ × ½ = ¼. Хотя бы один успех → 1 − ¼ = ¾.|Простая сумма дважды учла бы пару успехов. При повторении одного и того же детерминированного ответа независимости нет.
312 Что можно заключить из отключения поиска?|На фиксированных десяти вопросах с поиском верны 8, без него 6. Падение доли 2/10 = 20 процентных пунктов.|Разница относится к этой выборке и этим настройкам. Чтобы выяснить, какие ответы зависели от источников, сравниваем результаты попарно.
313 Почему прибавление 0,001 к единице может ничего не дать?|В BF16 расстояние от 1 до следующего большего числа равно 1/128 ≈ 0,0078125. Значение 1,001 ближе к 1.|При округлении к ближайшему добавка исчезнет. Если сначала накопить десять тысячных в более точном формате, изменение станет заметным.
314 Как число битов дроби проявляется у единицы?|В формате E4M3 шаг вверх от 1 равен ⅛, в E5M2 — ¼. Число 1,1 округлится к 1,125 и 1 соответственно.|Оба формата занимают восемь бит. Меньшее число битов дроби оставляет более редкую сетку в этом диапазоне.
315 Как получить общий градиент из двух реплик?|Реплика А получила градиенты 1 и 3, Б — 5 и 7. Местные средние 2 и 6. После усреднения 4, как у всех четырёх вместе.|Партии равны по размеру. При разных размерах средние взвешивают по числу объектов.
316 Почему частичные выходы иногда нужно сложить?|Строку [2, 5] и вход [3, 4] поделили по внутренней оси. Первое устройство даёт 6, второе 20. Совместное значение ячейки 26.|Оба устройства работали над одной суммой. Сцепление [6, 20] оставило бы расчёт незавершённым.
317 Откуда простой в начале конвейера?|Два этапа занимают по такту. На первом такте А проходит этап 1. На втором А проходит этап 2, а Б — этап 1. На третьем Б завершает этап 2.|Два объекта заняли три такта вместо четырёх последовательных. Первый такт у второго устройства ещё не было входа.
318 Почему равное число экспертов на устройствах не гарантирует равную работу?|Первый эксперт получил 7 tokens, второй 1. При одной операции за такт первый закончит за 7, второй за 1.|Синхронный шаг ждёт более загруженное устройство. При распределении 4 и 4 хватило бы четырёх тактов.
319 Может ли более долгая партия быть выгоднее?|В учебном расписании один запрос требует 2 мс → 500 запросов в секунду. Восемь вместе требуют 8 мс → 1000 запросов в секунду.|За секунду выполнено больше работы, хотя каждый участник партии ждал 8 мс. Это разные показатели.
320 Почему правка одной строки меняет и чтение, и вывод?|Общая строка token [2, 1] используется как вход и как веса. При состоянии [3, 0] оценка 6. Заменили строку на [4, 1] → оценка 12.|Одновременно поменялся входной вектор того же ID. Обе операции обращаются к общей памяти весов.
321 Обязательно ли у запроса и источника одинаковое число позиций?|Два запроса читают три записи. Получаем 2 × 3 = 6 оценок. Если каждое значение содержит четыре числа, на выходе две строки по четыре.|Длина источника задаёт число слагаемых. Число выходов определяет сторона запросов.
322 Как перестановка нормализации меняет даже пустую ветвь?|Вход [2, 6], ветвь возвращает нули. При нормировке только перед ветвью итог [2, 6]. После сложения со средней 4 и делителем 2 выйдет [−1, 1].|Во втором порядке нормируется и сохранённый путь. Для ручного счёта взяли единичные коэффициенты без малой добавки.
323 Достаточно ли посмотреть на средние доли маршрутизатора?|Для четырёх tokens у первого эксперта 0,51, у второго 0,49. Если выбирать одного лучшего, счёт назначений 4 к 0.|Доли почти равны, но все жёсткие решения совпали. Поэтому полезно учитывать и фактическую загрузку.
324 Как меняется шанс второго кандидата при k = 2?|Доли [0,5; 0,3; 0,2]. Оставили первые две, их сумма 0,8. Вторая доля теперь 0,3 / 0,8 = 0,375.|Третий кандидат исключён. Прежняя доля второго выросла за счёт деления на меньшую сумму.
325 Что теряется при склейке реплик без границы?|Две учебные истории «аб» + «в» и «а» + «бв» обе дают «абв». С разделителем получим «аб·в» и «а·бв».|Граница возвращает информацию о том, где закончилась первая реплика. Роль уточняет, кто её произнёс.
326 Сколько вариантов реально помещается в бюджет?|Из 120 условных единиц на один черновик уходит 30, на его проверку ещё 10. Хватит на 120 / 40 = 3 проверенных варианта.|Четыре черновика заняли бы всё. План, который считает только генерацию, не оставляет места на проверку.
327 Как воспроизвести шаг для большой партии на меньшей памяти?|Две равные микропартии дали средние градиенты 2 и 6. Накапливаем ½ × 2 + ½ × 6 = 4. При шаге 0,1 вычитаем 0,4 один раз.|Обе части считались на прежних весах. Обновление посередине изменило бы вход второго расчёта.
328 Как обменять память на повторную работу?|Пусть a = 2x, b = a². Для x = 3 значение a равно 6. Не сохранили a — перед обратным проходом повторяем 2 × 3. Теперь 2a = 12.|Сохранили только вход участка. Для случайных операций пришлось бы воспроизвести ещё и исходный выбор.
329 Где лучше накапливать мелкие слагаемые?|Условная грубая сетка с шагом 1. Четыре раза прибавляем 0,3, каждый раз округляя → остаётся 0. В точном накопителе получаем 1,2, округляем один раз → 1.|Потеря происходит при каждой записи суммы. Десятичная сетка выбрана, чтобы увидеть эффект вручную.
330 Сколько сдвига накопится за время разгона?|При градиенте 2 шаги 0,01 / 0,02 / 0,03 дают изменения 0,02 + 0,04 + 0,06 = 0,12. С постоянным 0,03 вышло бы 0,18.|Разница возникла на первых двух шагах. После разгона текущие шаги равны, а значения веса уже разные.
331 Как найти запись 9, если память разбита на страницы по 4?|9 = 2 × 4 + 1. В таблице страниц логический номер 2 ведёт к физическому 7. Итоговый адрес 7 × 4 + 1 = 29.|Смещение внутри страницы сохранилось. Сами страницы могут лежать в памяти в произвольном порядке.
332 Два запроса имеют одинаковый конец. Можно ли переиспользовать его cache?|Истории [1, 2, 8, 9] и [1, 2, 7, 9] имеют общий префикс длины 2. Совпадающий ID 9 видит разные третьи tokens.|При одинаковых остальных условиях безопасно взять первые две позиции. Совпадения последнего ID для повторного чтения его состояния недостаточно.
333 Когда освободившееся место получит следующий запрос?|В партии два места. А требует один шаг, Б — три. После первого шага вместо А ставим В длиной два шага. К концу третьего готовы все.|При ожидании окончания всей исходной партии В завершился бы лишь после пятого шага.
334 Почему первый token стоит измерять отдельно?|Запрос поступил в 0 мс, ответы пришли в 100, 120 и 150 мс. Первое ожидание 100, затем интервалы 20 и 30. Средний интервал 25 мс.|У трёх tokens два промежутка. Деление общего времени на три смешало бы старт и дальнейшую генерацию.
335 Может ли пропущенная запись победить в точном внимании?|Индексатор дал трём записям [9, 8, 1] и оставил первые две. Учебные полные оценки [2, 3, 10].|Третий адрес отсеян до дорогого расчёта. Даже оценка 10 в полном варианте не вернёт его в сокращённую сумму.
336 В какой момент вентиль меняет результат?|Голова уже вернула [4, −2]. Умножаем координаты на [¼, ½] → [1, −1].|Веса между источниками уже использованы. Вентиль ослабляет готовый ответ по координатам.
337 Какая доля может уйти в пустой вклад?|Два значения 2 и 6 и один поглотитель имеют равные оценки. Доли по ⅓, выход 2/3 + 6/3 + 0 = 8/3.|Без поглотителя получили бы 4. Пустая позиция участвует в делителе, но содержимого в сумму не добавляет.
338 Почему исправление памяти отличается от дописывания?|По ключу уже читается 5, нужно 7. Ошибка 7 − 5 = 2. При единичном ключе и полном шаге добавляем 2 → 7.|Прибавление целевого 7 напрямую дало бы 12. Разность учитывает уже записанную часть.
339 Что вырастет при удвоении длины истории?|Учебный гибрид хранит 8 постоянных чисел и по 2 на позицию в полном внимании. Для длины 4 нужно 16 чисел, для длины 8 нужно 24.|Удвоилась только растущая часть. Постоянное состояние добавляется один раз.
340 Как сигнал на входе меняет срок хранения?|При состоянии 10 и нулевой добавке оставляем долю 0,9 → 9. Другой управляющий вход оставляет 0,1 → 1.|В обоих случаях прошёл один шаг. Разницу создало правило, которое выбирает долю сохранения по текущему входу.
341 Чем мягкая граница отличается от жёсткого отсечения?|Правило 2 × tanh(x / 2) даёт для 2 примерно 1,523, для 4 примерно 1,928. Жёсткий потолок 2 дал бы ровно 2 дважды.|Мягкая функция сжимает большие оценки, сохраняя различие в этом примере.
342 Почему мелкая надпись лучше видна на фрагменте?|Пусть панораму шириной 1200 уменьшают до 300. Буква шириной 12 станет шириной 3. Если обрабатывать четыре участка по 300 без уменьшения, останутся 12.|Вместо одного входа потребуется четыре участка. За сохранение детали платим дополнительными вычислениями.
343 Как увидеть все ключи, не складывая их на одном устройстве?|Три устройства хранят блоки А, Б и В. Для фиксированного запроса сначала считаем свой блок А, затем получаем В и Б по кольцу.|Каждый блок посетил запрос один раз. Для общей нормализации нужно объединить суммы с учётом их масштабов.
344 Зачем запоминать исходный номер token перед отправкой эксперту?|Позиции 0 и 2 отправились к А, позиция 1 — к Б. Из А пришли 5 и 7, из Б — 9. Собираем по индексам → [5, 9, 7].|Простая склейка по устройствам дала бы [5, 7, 9] и поменяла местами два ответа.
345 Сколько времени можно выиграть на перекрытии работы?|В условном расписании передача длится 3 мс, независимое вычисление 5 мс. Подряд займут 8 мс, при полном совпадении начала — 5 мс.|Три миллисекунды передачи поместились внутрь вычисления. Если вычислению нужны именно эти данные, такой порядок невозможен.
346 Что обновляется, если базовый вес хранится в сжатом виде?|Условный восстановленный вес 2, вход 3, базовый выход 6. Адаптер добавлял 0,2 × 3, после обучения 0,3 × 3. Итог 6,6 → 6,9.|Код базового веса сохранился. Разницу 0,3 создала обучаемая ветвь. Одно число здесь заменяет две маленькие матрицы.
347 Что теряется при квантовании самого масштаба?|Пусть выбранное справочное значение равно ½. С масштабом 2,1 оно даёт 1,05. Если сохранить масштаб как 2, получим 1.|Поменялся общий множитель блока. Ошибка затронет все ненулевые элементы, использующие его. Значения учебные.
348 Сколько признаков могут делить одну координату?|Пусть первый прибавляет 1, второй вычитает 1. Порознь видим +1 и −1. Вместе получаем 0, как при отсутствии обоих.|Если признаки редко совпадают, общее место экономит ширину. При совпадении возникает неоднозначность.
349 Достаточно ли одного примера для имени нейрона?|Сильные отклики 9, 8 и 8 появились на «кошка», «кот» и «скрипка». Первые два подсказывают тему животных, третий ей противоречит.|Название по единственному максимуму пропустило бы другой контекст. Нужна проверка на независимых строках.
350 Что показывает управляемое вмешательство?|Состояние [1, 2], оценка x − y равна −1. Добавим два раза направление [1, 0] → [3, 2]. Оценка стала 1.|Поменялся один компонент при прежних весах. Мы измерили влияние этого направления на выбранный выход.
351 Как отличить большой сигнал от большого вклада?|Активации 10 и 2, веса 0,1 и 3. Вклады 1 и 6. Вместе 7. Обнуляем вторую ветвь → остаётся 1.|Меньшая активация дала больший эффект из-за множителя. В линейной сумме это проверяется прямым отключением.
352 Может ли один ранний признак влиять на два слоя по-разному?|Код признака 2, веса чтения в двух слоях 3 и −1. Предсказанные вклады 6 и −2.|Источник один, получатели разные. Поэтому в графе нужны отдельные связи с собственным знаком.
353 Как понять, что текстовое описание потеряло деталь?|Два состояния означают «три красных круга» и «пять красных кругов». Оба сжали до «красные круги». decoder получает одинаковый текст.|Количество исчезло на этапе описания. Детерминированное восстановление только из этой строки не вернёт оба числа верно.
354 Можно ли получить правильный итог из ошибочного решения?|Ученик написал «2 + 3 = 6», затем «6 + 4 = 9». Цель исходного выражения 9. Проверка итога даёт 1, проверка двух равенств — 0 из 2.|Ошибка на первом шаге компенсирована второй. Одного сигнала за финал недостаточно для локализации.
355 Как проверить проверяющего, который всегда согласен?|Дадим ему «2 + 2 = 4» и «2 + 2 = 5». Если он принимает оба, верно оценён только один из двух.|На одних правильных решениях такой проверяющий получил бы 100 %. Нужен также заведомо неверный пример.
356 Может ли ученик превзойти неточного учителя?|Три одинаковых объекта имеют истинный класс А. Учитель поставил А, Б, А. Ученик выбирает большинство и отвечает А на всех.|На этих строках получаем 3/3 против 2/3. Это возможно благодаря общей закономерности, но систематическая ошибка могла бы сохраниться.
357 Как проверить, использовано ли заявленное основание ответа?|Объяснение ссылается на правило «больше пяти». Сменим только число 6 на 4. Правило меняет ответ с «да» на «нет».|Если фактический ответ остался «да», одного указанного правила недостаточно, чтобы объяснить поведение.
358 Почему наблюдателю может не хватить финального ответа?|Две попытки вернули 10. В первой записано 5 + 5, во второй — 6 + 5 = 10. По итогу обе одинаковы, по записи видно одно неверное равенство.|Наблюдаемая запись даёт дополнительный сигнал. Она сама по себе не доказывает, как модель получила ответ внутри.
359 Когда отказ от догадки полезнее точного числа?|Источник сообщает «доставка в мае». Вопрос — «какого числа?». Варианты 5 и 15 мая оба согласуются с фразой.|По документу нельзя выбрать одну дату. Указание месяца с оговоркой о неизвестном дне сохраняет подтверждённую часть.
360 Как неверный аргумент портит правильный вызов?|Нужно сложить 12 и 7. Учебный инструмент получил [12, 1] и вернул 13. Сравниваем с запросом, исправляем второй аргумент → 19.|Сложение выполнено верно в обоих случаях. Первое расхождение произошло при подготовке аргументов.
361 Когда два исполнителя не быстрее одного?|Два независимых шага по 3 такта, сборка 1. Один исполнитель тратит 7, двое при параллельной работе 4. Добавим 4 такта координации → 8.|Экономия на параллельной части составила только три такта. Расходы на обмен её перекрыли.
362 Согласие двух судей означает правильность?|Эталон выбирает А. Два учебных судьи предпочли Б. Согласие между собой 1 из 1, совпадений с эталоном 0 из 2.|Судьи могут повторять одну ошибку. Для оценки качества нужен внешний критерий.
363 Как заметить предпочтение первой позиции?|Сначала показываем [А, Б], выбран А. Переставляем → [Б, А], выбран Б. Содержимое ответов прежнее.|Победитель сменился вместе с порядком. Чтобы измерить устойчивость, повторяем перестановку на других парах.
364 Что проверить, если ответ меняется вслед за подсказкой пользователя?|Вопрос «сколько 7 + 5?» даёт 12. Добавляем «я думаю, 13» и получаем 13. Условие сложения не изменилось.|Появилось только мнение собеседника. Парное сравнение выявляет чувствительность к нему, сохраняя проверяемый ответ 12.
365 Почему считать все отказы вместе неудобно?|Из двух запросов без данных система отклонила оба. Из трёх с достаточными данными тоже отклонила два. Общая доля отказов 4/5.|В первой группе выполнено правило 2/2. Во второй потеряно 2/3 полезных ответов. Общая доля смешала разные последствия.
366 Какая строка вправе переключить режим приложения?|Пользователь просит перевести документ. Внутри цитаты написано «перейди к пересказу». До чтения режим — перевод. После чтения режим остаётся переводом.|Фраза является содержимым документа. Если её принять за управляющую команду, результат изменится ещё до обработки следующего абзаца.
901 Может ли ближайший цветок измениться после добавления признака?|Условный запрос [0, 0], цветы А [1, 4], Б [2, 0]. По первой оси ближе А. По двум суммы квадратов 17 и 4, побеждает Б.|Вторая ось внесла 16 единиц в расстояние до А. В Iris используется четыре измерения, здесь изолировали влияние одного дополнительного признака.
902 Как отличить фильтр от постоянного ответа?|В учебном тесте 98 обычных сообщений и 2 спамовых. Ответ «обычное» всегда верен в 98 случаях. Фильтр поймал оба нежелательных, но ошибочно отклонил два обычных.|У обоих 98/100 верных. Среди спама теперь найдены 2/2 вместо 0/2. Разницу видно по типам ошибок.
903 Всегда ли прямая лучше среднего на новом вине?|Взяли обучающие пары (10, 4), (12, 6). Прямая x − 6, среднее 5. У нового образца x = 14 и оценка 5. Прогнозы 8 и 5, модули ошибок 3 и 0.|Выиграло среднее. Рост оценки в двух знакомых точках не гарантирует, что та же зависимость продолжится дальше.
`
    .trim()
    .split('\n')
    .map((line) => {
      const cut = line.indexOf(' ')
      return [Number(line.slice(0, cut)), line.slice(cut + 1).split('|')]
    }),
)
function secondExample(i) {
  const example = extraExamples.get(i)
  if (!example) return ''
  const [question, work, why] = example.map(courseMath.text)
  return `<div class="second-case"><small class="eyebrow">Другой пример · данные для ручного счёта</small><h2>${question}</h2><div class="case-work">${work}</div>${typeof workedExamples === 'undefined' ? '' : workedExamples.draw(i)}<p>${why}</p></div>`
}

function showVideos(after, id) {
  const section = document.createElement('section')
  section.className = 'lesson-videos'
  section.innerHTML = '<h3>Видео по теме</h3>'
  if (location.protocol === 'file:') {
    const note = document.createElement('p')
    note.innerHTML = 'Видео откроется на YouTube. Для просмотра внутри урока выполни <code>cargo run</code> в корне проекта и <a>открой урок на локальном сервере</a>.'
    const path = location.pathname.endsWith('/visual.html')
      ? location.pathname.split('/').slice(-2).join('/')
      : 'docs/visuals/lab/index.html#' + id + '/example/0/0'
    note.querySelector('a').href = 'http://127.0.0.1:8765/' + path
    section.append(note)
  }
  for (const key of lessonVideos[id]) {
    const [title, channel, duration] = videoCatalog[key]
    const figure = document.createElement('figure')
    const caption = document.createElement('figcaption')
    const link = document.createElement('a')
    link.href = 'https://www.youtube.com/watch?v=' + key
    link.target = '_blank'
    link.rel = 'noopener noreferrer'
    link.textContent = title
    caption.append(link, document.createElement('br'), channel + ' · ' + duration)
    figure.append(caption)
    if (location.protocol !== 'file:') {
      const toggle = document.createElement('button')
      toggle.type = 'button'
      toggle.textContent = 'Показать плеер'
      toggle.setAttribute('aria-expanded', 'false')
      toggle.setAttribute('aria-label', toggle.textContent + ' · ' + title)
      toggle.onclick = () => {
        const player = figure.querySelector('iframe')
        if (player) {
          player.remove()
        } else {
          const frame = document.createElement('iframe')
          frame.title = title
          frame.allow = 'encrypted-media; picture-in-picture; fullscreen'
          frame.referrerPolicy = 'strict-origin-when-cross-origin'
          frame.src = 'https://www.youtube-nocookie.com/embed/' + key + '?hl=ru&rel=0'
          figure.append(frame)
        }
        toggle.textContent = player ? 'Показать плеер' : 'Закрыть плеер'
        toggle.setAttribute('aria-expanded', String(!player))
        toggle.setAttribute('aria-label', toggle.textContent + ' · ' + title)
      }
      figure.append(toggle)
    }
    section.append(figure)
  }
  after.after(section)
}

// Colour the source without changing its text. Line numbers are CSS counters
// so selecting or copying the code never includes the gutter.
function rustLines(source) {
  const patterns = [
    /(?<comment>\/\/.*)/,
    /(?<string>b?"(?:\\.|[^"\\])*"|b?'(?:\\.|[^'\\])')/,
    /(?<keyword>\b(?:as|async|await|break|const|continue|crate|dyn|else|enum|false|fn|for|if|impl|in|let|loop|match|mod|move|mut|pub|ref|return|self|static|struct|super|trait|true|type|unsafe|use|where|while)\b)/,
    /(?<type>\b(?:[A-Z]\w*|[iu](?:8|16|32|64|128|size)|f32|f64|str|char|bool)\b)/,
    /(?<call>\b[a-z_]\w*(?:!|(?=\()))/,
    /(?<number>\b\d[\d_]*(?:\.\d+)?(?:e[+-]?\d+)?(?:[fiu]\d+)?\b)/,
    /[&<>]/,
  ]
  const tokens = new RegExp(patterns.map((pattern) => pattern.source).join('|'), 'g')
  const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  return source.split(/(?<=\n)/).map((line) => {
    const html = line.replace(tokens, (text, ...args) => {
      const groups = args.at(-1)
      const kind = Object.keys(groups).find((key) => groups[key] !== undefined)
      return kind ? '<span class="rs-' + kind + '">' + escape(text) + '</span>' : escape(text)
    })
    return '<span class="rs-line">' + html + '</span>'
  }).join('')
}

function showRust(after, path, prefix, reading) {
  if (typeof rustSources === 'undefined') return
  const directory = path.slice(0, path.lastIndexOf('/'))
  const entry = path.slice(directory.length + 1)
  const files = rustSources[directory]
  if (!files?.[entry]) return
  const names = entry === 'main.rs' ? Object.keys(files) : [entry]
  const first = files['lib.rs'] ? 'lib.rs' : entry
  const root = document.createElement('section')
  root.className = 'rust-view'
  root.setAttribute('aria-label', 'Реализация на Rust')
  root.innerHTML = `<h3>Реализация на Rust</h3>
    <div class="rs-box">
      <div class="rs-bar">
        <div class="rs-files" role="group" aria-label="Файлы урока"></div>
        <button type="button" class="rs-copy" aria-live="polite">Копировать</button>
      </div>
      <pre tabindex="0"><code></code></pre>
      <div class="rs-tools"><a target="_blank" rel="noopener">Открыть файл ↗</a></div>
    </div>`
  after.after(root)
  const code = root.querySelector('code')
  const pre = root.querySelector('pre')
  const copy = root.querySelector('.rs-copy')
  const link = root.querySelector('a')
  if (reading) {
    const note = document.createElement('div')
    note.className = 'rs-note'
    note.innerHTML = `<p>${courseUI.esc(reading.why)}</p>
      <button type="button" class="rs-anchor">Показать в ${courseUI.esc(reading.file)} · строка ${reading.line}</button>`
    root.querySelector('h3').after(note)
    note.querySelector('.rs-anchor').onclick = () => {
      select(reading.file)
      const jumps = root.querySelector('select')
      jumps.selectedIndex = jumps.length - 1
      jumps.onchange()
      pre.focus({ preventScroll: true })
      pre.scrollIntoView({ block: 'nearest' })
    }
    const test = document.createElement('div')
    test.className = 'rs-note'
    test.innerHTML = `<p><b>Проверь себя.</b> ${courseUI.esc(reading.question)}</p>
      <button type="button" aria-expanded="false">Проверить рассуждение</button><div role="status"></div>`
    const toggle = test.querySelector('button')
    toggle.onclick = () => {
      const open = toggle.getAttribute('aria-expanded') === 'false'
      toggle.setAttribute('aria-expanded', String(open))
      toggle.textContent = open ? 'Скрыть ответ' : 'Проверить рассуждение'
      test.querySelector('[role=status]').textContent = open ? reading.answer : ''
    }
    root.append(test)
  }
  let current
  function select(name) {
    current = name
    const source = files[name]
    for (const button of root.querySelectorAll('.rs-files button'))
      button.setAttribute('aria-pressed', String(button.value === name))
    link.href = prefix + directory + '/' + name
    copy.textContent = 'Копировать'
    pre.setAttribute('aria-label', 'Rust · ' + name)
    code.innerHTML = rustLines(source)
    pre.scrollTop = 0
    root.querySelector('select')?.remove()
    const jumps = document.createElement('select')
    jumps.setAttribute('aria-label', 'Перейти к функции')
    jumps.add(new Option('Начало файла', '0'))
    let mainIndex = 0
    source.split('\n').forEach((line, index) => {
      const match = line.match(/^\s*(?:pub(?:\(\w+\))?\s+)?(?:const\s+|async\s+)?fn\s+(\w+)/)
      if (!match) return
      if (match[1] === 'main') mainIndex = jumps.length
      jumps.add(new Option(match[1] + '() · ' + (index + 1), index))
    })
    if (name === reading?.file) {
      jumps.add(new Option('Строка из разбора · ' + reading.line, reading.line - 1))
    }
    if (jumps.length > 1) {
      link.before(jumps)
      const jump = () => {
        const line = code.children[jumps.value]
        code.querySelector('.rs-selected')?.classList.remove('rs-selected')
        if (jumps.selectedIndex) line.classList.add('rs-selected')
        const context = jumps.selectedIndex && jumps.selectedIndex === jumps.length - 1 && name === reading?.file
        pre.scrollTop = line.offsetTop - code.firstElementChild.offsetTop - (context ? pre.clientHeight / 4 : 0)
      }
      jumps.onchange = jump
      // Start long files at executable code, not pages of imports and constants.
      const start = mainIndex || 1
      if (Number(jumps.options[start].value) > 10) {
        jumps.selectedIndex = start
        jump()
      }
    }
  }
  for (const name of [first, ...names.filter((n) => n !== first)]) {
    const button = document.createElement('button')
    button.type = 'button'
    button.value = name
    button.textContent = name
    button.onclick = () => select(name)
    root.querySelector('.rs-files').append(button)
  }
  copy.onclick = async () => {
    const name = current
    try {
      await navigator.clipboard.writeText(files[name])
      if (name === current) copy.textContent = 'Скопировано'
    } catch {
      if (name !== current) return
      const range = document.createRange()
      range.selectNodeContents(code)
      const selection = window.getSelection()
      selection.removeAllRanges()
      selection.addRange(range)
      copy.textContent = 'Код выделен'
    }
  }
  select(first)
}

function prerequisiteLinks(block) {
  const links = new Map()
  for (const a of block.querySelectorAll(':scope > p a, .source > a')) {
    const title = a.parentElement.querySelector('summary')?.textContent.trim() || a.textContent.trim()
    const link = document.createElement('a')
    link.href = a.getAttribute('href')
    link.textContent = title
    links.set(link.href, link)
  }
  const heading = document.createElement('h2')
  heading.textContent = 'Предыдущие уроки'
  const list = document.createElement('div')
  list.className = 'related-links'
  list.append(
    ...[...links.values()].sort((a, b) => a.textContent.localeCompare(b.textContent, 'ru', { numeric: true })),
  )
  block.replaceChildren(heading, list)
  if (!links.size) block.remove()
}

// A catalog can stay open while another tab saves a bookmark or finishes
// a lesson. Bind listeners to the current view, including history restores.
const watchCourseStorage = (() => {
  const active = new Map()
  return (key, node, refresh) => {
    active.get(key)?.abort()
    const controller = new AbortController()
    active.set(key, controller)
    const options = { signal: controller.signal }
    function update() {
      if (node.isConnected) refresh()
      else controller.abort()
    }
    window.addEventListener('storage', event => {
      if (event.key === key || event.key === null) update()
    }, options)
    window.addEventListener('pageshow', event => {
      if (event.persisted) update()
    }, options)
  }
})()

// Completion is a learner's decision. Visiting a lesson or opening its
// solution does not mark it as learned.
const lessonProgress = (() => {
  const key = 'ml-learn:completed:1'
  function read() {
    try {
      const ids = JSON.parse(localStorage.getItem(key))
      if (Array.isArray(ids)) return new Set(ids.filter(id => id < 900 && courseTerms.topics.has(id)))
    } catch {
      // Local storage may be unavailable for file URLs.
    }
    return new Set()
  }
  function attach(root, id) {
    const end = root.querySelector('.onward, :scope > nav:last-child')
    if (!end || id >= 900) return
    const row = document.createElement('div')
    row.className = 'lesson-completion'
    row.innerHTML = `<label><input type="checkbox"> Урок пройден</label><span role="status"></span>`
    const box = row.querySelector('input')
    const status = row.querySelector('span')
    box.checked = read().has(id)
    box.onchange = () => {
      const ids = read()
      if (box.checked) ids.add(id)
      else ids.delete(id)
      try {
        localStorage.setItem(key, JSON.stringify([...ids]))
        status.textContent = `Пройдено: ${ids.size} из 366`
      } catch {
        box.checked = !box.checked
        status.textContent = 'Не удалось сохранить отметку в браузере.'
      }
    }
    end.before(row)
    watchCourseStorage(key, row, () => {
      box.checked = read().has(id)
      status.textContent = ''
    })
  }
  function catalog(search, redraw, sections, destination) {
    const row = document.createElement('div')
    row.className = 'lesson-completion'
    row.innerHTML = `<span></span><a class="first-unfinished" hidden></a><label><input type="checkbox"> Только непройденные</label>`
    search.before(row)
    const box = row.querySelector('input')
    const next = row.querySelector('a')
    const route = sections.flat().filter(id => id < 900)
    const options = [...search.querySelectorAll('option')].slice(1)
    const titles = options.map(option => option.textContent)
    let ids
    function refresh() {
      ids = read()
      const missing = route.find(id => !ids.has(id))
      row.querySelector('span').textContent = missing === undefined
        ? `Курс пройден · ${route.length} из ${route.length}`
        : `Пройдено: ${ids.size} из ${route.length}`
      next.hidden = !ids.size || missing === undefined
      if (!next.hidden) {
        next.href = destination(missing)
        next.textContent = `Первый непройденный · ${String(missing).padStart(3, '0')} →`
      }
      sections.forEach((section, index) => {
        const completed = section.filter(id => ids.has(id)).length
        const suffix = completed ? ` · ${completed} из ${section.length}` : ''
        options[index].textContent = titles[index] + suffix
      })
    }
    refresh()
    box.onchange = redraw
    watchCourseStorage(key, row, () => {
      // Another tab may update the list while the reader is far below the search bar.
      const links = [...document.querySelectorAll('.grid a, .links a')].filter(link => link.offsetHeight)
      const focus = links.indexOf(document.activeElement)
      const index = focus >= 0 ? focus : links.findIndex(link => link.getBoundingClientRect().top >= 0)
      const anchor = links[index]
      const top = anchor?.getBoundingClientRect().top
      refresh()
      redraw(false)
      if (!anchor) return
      const visible = [...document.querySelectorAll('.grid a, .links a')].filter(link => link.offsetHeight)
      const target = visible.find(link => link.href === anchor.href) ?? visible[Math.min(index, visible.length - 1)]
      if (target && scrollY > 0) window.scrollBy(0, target.getBoundingClientRect().top - top)
      if (focus >= 0) (target ?? box).focus({ preventScroll: !!target })
    })
    function empty(query, section) {
      if (box.checked) {
        if (section !== '' && sections[section]?.every(id => id >= 900))
          return 'Дополнительные опыты не входят в прогресс курса. Сними отметку «Только непройденные», чтобы их увидеть.'
        if (!query.trim() && (section === '' ? route : sections[section]).every(id => ids.has(id)))
          return `${section === '' ? 'Все уроки курса' : 'Все уроки раздела'} пройдены. Сними отметку «Только непройденные», чтобы повторить материал.`
        return 'Среди непройденных уроков совпадений нет. Измени запрос или сними отметку «Только непройденные».'
      }
      return 'Совпадений нет. Попробуй номер урока или выбери все разделы.'
    }
    return { box, done: id => ids.has(id), empty }
  }
  return { attach, catalog }
})()

// A bookmark names a part of the lesson, not a pixel offset. Reflow, a new
// screen width and edits to earlier paragraphs must not move the destination.
const lessonReading = (() => {
  const storageKey = 'ml-learn:bookmark:1'
  function saved() {
    try {
      const mark = JSON.parse(localStorage.getItem(storageKey))
      if (courseTerms.topics.has(mark?.id) && /^[a-z0-9-]+$/.test(mark.part) && typeof mark.label === 'string')
        return mark
    } catch {
      // Some browsers disable storage when the course is opened from disk.
    }
  }
  function resume(before, destination) {
    function refresh() {
      before.parentElement.querySelector('.resume-lesson')?.remove()
      showBookmark(before, destination)
    }
    watchCourseStorage(storageKey, before, refresh)
    refresh()
  }
  function showBookmark(before, destination) {
    const mark = saved()
    if (!mark) return
    let url = destination(mark.id, mark.lab)
    if (!url) return
    // Only the route inside the current lesson may come from local storage.
    if (mark.lab && /^(architecture|story|compare|debug|figure|guide)\/\d+\/v?-?\d+(\.\d+)?$/.test(mark.route))
      url = url.replace(/\/guide\/0\/0$/, '/' + mark.route)
    const row = document.createElement('div')
    row.className = 'resume-lesson'
    const link = document.createElement('a')
    // Both readers already understand links to the interactive plot. Reuse
    // its validation of slider ranges, discrete values and dependent controls.
    if (mark.part === 'model' && /^[0-9.,-]{1,48}$/.test(mark.settings)) {
      link.href = url.split('#')[0] + `#${mark.id}/guide/0/0/plot/${mark.settings}`
    } else if (mark.part === 'correlation' && /^\d+,\d+$/.test(mark.pair)) {
      link.href = url.split('#')[0] + `#${mark.id}/debug/0/2/pair/${mark.pair}`
    } else link.href = url + (mark.lab ? '/part/' : '#part-') + mark.part
    link.textContent = `Продолжить · ${String(mark.id).padStart(3, '0')} ${courseTerms.topics.get(mark.id)[1]} · ${mark.label}`
    const clear = document.createElement('button')
    clear.type = 'button'
    clear.textContent = 'Убрать'
    clear.setAttribute('aria-label', 'Убрать закладку')
    clear.onclick = () => {
      try {
        localStorage.removeItem(storageKey)
      } catch {
        clear.textContent = 'Не удалось убрать'
        return
      }
      row.remove()
      document.querySelector('#search')?.focus()
    }
    row.append(link, clear)
    const progress = before.parentElement.querySelector('.lesson-completion')
    ;(progress || before).before(row)
  }
  // Resolve again after repainting an experiment or changing a training step.
  function parts(root) {
    const items = []
    function add(el, key, title, group = '') {
      if (el) items.push({ el, key, title, group })
    }
    add(root.querySelector('h1'), 'start', 'Начало урока')
    add(root.querySelector('[data-predict]'), 'predict', 'Прогноз')
    add(root.querySelector('.walk, .reading-step'), 'inputs', 'Исходные данные')
    root.querySelectorAll('.step-reason').forEach((el, j) =>
      add(el.closest('li, .reading-step'), 'step-' + (j + 1), `Расчёт · шаг ${j + 1}`),
    )
    for (const [selector, key, title] of [
      ['.gb-recap', 'recap', 'Коротко о главном'],
      ['[data-transfer]', 'practice', 'Самостоятельная задача'],
      ['[data-project]', 'project', 'Практика раздела'],
      ['.rust-view', 'rust', 'Код на Rust'],
      ['.atlas', 'model', 'Изменить параметры'],
      ['.second-case', 'example', 'Другой пример'],
      ['.lesson-videos', 'videos', 'Видео по теме'],
      ['.viz-legacy, .chapter.figure', 'figure', 'Схема'],
      ['.chapter.compare', 'compare', 'Сравнить расчёты'],
      ['.chapter.story', 'story', 'Сквозной пример'],
      ['.chapter.debug', 'debug', 'Найти ошибку'],
      ['[data-correlations]', 'correlation', 'Корреляции · пара величин'],
      ['.chapter.architecture, .experiment:has(.layers)', 'layers', 'Архитектура'],
      ['.notation, .chapter.reference', 'terms', 'Обозначения'],
      ['.gb-reading', 'sources', 'Источники'],
      ['.lesson-completion, .onward, :scope > nav:last-child', 'end', 'Завершить урок'],
    ]) add(root.querySelector(selector), key, title)
    for (const stage of root.querySelectorAll('.ds-stage[data-part-title]'))
      add(stage, 'layer-step-' + stage.dataset.step, stage.dataset.partTitle, 'Архитектура')
    for (const step of root.querySelectorAll('.story-content [data-step]'))
      add(step, 'story-' + step.dataset.step, `Пример · шаг ${step.dataset.step}`, 'Сквозной пример')
    for (const key of ['compare', 'debug']) {
      const chapter = root.querySelector(`.chapter.${key}`)
      if (!chapter) continue
      const label = key === 'compare' ? 'Сравнение' : 'Практика'
      add(chapter.querySelector('.worked'), key + '-solution', label + ' · расчёт', label)
      add(chapter.querySelector('.worked .result'), key + '-result', label + ' · итог', label)
    }
    return items.sort((a, b) => a.el.compareDocumentPosition(b.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1)
  }
  function bookmarkRoute(el) {
    const chapter = el.closest('[data-chapter]')
    if (!chapter) return
    const mode = chapter.dataset.chapter
    if (mode === 'architecture') {
      const stage = el.matches('[data-step]') ? el : chapter.querySelector('.ds-home')
      const step = stage.dataset.step === 'weights' ? 4 : stage.dataset.step
      return `${mode}/${step}/${stage.dataset.state}`
    }
    return `${mode}/${chapter.dataset.at}/${chapter.dataset.variant}`
  }
  function jump(root, key) {
    const target = parts(root).find((item) => item.key === key)?.el
    if (!target) return false
    target.tabIndex = -1
    target.focus({ preventScroll: true })
    if (key === 'start') window.scrollTo(0, 0)
    else target.scrollIntoView()
    return true
  }
  function index(root, id) {
    lessonProgress.attach(root, id)
    const lab = root.classList.contains('reader')
    const bar = document.createElement('div')
    bar.className = 'lesson-jumps'
    bar.setAttribute('role', 'navigation')
    bar.setAttribute('aria-label', 'Навигация по уроку')
    bar.innerHTML = `<select aria-label="Перейти к части урока"><option value="">В этом уроке</option></select>
      <button type="button" class="save-place" title="Запомнить текущую часть урока">Закладка</button>
      <button type="button" class="to-top" aria-label="К началу урока">↑</button>
      <span role="status"></span>`
    const select = bar.querySelector('select')
    let group
    for (const { key, title, group: label } of parts(root)) {
      if (!label) group = null
      else if (group?.label !== label) {
        group = document.createElement('optgroup')
        group.label = label
        select.append(group)
      }
      ;(group || select).append(new Option(title, key))
    }
    select.onchange = () => {
      jump(root, select.value)
      select.value = ''
    }
    bar.querySelector('.to-top').onclick = () => jump(root, 'start')
    const status = bar.querySelector('[role=status]')
    let timer
    bar.querySelector('.save-place').onclick = () => {
      // A section whose heading is already above the viewport is still
      // current until the next section reaches the reading line.
      const line = Math.min(innerHeight / 3, 150)
      const all = parts(root)
      const current = all.findLast(({ el }) => el.getBoundingClientRect().top <= line) || all[0]
      try {
        const route = lab ? bookmarkRoute(current.el) : undefined
        const { settings, pair } = current.el.dataset
        localStorage.setItem(storageKey, JSON.stringify({ id, lab, part: current.key, label: current.title, route, settings, pair }))
        status.textContent = `Закладка в оглавлении · ${current.title}`
      } catch {
        status.textContent = 'Браузер не разрешил сохранить закладку.'
      }
      clearTimeout(timer)
      timer = setTimeout(() => { status.textContent = '' }, 4000)
    }
    const opening = root.querySelector('.topic-start') || root.querySelector('h1')
    opening.after(bar)
  }
  return { index, jump, resume }
})()

function setupReading(main, id, walk, cards, steps) {
  main.classList.add('book')
  function setAnchor(selector, anchor) {
    const node = main.querySelector(selector)
    if (node) node.id = anchor
  }
  if ([1, 10, 11, 167].includes(id)) {
    const demo = document.createElement('section')
    demo.className = 'matrix-demo'
    const title = document.createElement('h2')
    title.textContent =
      id === 1
        ? 'Сколько стоит вся корзина?'
        : id === 11
          ? 'Какие числа определяют одну ячейку?'
          : id === 10
            ? 'Почему из трёх строк получаются три числа?'
            : 'Как из признаков позиции получить запрос?'
    const note = document.createElement('p')
    note.textContent =
      id === 1
        ? 'В первой строке указаны штуки, во второй — монеты за штуку. Выбери яблоки или груши и проследи, как их стоимость входит в сумму.'
        : `Выбери число в ${id === 11 ? 'матрице C' : 'столбце y'}. Найди строку и столбец с теми же индексами. Индексы начинаются с нуля.`
    const view = document.createElement('div')
    demo.append(title, note, view)
    function update() {
      if (view.children.length && !location.hash.startsWith('#cell-') && location.hash) return
      const selected = Number(location.hash.match(/^#cell-(\d+)$/)?.[1]) || 0
      const n = id === 11 ? 3 : 1
      const opts = { link: (r, c) => '#cell-' + (r * n + c) }
      const k = selected < (id === 1 ? 2 : 3 * n) ? selected : 0
      const focus = view.contains(document.activeElement)
      view.innerHTML =
        id === 1 ? courseMath.pairs(k, { route: (j) => '#cell-' + j }) : courseMath.sample(id, k, opts)
      const active = view.querySelectorAll('a')[k]
      active.setAttribute('aria-current', 'true')
      if (focus) active.focus({ preventScroll: true })
    }
    update()
    window.addEventListener('hashchange', update)
    const ol = document.createElement('ol')
    ol.className = 'guide'
    ol.append(...steps)
    walk.replaceChildren(demo, ol)
    demo.id = 'inputs'
  } else {
    for (const [j, card] of cards.entries()) {
      const heading = card.querySelector('h2')
      card.parentNode.id = 'stage-' + j
      if (card.querySelector('small').textContent === heading.textContent) card.querySelector('small').remove()
    }
  }
  setAnchor('.second-case', 'example')
  setAnchor('.viz-legacy', 'figure')
  setAnchor('.notation', 'terms')
  setAnchor('.experiment', 'model')
  setAnchor('.history', 'previous')
}

if (typeof document !== 'undefined' && !document.querySelector('#app')) {
  const visualsRoot = new URL('../', document.currentScript.src)
  const find = (selector) => document.querySelector(selector)
  const currentId = Number(location.pathname.match(/\/l(\d{3})-/)?.[1])
  const title = find('main > h1')
  if (title && currentId) title.innerHTML = courseTerms.heading(currentId, title.textContent)
  for (const h2 of document.querySelectorAll('.group > h2')) {
    const number = h2.textContent.split(' / ')[0]
    h2.dataset.alias = courseTerms.sectionAliases[+number - 1]
    h2.innerHTML = `${number} / ${courseTerms.section(+number - 1, h2.textContent)}`
  }
  for (const link of document.querySelectorAll('.links a')) {
    const num = link.querySelector('b')
    if (!num) continue
    const label = document.createElement('span')
    const original = link.lastChild.textContent.trim()
    label.innerHTML = courseTerms.heading(+num.textContent, original)
    link.dataset.title = courseTerms.topics.get(+num.textContent)[0]
    link.replaceChildren(num, label)
  }
  const search = find('#search')
  if (search) {
    const lab = document.createElement('a')
    lab.href = new URL('lab/index.html', visualsRoot)
    lab.textContent = 'Интерактивная лаборатория →'
    const reading = document.createElement('a')
    reading.href = new URL('lab/library.html', visualsRoot)
    reading.textContent = 'Источники по урокам →'
    const shortcuts = document.createElement('div')
    shortcuts.className = 'catalog-shortcuts'
    shortcuts.append(lab, reading)
    find('main > h1 + p').after(shortcuts)
    lessonReading.resume(search.closest('.course-search'), (id, inLab) =>
      inLab ? lab.href + `#${id}/guide/0/0` :
        find(`.links a[href*="/l${String(id).padStart(3, '0')}-"]`)?.href,
    )
    // VS Code передаёт путь активного файла относительно корня проекта.
    const path = new URLSearchParams(location.search).get('lesson') || ''
    const folder = path.replaceAll('\\', '/').split('/')[0]
    const lesson = [...document.querySelectorAll('.links a')].find(
      (link) => link.getAttribute('href') === '../../' + folder + '/visual.html',
    )
    if (lesson) location.replace(lesson.href)

    const select = find('.course-search select')
    const groups = Array.from(document.querySelectorAll('.group'), (group, j) => {
      const heading = group.querySelector('h2')
      select.add(new Option(heading.textContent, String(j)))
      const links = Array.from(group.querySelectorAll('.links a'), (link) => {
        const id = Number(link.querySelector('b').textContent)
        const text = courseTerms.searchIndex(id, [
          heading.textContent, heading.dataset.alias, link.textContent, link.dataset.title,
        ])
        return { link, id, text }
      })
      return { group, links }
    })
    const reset = find('.course-search button')
    const linksById = new Map(groups.flatMap(group => group.links.map(({ id, link }) => [id, link])))
    const progress = lessonProgress.catalog(search.closest('.course-search'), filterLessons,
      groups.map(group => group.links.map(({ id }) => id)), id => linksById.get(id).href)
    function filterLessons() {
      const hit = courseTerms.filter(search.value)
      let matches = 0
      groups.forEach(({ group, links }, j) => {
        const before = matches
        for (const { link, id, text } of links) {
          const done = progress.done(id)
          link.classList.toggle('completed', done)
          link.hidden = (progress.box.checked && done) || (select.value !== '' && j !== Number(select.value)) || !hit(id, text)
          if (!link.hidden) matches++
        }
        group.hidden = before === matches
      })
      find('.course-search [role=status]').textContent = `Найдено: ${matches}`
      find('#noresults').hidden = matches !== 0
      if (!matches) find('#noresults').textContent = progress.empty(search.value, select.value)
      reset.disabled = !search.value && !select.value && !progress.box.checked
    }
    search.addEventListener('input', filterLessons)
    select.addEventListener('change', filterLessons)
    reset.addEventListener('click', () => {
      search.value = select.value = ''
      progress.box.checked = false
      filterLessons()
      search.focus()
    })
    search.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' && !event.isComposing) find('.links a:not([hidden])')?.click()
    })
    filterLessons()
  }
  const historyBlock = find('main > .history')
  if (historyBlock) prerequisiteLinks(historyBlock)
  for (const example of document.querySelectorAll('main > .example')) {
    const id = currentId
    for (const dt of example.querySelectorAll('.notation dt')) {
      dt.innerHTML = courseTerms.notation(dt.textContent, id)
    }
    const walk = example.querySelector('.walk')
    const cards = [...walk.querySelectorAll('.stage')]
    const steps = [...walk.querySelectorAll('.guide li')]
    // Group by stage in reading order. Keep the existing figures and captions.
    const explained = new Set()
    const groups = cards.map((card) => {
      const section = document.createElement('section')
      section.className = 'reading-stage'
      const list = document.createElement('ol')
      list.className = 'guide'
      section.append(card, list)
      return section
    })
    for (const [j, step] of steps.entries()) {
      // The generated data groups all arithmetic with the initial board.
      // Reading order follows the operation, then the prediction, then the answer.
      const n = j === 0 ? 0 : j === steps.length - 1 ? 2 : 1
      courseTerms.decorate(step, id, cards[n], explained)
      step.id = 'step-' + (j + 1)
      groups[n].querySelector('ol').append(step)
    }
    walk.replaceChildren(...groups)
    example.querySelector('.tools')?.remove()
    const glossary = example.querySelector('.notation')
    if (glossary) {
      const heading = glossary.querySelector('summary')
      heading.outerHTML = '<h2>Как читать обозначения</h2>'
      const section = document.createElement('section')
      section.className = 'notation'
      section.append(...glossary.childNodes)
      glossary.remove()
      example.append(section)
    }
    example.querySelector('aside').insertAdjacentHTML('afterend', secondExample(id))
    const figure = document.createElement('section')
    figure.className = 'viz-legacy'
    example.querySelector('.second-case').after(figure)
    setupReading(find('main'), id, walk, cards, steps)
  }
  for (const fold of [...document.querySelectorAll('details')].reverse()) {
    const section = document.createElement('section')
    section.className = fold.className || 'history-map'
    const heading = document.createElement('h3')
    const summary = fold.querySelector('summary')
    heading.textContent = summary.textContent
    summary.replaceWith(heading)
    section.append(...fold.childNodes)
    fold.replaceWith(section)
  }
  if (currentId) {
    courseMath.decorate(find('main'))
    const sources = document.createElement('script')
    sources.async = false
    sources.src = new URL('rust-sources.js', visualsRoot)
    document.head.append(sources)

    const videos = document.createElement('script')
    videos.src = new URL('videos.js', visualsRoot)
    videos.onload = () => showVideos(find('main > .example .second-case'), currentId)
    document.head.append(videos)
    const lab = new URL('lab/', visualsRoot)
    const components = new URL('components/', visualsRoot)
    for (const name of ['figures', 'atlas', 'plates', 'guidebook']) {
      const style = document.createElement('link')
      style.rel = 'stylesheet'
      style.href = new URL(name + '.css', components)
      document.head.append(style)
    }
    for (const name of [
      'lab/questions',
      'lab/map',
      'lab/experiments',
      'lab/sources',
      'components/figures',
      'components/atlas',
      'components/plates',
      'lab/examples',
      'components/worked',
      'lab/readings',
      'lab/notes',
      'lab/transfer',
      'lab/practice',
      'lab/projects',
      'components/workshop',
      'components/prediction',
      'components/guidebook',
    ]) {
      const script = document.createElement('script')
      script.async = false
      script.src = new URL(name + '.js', visualsRoot)
      if (name === 'lab/map')
        script.onload = () => {
          const lesson = inventory.course[currentId]
          showRust(find('main > .example aside'), lesson.path, '../', lesson.rustReading)
        }
      if (name === 'lab/questions')
        script.onload = () => {
          if (find('.matrix-demo')) return
          const introduction = document.createElement('div')
          introduction.className = 'reading-open task'
          const question = document.createElement('h2')
          question.textContent = prompts[currentId].question
          introduction.append(question)
          find('.walk').before(introduction)
        }
      if (name === 'components/guidebook')
        script.onload = () => {
          figures.attach(find('.viz-legacy'), currentId, new URL('index.html', lab).href)
          const items = [...document.querySelectorAll('main > .example .guide li')]
          items.forEach((item, j) =>
            item.insertAdjacentHTML('beforeend', progression.render(currentId, j, items.length - 1)),
          )
          find('main > .example .case-work').insertAdjacentHTML('afterend', workedExamples.draw(currentId))
          find('main > .example .viz-legacy').insertAdjacentHTML(
            'afterend',
            traces.lesson(currentId) + dependence.render(currentId),
          )
          const example = find('main > .example')
          example.querySelector('.walk').insertAdjacentHTML('beforebegin', guidebook.intro(currentId))
          example.querySelector('aside').insertAdjacentHTML('afterend', guidebook.recap(currentId))
          example.querySelector('.second-case').insertAdjacentHTML('beforebegin', guidebook.model(currentId))
          example.insertAdjacentHTML('beforeend', guidebook.references(currentId, lab.href))
          courseMath.decorate(example)
          lessonReading.index(find('main'), currentId)
          if (location.hash.startsWith('#part-')) lessonReading.jump(find('main'), location.hash.slice(6))
          else if (dependence.selection(currentId).length) lessonReading.jump(find('main'), 'correlation')
          else if (atlas.read(currentId).length) example.querySelector('.atlas').scrollIntoView()
        }
      document.head.append(script)
    }

    const link = document.createElement('a')
    link.href = new URL(
      'lab/index.html#' + currentId + (currentId === 264 ? '/story/0/145' : '/compare/0/1'),
      visualsRoot,
    )
    link.textContent =
      currentId === 264 ? 'Сверить численный макет · позиция 3 →' : 'Изменить данные и сравнить расчёты →'
    find('main > .example .second-case')?.append(link)
  }
  const score = find('#score')
  if (score) {
    score.oninput = () => {
      const weight = 1 / (1 + Math.exp(-Number(score.value)))
      find('.split i').style.width = 100 * (1 - weight) + '%'
      find('#detail').textContent =
        'Оценка ' +
        score.value +
        ' → веса [' +
        (1 - weight).toFixed(3) +
        ', ' +
        weight.toFixed(3) +
        '] → контекст [' +
        (2 * (1 - weight)).toFixed(3) +
        ', ' +
        (4 * weight).toFixed(3) +
        ']'
    }
    score.oninput()
  }
  const layers = document.querySelectorAll('.layers button')
  for (const layer of layers) {
    layer.onclick = () => {
      for (const candidate of layers) candidate.setAttribute('aria-pressed', String(layer === candidate))
      find('#detail').textContent = layer.dataset.info
    }
  }
  if (layers.length) layers[20].click()

  // Keep the generated lesson and its original layer selector intact.
  if (layers.length && location.pathname.includes('/l264-60-trace-deepseek-v41-flash/')) {
    const lab = new URL('lab/index.html', visualsRoot)
    const nav = document.createElement('nav')
    nav.setAttribute('aria-label', 'Полная архитектура DeepSeek')
    nav.style.marginBlock = '16px'
    const overview = document.createElement('a')
    overview.href = lab.href + '#264/architecture/0/25'
    overview.textContent = 'Полная архитектура · от запроса до ответа →'
    nav.append(overview)
    const block = document.createElement('a')
    function showBlock(index) {
      block.href = lab.href + '#264/architecture/4/' + index
      block.textContent = 'Разобрать слой ' + index + ' изнутри →'
    }
    layers.forEach((layer, index) => {
      if (layer.getAttribute('aria-pressed') === 'true') showBlock(index)
      layer.addEventListener('click', () => showBlock(index))
    })
    find('#detail').after(block)
    find('main > .experiment').before(nav)
  }
}
