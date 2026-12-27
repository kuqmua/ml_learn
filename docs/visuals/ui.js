'use strict'
// The two visual readers share this vocabulary through ui.js, including the
// Rust preview which serves only index.html, style.css and this script.
// Each row identifies a concept, not a translation of the lesson's question.
const courseTerms = (() => {
  const topics = new Map()
  for (const row of `
1 Скалярное произведение|dot product
2 Манхэттенская норма|Manhattan norm, L1
3 Евклидова норма|Euclidean norm, L2
4 Квадрат расстояния|squared distance
5 Евклидово расстояние|Euclidean distance
6 Косинусное сходство|cosine similarity
7 Сравнение векторов|vector comparison
8 Построчное хранение|row-major order
9 Транспонирование|transpose
10 Умножение матрицы на вектор|matrix-vector product
11 Произведение матриц|matrix product
12 Метод исключения|elimination
13 Транспонирование и умножение|transpose and multiply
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
147 Байтовая кодировка Юникода|Unicode Transformation Format, UTF-8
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
264 Архитектура модели|model architecture
265 Ограничение общей нормы градиента|global gradient norm clipping
266 Независимое затухание весов|decoupled weight decay, AdamW
267 Неравномерный доступ к памяти|non-uniform memory access, NUMA
268 Объединение ядер|CUDA kernel fusion
269 Пересечение списков документов|postings list intersection
270 Дерево слияния с журнальной структурой|log-structured merge-tree, LSM-tree
271 Поиск по инвертированным спискам|inverted file index, IVF-Flat
272 Иерархический граф близости|hierarchical navigable small world, HNSW
273 Пакетный поиск ближайших соседей|batched nearest neighbor search
274 Актор и критик|actor-critic
275 Остаточный поток|residual stream
276 Разреженный автоэнкодер|sparse autoencoder, SAE
277 Нормализация оценок по блокам|online softmax, FlashAttention
278 Оценка продолжений|completion scoring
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
901 Ближайший сосед|nearest neighbor
902 Прогноз по большинству|majority baseline
903 Базовая линейная модель|linear baseline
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
    [264, ['Учебный прямой проход DeepSeek', 'DeepSeek toy forward']],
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
  const english = (en) => `<em class="term-en" lang="en">(${escape(en)})</em>`
  const pair = (ru, en) => `${escape(ru)} ${english(en)}`
  const topic = (i) => pair(...topics.get(i))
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
  function section(j, title) {
    const ru = title.replace('Transformer и зрение', 'Трансформер и компьютерное зрение')
    return sections[j] ? pair(ru, sections[j]) : escape(ru)
  }

  // A descriptive course title remains the anchor. When the original is only
  // an English name (ReLU, SFT …), the concept itself is the heading.
  function heading(i, title) {
    if (!topics.has(i)) return escape(title)
    const [ru, en] = topics.get(i)
    const [first, second = ''] = title.split(' · ')
    const keep = [264, 273, 278, 901, 902, 903].includes(i)
    const label = keep ? title : /[а-яё]/i.test(first) ? first : /[а-яё]/i.test(second) ? second : ''
    if (!label || normalize(label) === normalize(ru) || [195, 255, 279, 281, 282, 284].includes(i)) return topic(i)
    const original = label[0].toUpperCase() + label.slice(1)
    const translated = lower(original).startsWith(lower(ru) + ' ') ? english(en) : topic(i)
    return `${escape(original)} <em class="term-topic">${translated}</em>`
  }

  // Grouped entries in notation.txt require one translation per symbol.
  function notation(label, i) {
    if (label === 'x и y') {
      if (i === 12 || i === 13) return `x, y · ${pair('Неизвестные', 'unknowns')}`
      if ([15, 17, 19, 120].includes(i)) return `x, y · ${pair('Входные числа', 'inputs')}`
      return `x · ${pair('Признак', 'feature')} · y · ${pair('Целевое значение', 'target')}`
    }
    const symbols = {
      x: [22, 24].includes(i) ? ['Параметр модели', 'model parameter'] : ['Входное число', 'input'],
      h: ['Шаг разности', 'finite difference step'],
      n: ['Размер выборки', 'sample size'],
      p: ['Вероятность', 'probability'],
      μ: ['Среднее арифметическое', 'arithmetic mean'],
    }
    if (Object.hasOwn(symbols, label)) return `${label} · ${pair(...symbols[label])}`
    if (label === 'A и B в формуле адаптера') return `A, B · ${pair('Матрицы адаптера', 'adapter matrices')}`
    if (label === 'k соседей') return `k · ${pair('Число соседей', 'number of neighbors')}`
    const key = { 'Разбиение / fold': 'fold', 'Априорная вероятность (prior)': 'prior' }[label] || label
    const names = lookup.has(lower(key)) ? [key] : key.split(/, | и /)
    const terms = names.map((k) => lookup.get(lower(k)))
    if (!terms.every(Boolean)) return escape(label)
    return terms.map((t) => pair(t.ru, t.en)).join(' · ')
  }

  // The matcher only reads prose and captions. Do not edit math, option
  // labels, source examples, identifiers, or the contents of SVG/table cells.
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
  function decorate(root, i, card = null) {
    if (!root || root.dataset.terms) return
    root.dataset.terms = '1'
    const legacy = root.matches('.guide li')
    const seen = new Set([topics.get(i)?.[1]])
    const captions = legacy
      ? '.matrix, .bars'
      : 'h2, h3, .board, .ds-circuit, .ds-inspector, .ds-stage > div:not(.ds-refs, .ds-switch), .ds-stage > section, .task > article:not(.explain), .trace, .task > .equation, .task > .scroll'
    const pending = new Map()
    const remember = (term, word) => {
      if (!seen.has(term.en) && !pending.has(term.en)) pending.set(term.en, { term, word })
    }
    const prose = legacy
      ? 'p'
      : '.task > p, .explain p, .paper > b, .task > article > p, .ds-stage > p, .ds-note, .ds-inspector p'
    for (const node of root.querySelectorAll(prose)) {
      let count = 0
      for (const text of [...node.childNodes]) {
        if (text.nodeType !== 3) continue
        const src = text.data
        const parts = []
        let offset = 0
        for (const m of src.matchAll(pattern)) {
          const word = m[0],
            term = meaning(word, i)
          if (!term || seen.has(term.en)) continue
          const at = m.index + word.length
          const tail = src.slice(at)
          const head = src.slice(0, m.index)
          if (head.lastIndexOf('(') > head.lastIndexOf(')') || head.lastIndexOf('«') > head.lastIndexOf('»'))
            continue
          if (/^\s*\([a-zа-яё][\p{L}\s,-]*\)/iu.test(tail) && !['exp', 'tanh', 'ln'].includes(term.key)) {
            seen.add(term.en)
            continue
          }
          if (
            i === 264 &&
            term.key === 'Q' &&
            /[а-яё]/i.test(word) &&
            !/^ Q/.test(tail) &&
            !/64 |угол |головы |конец /.test(head)
          )
            continue
          remember(term, word)
          // Long expansions go in the key, as do program symbols and names
          // followed by a variable. Keep e.g. Q·K and ReLU(x) intact.
          if (
            count >= 2 ||
            ['Q', 'K', 'V'].includes(term.key) ||
            common.has(term.key) ||
            !/[а-яё]/i.test(word) ||
            term.en.length > 36 ||
            /^[(-]|^\s+[A-Za-z0-9]/.test(tail) ||
            /[-=·×+*/]$/.test(head)
          )
            continue
          const addition = document.createElement('em')
          addition.className = 'term-translation'
          addition.lang = 'en'
          addition.textContent = ` (${term.en})`
          parts.push(src.slice(offset, at), addition)
          offset = at
          seen.add(term.en)
          count++
        }
        if (parts.length) text.replaceWith(...parts, src.slice(offset))
      }
    }
    // Read each text node separately so adjacent cells (e.g. TP, FP) cannot
    // turn into a single unknown word. Use only visible steps, never solutions.
    const nodes = [...root.querySelectorAll(captions)]
    if (card) nodes.push(card)
    for (const node of nodes) {
      const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT)
      for (let text = walker.nextNode(); text; text = walker.nextNode()) {
        if (!/[a-zа-яё]/i.test(text.data) || text.parentElement.closest('details,code,.term-translation,.quiz'))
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
    const item = ({ term }) => pair(term.ru, term.en)
    // Keep the most useful symbols visible, even on a narrow phone.
    const priority = ({ term, word }) => ({ Q: 0, K: 1, V: 2, KV: 3 })[term.key] ?? (/[а-яё]/i.test(word) ? 5 : 4)
    list.sort((a, b) => priority(a) - priority(b))
    const limit = legacy ? 3 : 5
    key.innerHTML = list.slice(0, limit).map(item).join(' · ')
    if (list.length > limit) {
      const more = document.createElement('details')
      more.innerHTML = `<summary>Ещё термины шага (${list.length - limit})</summary>${list.slice(limit).map(item).join(' · ')}`
      key.append(more)
    }
    const before = root.querySelector(
      ':scope > .ds-refs, :scope > .trail, :scope > .ds-controls, :scope > .challenge, :scope > .trace',
    )
    root.insertBefore(key, before)
  }
  const experiment = (i) => (focus.has(i) ? pair(...focus.get(i)) : '')
  return { topics, sections, section, heading, focus, experiment, normalize, notation, decorate, meaning }
})()

if (typeof document !== 'undefined' && !document.querySelector('#app')) {
  const find = (selector) => document.querySelector(selector)
  const currentId = Number(location.pathname.match(/\/l(\d{3})-/)?.[1])
  const title = find('main > h1')
  if (title && currentId) title.innerHTML = courseTerms.heading(currentId, title.textContent)
  for (const h2 of document.querySelectorAll('.group > h2')) {
    h2.innerHTML = courseTerms.section(parseInt(h2.textContent, 10) - 1, h2.textContent)
  }
  for (const link of document.querySelectorAll('.links a')) {
    const num = link.querySelector('b')
    if (!num) continue
    const label = document.createElement('span')
    const original = link.lastChild.textContent.trim()
    label.innerHTML = courseTerms.heading(+num.textContent, original)
    link.dataset.title = original
    link.replaceChildren(num, label)
  }
  const search = find('#search')
  if (search) {
    // VS Code передаёт путь активного файла относительно корня проекта.
    const path = new URLSearchParams(location.search).get('lesson') || ''
    const folder = path.replaceAll('\\', '/').split('/')[0]
    const lesson = [...document.querySelectorAll('.links a')].find(
      (link) => link.getAttribute('href') === '../../' + folder + '/visual.html',
    )
    if (lesson) location.replace(lesson.href)

    search.addEventListener('input', () => {
      const { normalize } = courseTerms
      const term = normalize(search.value)
      let matches = 0
      for (const group of document.querySelectorAll('.group')) {
        const sectionMatches = normalize(group.querySelector('h2').textContent).includes(term)
        const links = [...group.querySelectorAll('a')]
        for (const link of links) {
          link.hidden = !sectionMatches && !normalize(link.textContent + ' ' + link.dataset.title).includes(term)
          if (!link.hidden) matches++
        }
        group.hidden = links.every((link) => link.hidden)
      }
      find('#noresults').hidden = matches !== 0
    })
  }
  for (const example of document.querySelectorAll('.example')) {
    const summary = example.closest('.source')?.querySelector('summary')
    const id = summary ? parseInt(summary.textContent, 10) : currentId
    for (const dt of example.querySelectorAll('.notation dt')) {
      dt.innerHTML = courseTerms.notation(dt.textContent, id)
    }
    const back = example.querySelector('.back')
    const next = example.querySelector('.step')
    const all = example.querySelector('.all')
    const hint = example.querySelector('.hint')
    const cards = [...example.querySelectorAll('.stage')]
    const steps = [...example.querySelectorAll('.guide li')]
    const last = steps.length - 1
    // В режиме разбора ближайший пройденный шаг расположен сразу под текущим.
    steps.forEach((step, position) => step.style.setProperty('--order', last - position))
    let index = 0
    let overview = false
    function show() {
      const current = steps[index]
      for (const step of overview ? steps : [current]) courseTerms.decorate(step, id, cards[+step.dataset.stage])
      example.classList.toggle('guided', !overview)
      steps.forEach((step, position) => {
        step.hidden = !overview && position > index
        step.classList.toggle('active', !overview && position === index)
      })
      cards.forEach((card, position) => {
        card.hidden = !overview && position > Number(current.dataset.stage)
        card.classList.toggle('active', !overview && position === Number(current.dataset.stage))
      })
      example.querySelector('aside').hidden = !overview && index < last
      current.setAttribute('aria-current', overview ? 'false' : 'step')
      for (const step of steps) if (step !== current) step.removeAttribute('aria-current')
      next.hidden = back.hidden = overview
      back.disabled = index === 0
      all.textContent = overview ? 'По шагам' : 'Все шаги'
      next.textContent = index === last ? 'Сначала ↺' : index === last - 1 ? 'Проверить ответ' : 'Дальше →'
      hint.textContent = overview ? 'Показан весь разбор' : 'Шаг ' + (index + 1) + ' из ' + steps.length
    }
    example.querySelector('.tools').hidden = false
    next.onclick = () => {
      index = (index + 1) % steps.length
      show()
    }
    back.onclick = () => {
      index = Math.max(0, index - 1)
      show()
    }
    all.onclick = () => {
      overview = !overview
      show()
    }
    show()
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
    const lab = new URL('lab/index.html', document.currentScript.src)
    const nav = document.createElement('nav')
    nav.setAttribute('aria-label', 'Полная архитектура DeepSeek')
    nav.style.marginBlock = '16px'
    if (location.port === '8765' && ['127.0.0.1', 'localhost'].includes(location.hostname)) {
      // The Rust preview serves only the generated pages and shared assets.
      nav.textContent =
        'Полная архитектура и все 40 слоёв доступны с диска в docs/visuals/lab/index.html · урок 264.'
    } else {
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
    }
    find('main > h1').after(nav)
  }
}
