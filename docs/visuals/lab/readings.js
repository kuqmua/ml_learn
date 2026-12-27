// Identifier, canonical link (or arXiv identifier), concise reading label.
const readings = new Map(
  `
stderr https://doc.rust-lang.org/book/ch12-06-writing-to-stderr-instead-of-stdout.html The Rust Book · Разделение вывода и ошибок
time https://doc.rust-lang.org/std/time/struct.Instant.html Rust · Замеры времени
pos https://docs.rs/csv/latest/csv/struct.Position.html Rust CSV · Номер записи и номер строки
finite https://doc.rust-lang.org/std/primitive.f64.html#method.is_finite Rust · Конечность чисел
default https://serde.rs/attr-default.html Serde · Пустые и отсутствующие поля
fact 2305.14251 Min и др. · Проверка утверждений FActScore
mix 2305.10429 Xie и др. · Пропорции источников DoReMi
dmoe 2401.06066 Dai и др. · Устройство DeepSeekMoE
flash 2205.14135 Dao и др. · FlashAttention
explain 1902.10186 Jain и Wallace · Веса внимания и объяснение решений
hella 1905.07830 Zellers и др. · HellaSwag
hellac https://github.com/EleutherAI/lm-evaluation-harness/blob/main/lm_eval/tasks/hellaswag/hellaswag.yaml EleutherAI · Метрики HellaSwag
make https://github.com/karpathy/makemore Karpathy · Makemore
nano https://github.com/karpathy/nanoGPT Karpathy · nanoGPT
ll1 2302.13971 Touvron и др. · LLaMA
imatrix https://github.com/ggml-org/llama.cpp/blob/master/tools/imatrix/README.md llama.cpp · Калибровка важности
qwen 2505.09388 Qwen · Технический отчёт Qwen3
topsae 2406.04093 Gao и др. · Разреженные автоэнкодеры TopK
iris https://archive.ics.uci.edu/dataset/53/iris UCI · Iris
sms https://archive.ics.uci.edu/dataset/228/sms+spam+collection UCI · SMS Spam Collection
wine https://archive.ics.uci.edu/dataset/186/wine+quality UCI · Wine Quality
centroid https://scikit-learn.org/stable/modules/generated/sklearn.neighbors.NearestCentroid.html scikit-learn · Ближайший центр класса
mnist https://docs.pytorch.org/vision/stable/generated/torchvision.datasets.MNIST.html Torchvision · Набор MNIST
rec https://d2l.ai/chapter_recurrent-modern/lstm.html D2L · Управление памятью в GRU и LSTM
field https://distill.pub/2019/computing-receptive-fields/ Distill · Как рассчитать область видимости фильтра
batchnorm https://docs.pytorch.org/docs/2.9/generated/torch.nn.BatchNorm1d.html PyTorch · Обучение и оценка с BatchNorm
quantile https://numpy.org/doc/stable/reference/generated/numpy.quantile.html NumPy · Способы вычисления квантиля
utf8 https://www.unicode.org/versions/Unicode16.0.0/core-spec/chapter-3/ Unicode · Кодировка UTF-8, §3.9
clipvalue https://docs.pytorch.org/docs/2.9/generated/torch.nn.utils.clip_grad_value_.html PyTorch · Покомпонентное ограничение
convshape 1603.07285 Dumoulin и Visin · Размеры в свёрточных сетях
adamorig 1412.6980 Kingma и Ba · Алгоритм Adam
lr 1803.09820 Smith · Шаг, размер группы и импульс
conv2 https://docs.pytorch.org/docs/2.9/generated/torch.nn.Conv2d.html PyTorch · Ядро, шаг и дополнение
maxpool https://docs.pytorch.org/docs/2.9/generated/torch.nn.MaxPool2d.html PyTorch · Окно максимума
tiktoken https://github.com/openai/tiktoken OpenAI · Байтовый токенизатор tiktoken
corebpe https://docs.rs/tiktoken-rs/0.12.1/tiktoken_rs/struct.CoreBPE.html tiktoken-rs 0.12.1 · ID и байты токена
la https://d2l.ai/chapter_preliminaries/linear-algebra.html D2L · Линейная алгебра
norm https://numpy.org/doc/stable/reference/generated/numpy.linalg.norm.html NumPy · Нормы векторов
dist https://docs.scipy.org/doc/scipy/reference/spatial.distance.html SciPy · Расстояния
blas https://numpy.org/doc/stable/reference/generated/numpy.matmul.html NumPy · Матричное умножение
layout https://numpy.org/doc/stable/reference/arrays.ndarray.html NumPy · Размещение в памяти
calc https://d2l.ai/chapter_preliminaries/calculus.html D2L · Производные и градиент
ad https://d2l.ai/chapter_preliminaries/autograd.html D2L · Автодифференцирование
grad https://cs231n.github.io/neural-networks-3/ Stanford CS231n · Проверка градиента и обучение
elim https://textbooks.math.gatech.edu/ila/row-reduction.html Georgia Tech · Исключение Гаусса
gd https://d2l.ai/chapter_optimization/gd.html D2L · Градиентный спуск
batch https://d2l.ai/chapter_optimization/minibatch-sgd.html D2L · Обновления по мини-пакетам
prob https://d2l.ai/chapter_preliminaries/probability.html D2L · Вероятность и статистика
stats https://numpy.org/doc/stable/reference/routines.statistics.html NumPy · Статистики массивов
boot https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.bootstrap.html SciPy · Бутстрэп
csv https://docs.rs/csv/latest/csv/tutorial/ Rust CSV · Разбор и проверка записей
schema https://specs.frictionlessdata.io/table-schema/ Frictionless Data · Схема таблицы
leak https://scikit-learn.org/stable/common_pitfalls.html scikit-learn · Утечка данных и случайность
split https://scikit-learn.org/stable/modules/cross_validation.html scikit-learn · Разбиения и проверка
imp https://scikit-learn.org/stable/modules/impute.html scikit-learn · Заполнение пропусков
prep https://scikit-learn.org/stable/modules/preprocessing.html scikit-learn · Преобразования признаков
seed https://docs.pytorch.org/docs/2.9/notes/randomness.html PyTorch · Воспроизводимость
base https://scikit-learn.org/stable/modules/generated/sklearn.dummy.DummyClassifier.html scikit-learn · Контрольный классификатор
track https://mlflow.org/docs/latest/ml/tracking/ MLflow · Регистрация запусков
data https://mlflow.org/docs/latest/ml/dataset/ MLflow · Происхождение данных
lin https://d2l.ai/chapter_linear-regression/linear-regression.html D2L · Линейная регрессия
lm https://scikit-learn.org/stable/modules/linear_model.html scikit-learn · Линейные модели
mse https://scikit-learn.org/stable/modules/model_evaluation.html scikit-learn · Метрики и базовые модели
reg https://d2l.ai/chapter_linear-regression/weight-decay.html D2L · Штраф за величину весов
log https://developers.google.com/machine-learning/crash-course/logistic-regression/sigmoid-function Google MLCC · Логистическая регрессия
loss https://developers.google.com/machine-learning/crash-course/logistic-regression/loss-regularization Google MLCC · Логарифмические потери
threshold https://scikit-learn.org/stable/modules/classification_threshold.html scikit-learn · Порог решения
conf https://developers.google.com/machine-learning/crash-course/classification/thresholding Google MLCC · Матрица ошибок
pr https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall Google MLCC · Качество классификации
roc https://developers.google.com/machine-learning/crash-course/classification/roc-and-auc Google MLCC · ROC и AUC
ap https://scikit-learn.org/stable/modules/generated/sklearn.metrics.average_precision_score.html scikit-learn · Средняя точность
knn https://scikit-learn.org/stable/modules/neighbors.html scikit-learn · Ближайшие соседи
scale https://scikit-learn.org/stable/auto_examples/preprocessing/plot_scaling_importance.html scikit-learn · Влияние масштаба
nb https://scikit-learn.org/stable/modules/naive_bayes.html scikit-learn · Наивный Байес
tree https://scikit-learn.org/stable/modules/tree.html scikit-learn · Деревья решений
forest https://scikit-learn.org/stable/modules/ensemble.html scikit-learn · Ансамбли
bias https://scikit-learn.org/stable/auto_examples/ensemble/plot_bias_variance.html scikit-learn · Смещение и разброс
cat 1706.09516 Prokhorenkova и др. · CatBoost
ctr https://catboost.ai/en/docs/concepts/algorithm-main-stages_cat-to-numberic CatBoost · Категориальные признаки
nested https://scikit-learn.org/stable/auto_examples/model_selection/plot_nested_cross_validation_iris.html scikit-learn · Вложенная проверка
grid https://scikit-learn.org/stable/modules/grid_search.html scikit-learn · Подбор параметров
kmeans https://scikit-learn.org/stable/modules/clustering.html scikit-learn · Кластеризация
init https://scikit-learn.org/stable/auto_examples/cluster/plot_kmeans_stability_low_dim_dense.html scikit-learn · Запуск k-means
pca https://scikit-learn.org/stable/modules/decomposition.html scikit-learn · Главные компоненты
cov https://numpy.org/doc/stable/reference/generated/numpy.cov.html NumPy · Ковариация
pca2 https://scikit-learn.org/stable/modules/generated/sklearn.decomposition.PCA.html scikit-learn · Проекция PCA
net https://d2l.ai/chapter_multilayer-perceptrons/mlp.html D2L · Скрытые слои и активации
bp https://d2l.ai/chapter_multilayer-perceptrons/backprop.html D2L · Обратный проход
cnet https://cs231n.github.io/neural-networks-1/ Stanford CS231n · Нейроны и сети
weight https://d2l.ai/chapter_multilayer-perceptrons/numerical-stability-and-init.html D2L · Инициализация
broadcast https://numpy.org/doc/stable/user/basics.broadcasting.html NumPy · Расширение размерностей
moment https://d2l.ai/chapter_optimization/momentum.html D2L · Метод импульса
adam https://d2l.ai/chapter_optimization/adam.html D2L · Adam
sched https://d2l.ai/chapter_optimization/lr-scheduler.html D2L · Расписание шага
adamw 1711.05101 Loshchilov и Hutter · AdamW
fp https://docs.nvidia.com/cuda/floating-point/index.html NVIDIA · Арифметика с плавающей точкой
amp https://docs.pytorch.org/docs/2.9/notes/amp_examples.html PyTorch · Смешанная точность
checkpoint https://docs.pytorch.org/docs/2.9/checkpoint.html PyTorch · Пересчёт активаций
clip https://docs.pytorch.org/docs/2.9/generated/torch.nn.utils.clip_grad_norm_.html PyTorch · Ограничение нормы
early https://www.deeplearningbook.org/contents/regularization.html Deep Learning · Регуляризация
cnn https://cs231n.github.io/convolutional-networks/ Stanford CS231n · Свёрточные сети
conv https://d2l.ai/chapter_convolutional-neural-networks/conv-layer.html D2L · Фильтры и карты признаков
lenet https://d2l.ai/chapter_convolutional-neural-networks/lenet.html D2L · LeNet
rnn https://d2l.ai/chapter_recurrent-neural-networks/rnn.html D2L · Рекуррентные сети
bptt https://d2l.ai/chapter_recurrent-neural-networks/bptt.html D2L · Градиент во времени
lstm https://docs.pytorch.org/docs/2.9/generated/torch.nn.LSTM.html PyTorch · Уравнения LSTM
gru 1406.1078 Cho и др. · Кодировщик и декодировщик, §2.3
gru2 https://docs.pytorch.org/docs/2.9/generated/torch.nn.GRU.html PyTorch · Уравнения GRU
gates 1412.3555 Chung и др. · Сравнение GRU и LSTM
wave 1609.03499 van den Oord и др. · WaveNet, §2
causal https://keras.io/api/layers/convolution_layers/convolution1d/ Keras · Причинный Conv1D
mamba 2312.00752 Gu и Dao · Mamba
ssm 2111.00396 Gu и др. · Модель состояния S4
unicode https://doc.rust-lang.org/book/ch08-02-strings.html The Rust Book · Строки UTF-8
bpe https://huggingface.co/learn/llm-course/chapter6/5 Hugging Face · BPE
merge https://aclanthology.org/P16-1162/ Sennrich и др. · Редкие слова и BPE
uni https://huggingface.co/learn/llm-course/chapter6/7 Hugging Face · Unigram
tok https://huggingface.co/docs/transformers/en/tokenizer_summary Hugging Face · Сравнение токенизаторов
chat https://huggingface.co/docs/transformers/en/chat_templating Transformers · Шаблоны чата
special https://huggingface.co/docs/transformers/en/main_classes/tokenizer Transformers · Словарь и специальные токены
emb https://docs.pytorch.org/docs/2.9/generated/torch.nn.Embedding.html PyTorch · Таблица эмбеддингов
w2v 1301.3781 Mikolov и др. · Векторы слов
ngram https://web.stanford.edu/~jurafsky/slp3/3.pdf Jurafsky и Martin · Модели n-грамм
ppl https://huggingface.co/docs/transformers/en/perplexity Transformers · Перплексия
mlp https://www.jmlr.org/papers/v3/bengio03a.html Bengio и др. · Нейронная языковая модель
bn 1502.03167 Ioffe и Szegedy · Batch Normalization
numa https://docs.kernel.org/mm/numa.html Linux · Локальность памяти NUMA
cuda https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/index.html NVIDIA · Доступ к памяти GPU
fusion https://openxla.org/xla/gpu_architecture OpenXLA · Объединение операций
par https://huggingface.co/spaces/nanotron/ultrascale-playbook/blob/main/ultra_blog.md Hugging Face · Распределённое обучение
meg 2104.04473 Narayanan и др. · Megatron-LM
ddp https://docs.pytorch.org/docs/2.9/notes/ddp.html PyTorch · Распределённое обучение DDP
lsm https://github.com/google/leveldb/blob/main/doc/impl.md LevelDB · Устройство хранилища
faiss https://github.com/facebookresearch/faiss/wiki/Faiss-indexes Faiss · Индексы и точность поиска
graph 1603.09320 Malkov и Yashunin · Граф HNSW
cuvs https://github.com/rapidsai/cuvs/blob/main/cpp/include/cuvs/neighbors/brute_force.hpp NVIDIA cuVS · Точный поиск
rag 2005.11401 Lewis и др. · Генерация с поиском
ragas 2309.15217 Es и др. · Проверка ответов RAGAS
cites 2305.14627 Gao и др. · Подтверждение ответа цитатами
long 2307.03172 Liu и др. · Lost in the Middle
ddpm 2006.11239 Ho и др. · Диффузионные модели
denoise https://huggingface.co/docs/diffusers/en/api/schedulers/ddpm Diffusers · Шаги DDPM
rl https://spinningup.openai.com/en/latest/spinningup/rl_intro.html OpenAI Spinning Up · Основы обучения с подкреплением
q https://d2l.ai/chapter_reinforcement-learning/qlearning.html D2L · Обучение Q-функции
policy https://spinningup.openai.com/en/latest/spinningup/rl_intro3.html OpenAI Spinning Up · Градиент политики
ppo https://spinningup.openai.com/en/latest/algorithms/ppo.html OpenAI Spinning Up · PPO
drift https://developers.google.com/machine-learning/crash-course/production-ml-systems/monitoring Google MLCC · Мониторинг
cal https://scikit-learn.org/stable/modules/calibration.html scikit-learn · Калибровка
sub https://fairlearn.org/main/api_reference/generated/fairlearn.metrics.MetricFrame.html Fairlearn · Срезы качества
save https://scikit-learn.org/stable/model_persistence.html scikit-learn · Сохранение моделей
compat https://protobuf.dev/programming-guides/proto3/ Protocol Buffers · Эволюция схемы
rust https://serde.rs/ Serde · Сериализация
contract https://mlflow.org/docs/latest/ml/model/signatures/ MLflow · Контракт модели
sre https://sre.google/sre-book/monitoring-distributed-systems/ Google SRE · Метрики и оповещения
hist https://prometheus.io/docs/practices/histograms/ Prometheus · Гистограммы и квантили
error https://developers.google.com/machine-learning/guides/rules-of-ml Google · Эксплуатация моделей
refuse 2405.20947 Cui и др. · OR-Bench
select 1705.08500 Geifman и El-Yaniv · Классификация с отказом
att 1706.03762 Vaswani и др. · Attention Is All You Need
annot https://nlp.seas.harvard.edu/annotated-transformer/ Harvard NLP · Transformer по шагам
pool https://d2l.ai/chapter_attention-mechanisms-and-transformers/attention-pooling.html D2L · Взвешивание по сходству
soft https://docs.scipy.org/doc/scipy/reference/generated/scipy.special.softmax.html SciPy · Устойчивый softmax
gen https://huggingface.co/blog/how-to-generate Hugging Face · Выбор следующего токена
top 1904.09751 Holtzman и др. · Ядерная выборка
sink 2309.17453 Xiao и др. · StreamingLLM
res 1512.03385 He и др. · Остаточная связь
ln 1607.06450 Ba и др. · Layer Normalization
pre 2002.04745 Xiong и др. · Положение нормализации
vit 2010.11929 Dosovitskiy и др. · Vision Transformer
bert 1810.04805 Devlin и др. · BERT
gem 2408.00118 Google DeepMind · Gemma 2
gem3 2503.19786 Google DeepMind · Gemma 3
online 1805.02867 Milakov и Gimelshein · Потоковый softmax
ring 2310.01889 Liu и др. · Кольцевое внимание
cache https://huggingface.co/docs/transformers/en/cache_explanation Transformers · Кэш ключей и значений
gpt https://huggingface.co/docs/transformers/en/tasks/language_modeling Transformers · Причинная языковая модель
tie 1608.05859 Press и Wolf · Общие веса словаря
llama 2407.21783 Meta · The Llama 3 Herd of Models
scaling 2001.08361 Kaplan и др. · Законы масштабирования
chinchilla 2203.15556 Hoffmann и др. · Бюджет обучения
pass 2107.03374 Chen и др. · Оценка генерации кода
eval https://github.com/EleutherAI/lm-evaluation-harness/blob/main/docs/task_guide.md EleutherAI · Оценка продолжений
contam 2310.17623 Oren и др. · Загрязнение тестовых данных
rms 1910.07467 Zhang и Sennrich · RMSNorm
rope 2104.09864 Su и др. · RoFormer и RoPE
yarn 2309.00071 Peng и др. · YaRN
gqa 2305.13245 Ainslie и др. · GQA
qkn 2010.04245 Henry и др. · Нормализация Q и K
glu 2002.05202 Shazeer · Варианты GLU
gatt 2505.06708 Qiu и др. · Вентили внимания
delta 2412.06464 Yang и др. · Gated DeltaNet
hybrid 2510.26692 Kimi Linear · Гибридное внимание
moe 1701.06538 Shazeer и др. · Разреженная смесь экспертов
switch 2101.03961 Fedus и др. · Switch Transformers
lora 2106.09685 Hu и др. · LoRA
quant https://huggingface.co/docs/transformers/en/quantization/concept_guide Transformers · Квантование
fp8 2209.05433 Micikevicius и др. · Форматы FP8
qlora 2305.14314 Dettmers и др. · QLoRA и NF4
gptq 2210.17323 Frantar и др. · GPTQ
super https://transformer-circuits.pub/2022/toy_model/ Anthropic · Суперпозиция признаков
sae https://transformer-circuits.pub/2024/scaling-monosemanticity/index.html Anthropic · Разреженные автоэнкодеры
steer 2312.06681 Rimsky и др. · Управление активациями
attr https://transformer-circuits.pub/2025/attribution-graphs/methods.html Anthropic · Графы атрибуции
nla https://www.anthropic.com/research/natural-language-autoencoders Anthropic · Языковые автоэнкодеры
instruct 2203.02155 Ouyang и др. · InstructGPT
sft https://huggingface.co/docs/trl/en/sft_trainer TRL · Обучение по демонстрациям
flan 2109.01652 Wei и др. · Настройка на инструкциях
icl 2005.14165 Brown и др. · Обучение по примерам в запросе
synth 2212.10560 Wang и др. · Self-Instruct
distill 1503.02531 Hinton и др. · Дистилляция
weak https://openai.com/index/weak-to-strong-generalization/ OpenAI · Обучение у слабого учителя
cot 2201.11903 Wei и др. · Цепочки рассуждений
r1 2501.12948 DeepSeek · R1
pref 1706.03741 Christiano и др. · Обучение по предпочтениям
kl https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.entropy.html SciPy · Энтропия и расхождение KL
dpo 2305.18290 Rafailov и др. · DPO
hack 2210.10760 Gao и др. · Переоптимизация награды
grpo 2402.03300 Shao и др. · DeepSeekMath и GRPO
verify 2110.14168 Cobbe и др. · Проверка решения
compute 2408.03314 Snell и др. · Вычисления при ответе
prm 2305.20050 Lightman и др. · Проверка отдельных шагов
meta 2511.22570 Метаоценка проверяющих
faith 2307.13702 Lanham и др. · Достоверность цепочек
monitor https://openai.com/index/evaluating-chain-of-thought-monitorability/ OpenAI · Наблюдаемость рассуждений
judge 2306.05685 Zheng и др. · Оценка ответов моделью
syc 2310.13548 Sharma и др. · Поддакивание модели
tools 2302.04761 Schick и др. · Toolformer
hier https://openai.com/index/the-instruction-hierarchy/ OpenAI · Приоритет инструкций
agents https://www.anthropic.com/engineering/building-effective-agents Anthropic · Схемы работы агентов
slide 2310.06825 Jiang и др. · Mistral 7B
page 2309.06180 Kwon и др. · PagedAttention
prefix https://docs.vllm.ai/en/latest/features/automatic_prefix_caching/ vLLM · Переиспользование префикса
serv https://huggingface.co/docs/transformers/en/continuous_batching Transformers · Непрерывная обработка
speed https://docs.nvidia.com/nim/benchmarking/llm/metrics NVIDIA · Метрики генерации
v2 2405.04434 DeepSeek · V2 и MLA
v3 2412.19437 DeepSeek · V3 и маршрутизация
dsa 2512.02556 DeepSeek · V3.2 и индексатор
mhc 2512.24880 DeepSeek · mHC
eng 2601.07372 DeepSeek · Engram
nccl https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/usage/collectives.html NVIDIA NCCL · Обмен данными
spec 2211.17192 Leviathan и др. · Спекулятивное декодирование
mtp 2404.19737 Gloeckle и др. · Несколько будущих токенов
v41 https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214/blob/1589ebaad349c28fa53ee02584ff0b48c1728522/inference/model.py DeepSeek-V4.1-Flash · Реализация 1214
v41c https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214/blob/1589ebaad349c28fa53ee02584ff0b48c1728522/inference/config.json DeepSeek-V4.1-Flash · Конфигурация 1214
bayes https://www.probabilitycourse.com/chapter1/1_4_3_bayes_rule.php ProbabilityCourse · Формула Байеса
expect https://www.probabilitycourse.com/chapter3/3_2_2_expectation.php ProbabilityCourse · Математическое ожидание
stat https://www.itl.nist.gov/div898/handbook/eda/section3/eda351.htm NIST · Меры центра
ci https://www.itl.nist.gov/div898/handbook/eda/section3/eda352.htm NIST · Интервал для среднего
ir https://web.stanford.edu/class/cs124/lec/ir-1.pdf Stanford IR · Обратный индекс
idf https://scikit-learn.org/stable/modules/feature_extraction.html scikit-learn · Частоты и TF-IDF
cos https://scikit-learn.org/stable/modules/generated/sklearn.metrics.pairwise.cosine_similarity.html scikit-learn · Косинус
bf https://cloud.google.com/blog/products/ai-machine-learning/bfloat16-the-secret-to-high-performance-on-cloud-tpus Google Cloud · BF16
garch https://www.deeplearningbook.org/contents/rnn.html Deep Learning · Последовательности
evolve https://huggingface.co/blog/rlhf Hugging Face · Обучение с обратной связью
genapi https://huggingface.co/docs/transformers/en/main_classes/text_generation Transformers · Настройки декодирования
deephys https://www.deeplearningbook.org/contents/mlp.html Deep Learning · Сети прямого распространения
`
    .trim()
    .split('\n')
    .map((line) => {
      const [key, path, ...words] = line.split(' ')
      const url = path.startsWith('https://') ? path : 'https://arxiv.org/abs/' + path
      return [key, { url, title: words.join(' ') }]
    }),
)
