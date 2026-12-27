// Course data supplement for the three example targets outside the numbered lessons.
function supplement(id, input, mid, out, note, intro, steps, question, solution) {
  Object.assign(inventory.course[id], {
    example: [inventory.course[id].title, input, mid, out, note],
    walk: [intro, steps, question, solution],
  })
}
supplement(
  901,
  'Два признака цветка:запрос,2,1;А,1,1;Б,4,2',
  'Разности:А,−1,0;Б,2,1',
  'Суммы квадратов:А,!1;Б,5',
  'В Iris программа сравнивает четыре измерения и отдельно считает долю верных решений на проверке и тесте.',
  'Нужно определить вид по ближайшему обучающему цветку. Здесь две условные строки с известными видами.',
  'Вычти запрос из каждой строки.@−1,0;2,1~Возведи каждую разность в квадрат.@1,0;4,1',
  'Какой вид перенесём на запрос?',
  '1 + 0 меньше 4 + 1. Получаем А. Извлечение корня сохранит порядок расстояний.',
)
supplement(
  902,
  'Метки обучения:0,1,0,0,1',
  'Тест:истина,0,0,0,1;прогноз,0,0,0,0',
  'Доли:верно,0.75;найдено спама,!0',
  'Программа проверяет такой ориентир на двух отложенных частях SMS.',
  'Метка 1 означает спам. Построим фильтр, который игнорирует текст.',
  'Нулей больше. Сохрани этот класс для каждого сообщения.@0,3;1,2~Сравни с новыми метками 0,0,0,1. Последнее сообщение пропущено.@✓,✓,✓,×',
  'Сколько спама поймано при трёх верных решениях?',
  'Ноль из одного. Доля правильных ответов 3/4 скрывает пропуск всего редкого класса.',
)
supplement(
  903,
  'Алкоголь и оценка:10,4;12,6',
  'Отклонения от 11 и 5:−1,−1;1,1',
  'Тест при 13 и цели 7:среднее,5;прямая,!7',
  'На множестве строк программа так же делит сумму произведений отклонений на сумму квадратов отклонений признака.',
  'Можно ли на этих данных улучшить постоянный прогноз 5?',
  'Средние (10+12)/2 и (4+6)/2 равны 11 и 5. Вычитаем их по столбцам.@−1,−1;1,1~Наклон равен (1+1)/(1+1) = 1. Сдвиг равен 5−1×11 = −6.',
  'Какими будут обе ошибки на паре (13,7)?',
  'Прямая даёт 13−6 = 7. Модули ошибок среднего и прямой равны 2 и 0, квадраты 4 и 0. Один тестовый случай не гарантирует победы на остальных.',
)
const routes = [
  [2, 3],
  [4, 5],
  [10, 316],
  [20, 21, 24, 47],
  [30, 31, 32, 36],
  [50, 51],
  [62, 63, 64, 65, 66, 67],
  [80, 81],
  [110, 111, 112, 113],
  [136, 137],
  [149, 151],
  [154, 155],
  [158, 159],
  [205, 204],
  [167, 168, 170],
  [169, 175, 275],
  [173, 187, 199],
  [176, 322, 194],
  [321, 343],
  [288, 305],
  [284, 307, 285],
  [354, 357],
]
const stories = {}
function bridges(i, m, k) {
  const pair = routes.find((r) => r.includes(i)),
    j = pair?.indexOf(i),
    a = pair?.[j - 1],
    b = pair?.[j + 1]
  let x = m === 'story' || m === 'guide' ? 0 : k
  let story = stories[i]
  let ret = story && m !== 'story' ? link(i, 'story', 0, 0, 'Опыт · ' + story.title + ' →') : ''
  if (i >= 255 && i <= 263) {
    const [stage, layer] = [
      [8, 25],
      [7, 2],
      [9, 14],
      [4, 25],
      [6, 25],
      [5, 14],
      [13, 25],
      [2, 105],
      [19, 39],
    ][i - 255]
    ret +=
      '<p>' +
      link(264, 'architecture', stage, layer, 'Где это в DeepSeek · ' + architecture.titles[stage] + ' →') +
      '</p>'
  }
  if (pair && m !== 'story') {
    ret += `<p>Связанные эксперименты · x = ${esc(inputValue(i, x))}</p>`
    if (a) ret += link(a, 'compare', labs[a].labels.length, x, '← Вспомнить расчёт · ' + name(a))
    if (b) ret += link(b, 'compare', 0, x, 'Продолжить с тем же x · ' + name(b) + ' →')
  }
  if (free(i, x)) ret += link(i, 'compare', 0, 0, 'Открыть исходный пример')
  if (!ret) return ''
  return '<aside><small>Связанные опыты</small>' + ret + '</aside>'
}
function story(ids, title, options, steps, display) {
  for (const i of ids) {
    const d = inventory.course[i]
    d.scenarios.push('story')
    stories[i] = {
      title,
      steps,
      options,
      draw: (s, k) => {
        const pick = (j, text, step = 0) =>
          `<a class="pill ${k === j ? 'on' : ''}" href="${href(i, 'story', step, j)}">${text}</a>`
        return `<h2>${title}</h2>` + display(s, k, pick, i)
      },
    }
  }
}
const controls = (options, pick, step = 0) => `<nav>${options.map((v, j) => pick(j, v, step)).join('')}</nav>`
const block = (title, body) => `<article><b>${title}</b><div>${body}</div></article>`
const flow = (steps, s) => {
  if (!s) return ''
  const prev = steps
    .slice(0, s - 1)
    .map(([a, b]) => block(a, b))
    .join('')
  return (
    block(...steps[s - 1]) +
    (prev ? `<details class="trail"><summary>Предыдущие действия · ${s - 1}</summary>${prev}</details>` : '')
  )
}
const bars = (labels, p) =>
  p
    .map(
      (w, j) =>
        `<div class="bar"><span>${labels[j]}</span> <span><i style="width:${100 * w}%"></i></span>${cell(w)}</div>`,
    )
    .join('')
const path = (a, k) => a.map(([i, s]) => link(i, 'story', s, k)).join(' → ')
const cases = [
  'Два токена',
  'Удвоить V по первой оси',
  'Будущее закрыто',
  'Снять маску',
  'Подставить ноль',
  'Утроить V по второй оси',
]
function cat(k) {
  let v = [
      [k === 1 ? 4 : 2, 0],
      [0, k === 5 ? 6 : 2],
    ],
    r = [1, 1]
  if (k >= 2 && k <= 4) {
    v.push([2, 0])
    r.push([-Infinity, 1, 0][k - 2])
  }
  let shift = r.map((t) => t - max(...r)),
    e = shift.map(exp),
    w = soft(r),
    parts = v.map((a, j) => scale(a, w[j])),
    context = mix(v, w),
    a = add([0, 2], context),
    z = a[1] - 2 * a[0],
    h = relu(z),
    out = add(a, [h, 0])
  return { r, shift, e, w, v, parts, context, a, z, h, out }
}
story([169, 172, 173, 175, 177, 178, 275, 192], 'Как «спит» читает «Кот»?', cases, 7, (s, k, pick) => {
  let t = cat(k),
    base = cat(0),
    labels = ['Кот', 'спит', 'тихо'],
    bad = k === 3 || k === 4
  let intro = `<p>Считаем только строку Б. Одна строка — один условный токен, два числа — признаки без заданного смысла. Проверь, всегда ли равные доли дают одинаковые вклады.</p>
 ${controls(cases, pick)}${grid('А,Кот,2,0;!Б,!спит,!0,!2' + (t.v.length === 3 ? ';В,тихо,2,0' : ''))}
 <p>Ручные проекции [x,y] → запрос Q = y/2, ключ K = (x+y)/2, значение V = ${k === 1 ? '[2x,y]' : k === 5 ? '[x,3y]' : '[x,y]'}. В модели коэффициенты могут обучаться. Запрос ищет, ключ позволяет сравнить, значение передаёт данные.</p>
 ${bad ? '<b>Диагностика нарушения причинности. Будущее может повлиять на Б.</b>' : ''}
 <p>В этом макете одна голова и единичное выходное преобразование. Нормализации пропускаем. В 173 Q, K и V совпадают со строками входа, в 178 после сложений есть LayerNorm.</p>`
  if (s)
    intro =
      controls(cases, (j, label) => pick(j, label, s)) +
      graphFlow(
        ['Вход Б', 'Контекст', 'Сумма'],
        ['[0, 2]', s >= 4 ? val(t.context) : '?', s >= 5 ? val(t.a) : '?'],
        s < 4 ? 0 : s === 4 ? 1 : 2,
      ) +
      (bad ? '<b>Диагностика нарушения причинности. Будущее может повлиять на Б.</b>' : '') +
      '<details><summary>Входы и проекции</summary>' +
      intro.slice(intro.indexOf('<div class="scroll"')) +
      '</details>'
  let rows = t.parts
    .map(
      (a, j) =>
        `<tr><td>${labels[j]}</td><td>${val(t.w[j])}</td><td>${val(t.v[j])}</td>${a.map((v, c) => `<td>${val(t.w[j])} × ${t.v[j][c]} ≈ ${val(v).replace('≈', '')}</td>`).join('')}</tr>`,
    )
    .join('')
  let summary = ['v', 'w', 'context', 'a', 'z', 'h', 'out']
    .map(
      (key, j) =>
        `<div class="row ${val(base[key]) === val(t[key]) ? '' : 'diff'}"><div>${['Значения V', 'Доли', 'Внимание', 'Сумма 1', 'До ReLU', 'После ReLU', 'Сумма 2'][j]}</div>${cell(base[key])}${cell(t[key])}</div>`,
    )
    .join('')
  return (
    intro +
    flow(
      [
        [
          '1 · Что сравниваем?',
          `Q строки Б = 2/2 = 1. Ключ А = (2+0)/2 = 1, Б = (0+2)/2 = 1.${t.v.length === 3 ? ' Ключ В совпадает с А.' : ''} Значения по порядку ${cell(t.v)}. У ключа одна координата. Все оценки Q × K / √1 равны 1.`,
        ],
        [
          '2 · Что разрешено?',
          `Обычно разрешены своя строка и всё слева. ${bad ? (k === 4 ? 'Проверим ошибочную замену будущей оценки нулём.' : 'Намеренно открываем все строки.') : 'Для запрета используем −∞.'} После маски ${cell(t.r)}. Вычитаем максимум 1 → ${cell(t.shift)}. Экспоненты ${cell(t.e)}. exp(0) = 1, exp(−∞) = 0.`,
        ],
        [
          '3 · Какую долю получила каждая строка?',
          `Делим каждую экспоненту на их сумму ${cell(sum(t.e))}. ${bars(labels, t.w)}${k === 4 ? 'Нулевая оценка даёт будущему около 15.5% из-за exp(−1).' : ''} ${link(171, 'guide', end(171), 0, 'Проверить softmax')}` +
            quiz(
              ['Обе строки вносят одинаковые числа', 'Надо ещё посмотреть на V'],
              1,
              'Выпиши первый столбец V.',
              'Умножь одну и ту же долю на разные координаты.',
            ),
        ],
        [
          '4 · Умножаем долю на содержимое',
          `<div class="scroll"><table><tr><th>Источник</th><th>Доля</th><th>V</th><th>Вклад X</th><th>Вклад Y</th></tr>${rows}</table></div>` +
            [0, 1]
              .map(
                (j) =>
                  `<details><summary>${'XY'[j]} · ${val(t.context[j])}</summary>${t.parts.map((a) => val(a[j])).join(' + ')} → ${val(t.context[j])}</details>`,
              )
              .join('') +
            `Выход внимания ${cell(t.context)}. Суммы считаем до округления.`,
        ],
        [
          '5 · Возвращаем вход Б',
          `[0,2] + ${cell(t.context)} → ${cell(t.a)}. Если взять [2,0], получится состояние с чужой исходной строкой.`,
        ],
        [
          '6 · Преобразуем только Б',
          `В маленькой сети (MLP) один нейрон. Правило выбрано для опыта. ${val(t.a[1])} − 2 × ${val(t.a[0])} → ${cell(t.z)}. ReLU оставляет максимум из нуля и этого числа, h = ${cell(t.h)}. Возвращаем [h,0]. Вторая сумма ${cell(t.a)} + ${cell([t.h, 0])} → ${cell(t.out)}.`,
        ],
        [
          '7 · Что дошло до словаря?',
          `<div class="row"><b>Этап</b><b>Исходно</b><b>Опыт</b></div>${summary}<p>${k === 1 ? 'Добавка MLP погасла. Равный итог здесь скрывает разные пути.' : k === 5 ? 'Предположение о неизменной второй координате ломается при вычислении V.' : 'Попробуй изменить только V и сравнить первую и вторую суммы.'}</p>Для двух условных продолжений «.» и «тихо» возьмём единичную матрицу. Оценки равны ${cell(t.out)}. Жадный выбор максимума даёт «${t.out[0] >= t.out[1] ? '.' : 'тихо'}». Это пример выбора, не прогноз обученной модели.`,
        ],
      ],
      s,
    ) +
    `<aside><div class="chain">${path(
      [
        [173, 3],
        [169, 4],
        [175, 5],
        [177, 6],
        [192, 7],
      ],
      k,
    )}</div></aside>`
  )
})
const variants = ['Исходные', 'Увеличить A₀₀ на 1', 'BA вместо AB', 'Единичная справа']
function matrices(k) {
  let A = [
      [1 + (k === 1), 2],
      [3, 4],
    ],
    B =
      k === 3
        ? [
            [1, 0],
            [0, 1],
          ]
        : [
            [5, 6],
            [7, 8],
          ]
  if (k === 2) [A, B] = [B, A]
  return {
    A,
    B,
    C: A.map((a) =>
      [0, 1].map((j) =>
        dot(
          a,
          B.map((r) => r[j]),
        ),
      ),
    ),
  }
}
story([1, 10, 11, 13, 124, 316], 'Какие выходы зависят от одной ячейки?', Array(16), 3, (s, k, pick) => {
  let mode = floor(k / 4),
    r = floor((k % 4) / 2),
    c = k % 2,
    { A, B, C } = matrices(mode),
    col = B.map((a) => a[c])
  let mat = (m, test) => grid(m.map((a, j) => a.map((v, l) => (test(j, l) ? '!' : '') + v).join(',')).join(';'))
  return (
    controls(variants, (j, v) => pick(4 * j + (k % 4), v)) +
    `<p>Две матрицы 2×2 из 011. Индексы от нуля. Выбери выход, затем совмести строку слева и столбец справа.</p><div class="mat">${mat(A, (j) => j === r)} × ${mat(B, (j, l) => l === c)} → <div>${[0, 1].map((j) => `<div>${[0, 1].map((l) => pick(4 * mode + j * 2 + l, s === 3 ? C[j][l] : `C${j}${l}`, s)).join('')}</div>`).join('')}</div></div>` +
    quiz(
      ['Только C₀₀', 'Вся строка 0', 'Весь столбец 0'],
      1,
      'Рассмотри исходное AB и изменение A₀₀.',
      'Левую строку используем с обоими правыми столбцами. Вспомни, что изменяет A₀₀ в AB.',
    ).replace(
      '<div class="quiz">',
      '<div class="quiz"><p>Для исходного AB при изменении A₀₀ что может измениться?</p>',
    ) +
    flow(
      [
        [
          'Сопоставить по внутренней оси',
          `${cell(A[r])} и ${cell(col)}. Слева два столбца, справа две строки. Именно эти размеры должны совпасть.`,
        ],
        [
          'По одному произведению на пару',
          grid(A[r].map((v, j) => `${v},×,${col[j]},=,!${v * col[j]}`).join(';')),
        ],
        [
          'Сложить произведения',
          `${A[r].map((v, j) => v * col[j]).join(' + ')} = ${C[r][c]}. Выбран выход (${r}, ${c}). Изменения относительно исходного AB выделены ниже.${mat(C, (j, l) => C[j][l] !== matrices(0).C[j][l])} В AB единица, добавленная к A₀₀, прибавляет к первой строке [5,6]. Поэтому сумма всех выходов меняется на 11. ${link(124, 'guide', end(124))}`,
        ],
      ],
      s,
    )
  )
})
const learnModes = ['Исходно', 'Вес −0.1', 'Смещение −0.1', 'Нулевой вход', 'Двойной шаг']
function learning(k) {
  let x = k === 3 ? 0 : 2,
    w = k === 1 ? 2.9 : 3,
    b = k === 2 ? 0.9 : 1,
    y = w * x + b,
    e = y - 5,
    g = [e * x, e],
    rate = k === 4 ? 0.2 : 0.1,
    n = add([w, b], scale(g, -rate)),
    p = dot(n, [x, 1])
  return { x, w, b, y, e, g, loss: (e * e) / 2, rate, n, p, after: sq(p - 5) / 2 }
}
story(
  [14, 17, 20, 52, 55, 111, 115, 125],
  'Почему вес и смещение меняются по-разному?',
  learnModes,
  4,
  (s, k, pick) => {
    let { x, w, b, y, e, g, loss, rate, n, p, after } = learning(k)
    return (
      controls(learnModes, pick) +
      `<p>Вход ${x}, вес ${w}, смещение ${b}, цель 5. Один объект, без ReLU и штрафов. Для наглядности берём половину квадрата ошибки. В 055 берут полный квадрат и усредняют по объектам.</p>` +
      flow(
        [
          [
            'Прямой проход',
            `${x} × ${w} + ${b} → ${cell(y)}. Вычитаем 5 → ${cell(e)}. Половина квадрата → ${cell(loss)}.`,
          ],
          [
            'Пробы вокруг исходного прогноза',
            `Вернём исходные параметры 3 и 1, вход 2. Меняем только один параметр, затем возвращаем его.${[0, 1, 2]
              .map((j) => {
                let a = learning(j)
                return `<div class="row"><span>${learnModes[j]}</span>${cell(a.y)}${cell(a.loss)}</div>`
              })
              .join(
                '',
              )}Колонки справа — прогноз и потери. У веса множитель 2, у смещения 1. Это конечные пробы. Для производной уменьшаем изменение прогноза d к нулю.`,
          ],
          [
            'Обратный проход в выбранной точке',
            `При ошибке e прирост потерь ((e+d)²−e²)/2 = ed + d²/2. Делим на d, остаётся e+d/2. В пределе получаем e = ${cell(e)}. По весу умножаем на вход ${x}, по смещению на 1 → ${cell(g)}. ${x === 0 ? 'При нулевом входе любой вес даёт нулевой вклад.' : ''}`,
          ],
          [
            'Одновременное обновление',
            `Из ${cell([w, b])} вычитаем ${rate} × ${cell(g)} → ${cell(n)}. Прогноз ${x} × ${val(n[0])} + ${val(n[1])} → ${cell(p)}, потери (${val(p)}−5)² / 2 → ${cell(after)}. Шаг задаёт оптимизатор. Оба наклона взяты до изменения параметров.`,
          ],
        ],
        s,
      )
    )
  },
)

// The numerical model from l264/src/main.rs, toy_forward. Keep the two streams per position.
function deep(tokens) {
  let memory = [],
    selected = tokens.map(() => []),
    data = tokens.map((t) => [t / 10, t / 10]),
    layers = []
  for (let l = 0; l < config.n_layers; l++) {
    let ratio = config.compress_ratios[l],
      before = data,
      extra = data.map(([t], j) => {
        let token = tokens[j - 1] * 10 + tokens[j],
          a = token === 79 ? 2 : token === 97 ? -1 : 0
        return config.engram_layer_ids.includes(l) ? a * sig(Math.sign(t) * sqrt(abs(t))) : 0
      })
    let current = before.map((a, j) => a.map((v) => v + extra[j])),
      inputs = current.map((a) => tanh(mean(a)))
    if (config.kv_source_layers.includes(l)) {
      memory = []
      for (let j = 0; j + ratio <= inputs.length; j += ratio) {
        let a = inputs.slice(j, j + ratio)
        memory.push(dot(a, soft(a)))
      }
    }
    let layer = current.map((st, j) => {
      let q = inputs[j] * Math.cos(j * 0.1),
        count = ratio ? floor((j + 1) / ratio) : 0,
        allowed = memory.slice(0, count)
      if (config.index_source_layers.includes(l)) {
        let scores = scale(allowed, q)
        selected[j] = scores.length ? [scores.indexOf(max(...scores))] : []
      }
      let ids = selected[j],
        local = inputs.slice(max(0, j - 2), j + 1),
        read = ids.map((t) => memory[t]),
        context = mean([...local, ...read])
      let a = streams(st, context * 0.01, [1, 0.5]),
        h = tanh(mean(a)),
        z = [h, -h, 0],
        [experts, w] = route(z, [0, 0, 0]),
        answers = [h, -h, h * 0.5],
        u =
          0.1 * h +
          dot(
            experts.map((t) => answers[t]),
            w,
          ),
        out = streams(a, u * 0.01, [0.5, 1])
      return {
        before: before[j],
        extra: extra[j],
        st,
        input: inputs[j],
        q,
        allowed,
        ids,
        local,
        read,
        context,
        a,
        h,
        z,
        experts,
        w,
        answers,
        u,
        out,
      }
    })
    layers.push(layer)
    data = layer.map((t) => t.out)
  }
  return { layers, logits: data.map((a) => [mean(a), -mean(a), 0.25]) }
}
const seq = [7, 9, 2, 1, 3],
  prefixRuns = [seq, seq.slice(0, 4), [7, 9, 2, 1, 8]]
story([258, 264], 'Как слой выбирает прошлое?', Array(600), 5, (s, k, pick) => {
  let run = floor(k / 200),
    tokens = prefixRuns[run],
    p = min(floor((k % 200) / 40), tokens.length - 1),
    l = k % 40,
    trace = deep(tokens),
    a = trace.layers[l][p],
    z = trace.logits[p],
    source = origin(l)
  const ix = (l, p, r) => l + 40 * p + 200 * r
  const nav = (list, f) => list.map((t, j) => pick(f(j), t, s)).join('')

  function showLayer() {
    const sources = graphFlow(['Записи KV', 'Адреса', 'Текущий слой'], [source[0], source[1], l], 2)
    const logs = [
      '',
      graphFlow(['Вход', 'После памяти слов', 'tanh среднего'], [val(a.before), val(a.st), val(a.input)], 1),
      graphFlow(['Доступно', 'Индексы', 'Прочитано'], [a.allowed.length, val(a.ids), val(a.read)], 1),
      graphFlow(['Локально', 'Глобально', 'Общее среднее'], [a.local.length, a.read.length, val(a.context)], 2),
      `<div class="scroll"><table class="experts"><tr><th>Эксперт</th><th>Ответ</th><th>Вес</th><th>Вклад</th></tr>${a.answers
        .map((v, j) => {
          const rank = a.experts.indexOf(j),
            w = rank >= 0 ? a.w[rank] : 0
          return `<tr><td>${j}</td><td>${val(v)}</td><td>${val(w)}</td><td>${val(v * w)}</td></tr>`
        })
        .join('')}</table></div>`,
      graphFlow(
        ['После слоя 39', 'Среднее', 'Выбранный ID'],
        [val(trace.layers[39][p].out), val(z[0]), z.indexOf(max(...z))],
        2,
      ),
    ]
    return `<div class="deepview">
 <div class="switcher"><b>Вход</b><div>${nav(['Из Rust', 'Без последнего', 'Заменить 3 на 8'], (j) => ix(l, min(p, prefixRuns[j].length - 1), j))}</div>
 <b>Позиция · ID</b><div>${nav(
   tokens.map((t, j) => j + ' · ' + t),
   (j) => ix(l, j, run),
 )}</div></div>
 ${s ? '' : '<p>Выбери позицию 3. Изменится ли её выход при замене последнего ID? Нумерация с нуля. Сначала пройди пять шагов с исходной последовательностью, затем замени последний ID и сравни логиты.</p>'}
 <div class="board"><div class="sheet">${badge((l < 20 ? 'Энкодер' : 'Декодер') + ' · ' + source[2] + ' · позиция ' + p)}
 ${sources}</div></div>
 <details ${s ? '' : 'open'}><summary>Выбрать другой слой · ${l} из 0…39</summary><div class="layers">${nav(
   Array.from({ length: 40 }, (_, j) => j),
   (j) => ix(j, p, run),
 )}</div></details>
 <details ${s ? '' : 'open'}><summary>Как устроена память</summary>По конфигурации курса Full создаёт записи, Reindex обновляет список адресов, Reuse читает предыдущий выбор. Прочерк означает, что глобальной памяти ещё нет. Локальное окно у каждого слоя своё.</details>
 <p>Численный пример toy_forward из урока 264. Два потока вместо четырёх, окно 3 вместо 128, три оценки вместо ${config.vocab_size}. ${link(264, 'architecture', 4, l, 'Открыть полную схему слоя ' + l + ' →')}</p>
 ${logs[s]}</div>`
  }

  return (
    showLayer() +
    flow(
      [
        [
          '1 · Вход слоя',
          `В слое 0 оба потока равны ID / 10. Здесь на входе ${cell(a.before)}. В слоях 1 и 14 пары 7,9 и 9,7 дают значения 2 и −1, иначе 0. Вентиль — сигмоида корня первого потока с сохранением знака. Добавка Engram ${cell(a.extra)} к обоим → ${cell(a.st)}. tanh от среднего даёт ${cell(a.input)}.`,
        ],
        [
          '2 · Память',
          `Начало запроса после поворота ${val(a.input)} × cos(${p} × 0.1) → ${cell(a.q)}. До слоя 2 нет глобальных записей. Далее до 20 объединяем только завершённые пары, берём среднее с весами softmax самих входов. С 20 храним отдельные входы. Доступно ${cell(a.allowed)}. ${source[1] === l ? 'Берём максимум произведений запроса и записей, если есть записи.' : 'Сохраняем предыдущий выбор.'} Адреса ${cell(a.ids)}.`,
        ],
        [
          '3 · Остаточные потоки',
          `Локально ${cell(a.local)}, из памяти ${cell(a.read)}. Среднее всех прочитанных чисел ${cell(a.context)}. Каждый поток получает ¾ своего и ¼ соседнего. Прибавляем 0.01 среднего с множителями [1,½] → ${cell(a.a)}.`,
        ],
        [
          '4 · Эксперты',
          `h = tanh среднего потоков → ${cell(a.h)}. Логиты [h,−h,0] → ${cell(a.z)}. Для каждого берём √ln(1+exp(логит)), выбираем два наибольших, делим на их сумму и умножаем на 1.5. ID ${cell(a.experts)}, веса ${cell(a.w)}. Из ответов [h,−h,h/2] = ${cell(a.answers)} берём выбранные, складываем с весами и добавляем 0.1h → ${cell(a.u)}. Снова смешиваем потоки и прибавляем 0.01 этой поправки с множителями [½,1] → ${cell(a.out)}. ${l < 39 ? pick(ix(l + 1, p, run), 'Проверить вход следующего слоя', 1) : ''}`,
        ],
        [
          '5 · После всех 40 слоёв',
          `Для позиции ${p} после слоя 39 осталось ${cell(trace.layers[39][p].out)}. Из среднего m составляем [m,−m,0.25] → ${cell(z)}. Индекс максимума ${cell(z.indexOf(max(...z)))}. ${p === tokens.length - 1 ? 'При продолжении читаем эту последнюю строку.' : 'При продолжении будут читать последнюю строку последовательности.'} Для той же позиции при запуске только префикса ${cell(deep(tokens.slice(0, p + 1)).logits[p])}. Поздние токены не попадают в окно и доступные записи прошлого. Это проверка причинности численного макета.`,
        ],
      ],
      s,
    )
  )
})
const library = ['Один фрагмент', 'Оба фрагмента', 'Пропуск исключения', 'Вопрос о продлении']
story([162, 165, 204, 205, 206, 207, 208, 242], 'Какой фрагмент подтверждает срок?', library, 4, (s, k, pick) => {
  let n = k === 0 ? 1 : 2,
    question = k === 3 ? 'Можно ли продлить выдачу?' : 'Сколько дней можно держать редкое издание?',
    quote = excerpts(n),
    claim = ['30 дней', '7 дней', '30 дней', 'Да'][k]
  return (
    controls(library, pick) +
    `<p>Вымышленная инструкция «Выдача книг», абзац 1. ${corpus.map((t) => t.slice(4)).join(' ')}</p><h3>${question}</h3>` +
    flow(
      [
        [
          'Разбиение (chunking)',
          `<p>${corpus[0]}</p><p>${corpus[1]}</p>По второй части без заголовка трудно понять, о каком действии речь. <details><summary>Вернуть заголовок</summary>Выдача книг · §1 · ${corpus[1]}</details>`,
        ],
        [
          'Поиск (retrieval)',
          `Учебный порядок А, Б зафиксирован. Лимит ${n}. Заголовок помогает человеку, его влияние на порядок здесь не измеряется. В контекст попало ${quote.map((t) => `<p>${t}</p>`).join('')}` +
            quiz(
              ['Цитата А', 'Цитата Б', 'Данных недостаточно'],
              k === 3 || n === 1 ? 2 : 1,
              'Найди в доступном контексте правило именно для этого вопроса.',
              'Общее правило не устанавливает исключения и не говорит о продлении. Проверь доступность Б.',
            ),
        ],
        [
          'Генерация (generation)',
          `Проверяем вручную заданный ответ «${claim}». Назови первый сбой.` +
            quiz(
              ['Поиск', 'Выбор ответа', 'Нет правила в документе', 'Ошибки нет'],
              [0, 3, 1, 2][k],
              'Сравни весь документ, доступный контекст и ответ именно в таком порядке.',
              'Сначала проверь наличие правила в оригинале, затем в выдаче и только потом в ответе.',
            ),
        ],
        [
          'Диагноз',
          [
            'Поиск оставил только общее правило. Для редких книг стоит воздержаться от ответа до получения Б.',
            'Б уточняет общий срок. Ответ 7 дней подтверждается абзацем 1.',
            'В выдаче есть Б, но в ответ попало общее правило. Ошибка при использовании контекста.',
            'Правила продления нет даже в оригинале. Расширение выдачи здесь не поможет.',
          ][k],
        ],
      ],
      s,
    ) +
    `<aside><div class="chain">${path(
      [
        [162, 1],
        [205, 2],
        [206, 3],
        [208, 4],
      ],
      k,
    )}</div></aside>`
  )
})
const sampling = ['Исходно', 'Сдвиг +100', 'Температура ½', 'Новая проба 0.9', 'Проба 0.05']
story([160, 171, 186, 300, 301, 324], 'Что меняет шанс, а что меняет выбор?', sampling, 3, (s, k, pick) => {
  let a = k === 1 ? 100 : 0,
    t = k === 2 ? 0.5 : 1,
    r = [0.2, 0.2, 0.2, 0.9, 0.05][k],
    z = [a, a + log(3)],
    d = scale(z, 1 / t),
    b = d.map((v) => v - max(...d)),
    p = soft(d)
  return (
    controls(sampling, pick) +
    `<p>Словарь [кот, пёс]. Оценки [0, ln 3] плюс ${a} → ${cell(z)}. Температура ${t}, ручная проба ${r} в [0,1). Сравни два способа сменить победителя.</p>` +
    flow(
      [
        [
          'Шкала',
          'Делим оценки на температуру → ' +
            cell(d) +
            '. Вычитаем максимум → ' +
            cell(b) +
            '. Общий сдвиг сокращается.',
        ],
        [
          'Распределение',
          `Экспоненты ${cell(b.map(exp))}. Делим на сумму ${cell(sum(b.map(exp)))}. ${bars(['кот', 'пёс'], p)}`,
        ],
        [
          'Один выбор',
          `Коту принадлежит [0, ${val(p[0])}), псу остальная часть до 1. Проба ${r} даёт «${r < p[0] ? 'кот' : 'пёс'}». Смена одной пробы сохраняет оба шанса.`,
        ],
      ],
      s,
    )
  )
})
story([187, 199], 'Что хранится между шагами?', positions, 3, (s, k, pick) => {
  let j = positions[k],
    a = cached(j)[j],
    direct = attention(states[j], keys.slice(0, j + 1), values.slice(0, j + 1))
  return (
    controls(
      positions.map((v) => 'Позиция ' + v),
      pick,
    ) +
    `<p>Для нового Q = ${cell(states[j])} пересчитаем последнюю строку по данным 199. Одна голова одного слоя. Выбери позицию или добавь токен. ${j < 2 ? pick(positions.indexOf(j + 1), 'Добавить токен') : ''}</p>` +
    flow(
      [
        [
          'Память до softmax',
          grid(
            'статус,K,V;' +
              keys
                .slice(0, j + 1)
                .map((v, n) => (n === j ? '!новая' : 'повтор') + ',' + v.join(' ') + ',' + values[n].join(' '))
                .join(';'),
          ) +
            `Пар в памяти до шага · ${j}. Добавили одну. Запросы из прошлого больше не нужны. При полном пересчёте строим все ${j + 1} пар.`,
        ],
        [
          'Все видимые ключи всё ещё нужны',
          `Q·K → ${cell(a[0])}. Масштабируем на 1/√2 → ${cell(a[1])}. ${link(171, 'guide', end(171), 0, 'Softmax')} даёт ${bars(['0', '1', '2'], a[2])}`,
        ],
        [
          'Сравнение последней строки',
          `Вклады V ${cell(a[2].map((w, n) => scale(values[n], w)))}. По столбцам с кэшем ${cell(a[3])}. Из исходного префикса ${cell(direct[3])}. ${link(173, 'compare', 4, k, 'Сравни с Q=K=V из 173')}. Здесь другие V, а у третьей позиции изменён и ключ.`,
        ],
      ],
      s,
    )
  )
})

const train = ['кот спит', 'кот ест', 'пёс спит']
function merge(row, a, b, id) {
  const out = []
  for (let j = 0; j < row.length; j++) {
    if (row[j] === a && row[j + 1] === b) {
      out.push(id)
      j++
    } else out.push(row[j])
  }
  return out
}
function tokenize(text, limit = 24) {
  let rows = train.map(utf),
    tokens = utf(text),
    pieces = Array.from({ length: 256 }, (_, j) => [j]),
    trace = []
  for (let id = 256; id < 256 + limit; id++) {
    let pairs = new Map()
    for (let row of rows)
      for (let j = 1; j < row.length; j++) {
        let a = row[j - 1],
          b = row[j],
          name = a + ',' + b
        if (!pairs.has(name)) pairs.set(name, { a, b, count: 0 })
        pairs.get(name).count++
      }
    if (!pairs.size) break
    let ranked = [...pairs.values()].sort((v, w) => w.count - v.count || v.a - w.a || v.b - w.b),
      { a, b, count } = ranked[0]
    pieces.push([...pieces[a], ...pieces[b]])
    let apply = (row) => merge(row, a, b, id)
    rows = rows.map(apply)
    let after = apply(tokens)
    trace.push({ a, b, count, id, before: tokens, after, ranked })
    tokens = after
  }
  let bytes = tokens.flatMap((id) => pieces[id])
  return {
    tokens,
    pieces,
    trace,
    restored: new TextDecoder('utf-8', { fatal: true }).decode(new Uint8Array(bytes)),
  }
}
const phrases = ['кот спит', 'кот  спит', 'Кот спит', 'кот спит!', 'кот 🐈 спит', 'коты спят']
story([147, 148, 149, 151], 'Где заканчивается токен?', phrases, 4, (s, k, pick) => {
  let text = phrases[k],
    { tokens, pieces, trace, restored } = tokenize(text)
  let original = tokenize(phrases[0])
  let show = (t) => t.replaceAll(' ', '·')
  return (
    `<p>Токен (token) — часть последовательности с номером в словаре. Соберём словарь пар байтов по алгоритму 148 на фразах из 149. Учим только на «${train.join('», «')}». Пробел отмечен точкой между буквами.</p>` +
    controls(phrases.map(show), pick) +
    `<h3>${show(text)}</h3>` +
    flow(
      [
        [
          'Символ → байты UTF-8',
          `<div class="strip">${[...text].map((t) => `<div>${show(t)}<br>${cell(utf(t))}</div>`).join('')}</div>Начальные номера совпадают с байтами. Для кириллических букв здесь нужно по два байта.`,
        ],
        [
          'Обучение · BPE',
          `На каждом раунде считаем соседние пары внутри каждой обучающей строки. Сначала берём самую частую, при равенстве — меньшую пару ID по порядку. Новые номера идут от 256. Первые кандидаты (левый, правый, частота)${grid(
            trace[0].ranked
              .slice(0, 4)
              .map(({ a, b, count }) => [a, b, count].join(','))
              .join(';'),
          )}После замены без перекрытий считаем частоты заново. Предел 24 слияния, получилось ${trace.length}.`,
        ],
        [
          'Кодирование новой строки',
          `Применяем правила в порядке обучения. Раскрой пару, чтобы проследить её в строке. ${trace.map(({ a, b, count, id, before, after }) => `<details><summary>${a} + ${b} → ${id} · в корпусе ${count} · замен в строке ${before.length - after.length}</summary>${cell(before)} → ${cell(after)}</details>`).join('')}`,
        ],
        [
          'Сравниваем и декодируем',
          `Исходный случай ${cell(original.tokens)}. Сейчас ${cell(tokens)}. Длина ${utf(text).length} байт → ${tokens.length} токенов. У каждого ID ниже показаны его байты.<div class="strip">${tokens.map((id) => `<div>${id}<br>${cell(pieces[id])}</div>`).join('')}</div>Только после склейки декодируем всё как UTF-8 → «${show(restored)}». Один токен может покрыть лишь часть символа. В следующем опыте 161 единица крупнее, это слово.`,
        ],
      ],
      s,
    ) +
    `<aside><div class="chain">${path(
      [
        [147, 1],
        [148, 2],
        [149, 3],
        [151, 4],
      ],
      k,
    )} → ${link(161, 'story')}</div></aside>`
  )
})
function pairs(text) {
  let a = ['начало', ...text.split(' '), 'конец']
  return a.slice(1).map((w, j) => [a[j], w])
}
const corpusPairs = train.flatMap(pairs),
  dictionary = [...new Set(corpusPairs.map((a) => a[1]))].sort()
function bigram(a, b) {
  let context = corpusPairs.filter((r) => r[0] === a),
    n = context.filter((r) => r[1] === b).length
  return {
    n,
    total: context.length,
    p: dictionary.includes(b) ? (n + 1) / (context.length + dictionary.length) : 0,
  }
}
function perplexity(data) {
  let p = data.flatMap(pairs).map(([a, b]) => bigram(a, b).p)
  return p.includes(0) ? null : exp(-mean(p.map(log)))
}
const validation = ['пёс ест', 'пёс спит', 'пёс играет', 'кот ест']
story([157, 158, 159, 161], 'Может ли пёс есть, если он только спал?', validation, 4, (s, k, pick) => {
  let text = validation[k],
    a = pairs(text),
    v = a.map(([a, b]) => bigram(a, b)),
    p = perplexity([text])
  let generated = [],
    prev = 'начало'
  for (let j = 0; j < 5; j++) {
    let best = dictionary.reduce((u, t) => (bigram(prev, t).p >= bigram(prev, u).p ? t : u))
    if (best === 'конец') break
    generated.push(best)
    prev = best
  }
  return (
    `Корпус из 161 · ${train.join(' / ')}. Пары считаем по словам. Выбери проверочную фразу.` +
    controls(validation, pick) +
    flow(
      [
        [
          'Обучение · считаем переходы',
          `Добавляем начало и конец каждой фразе.${grid(train.map((t) => ['начало', ...t.split(' '), 'конец'].join(',')).join(';'))}Возможные продолжения ${cell(dictionary)}. Начало никогда не цель. Для «пёс» увидели только одно продолжение. Прибавим по одной условной встрече каждому слову словаря.`,
        ],
        [
          'Вероятность каждого перехода',
          a
            .map(
              ([w, t], j) =>
                `<p>${w} → ${t} · ${v[j].p ? `(${v[j].n}+1) / (${v[j].total}+${dictionary.length}) = ${v[j].n + 1}/${v[j].total + dictionary.length} → ${cell(v[j].p)}` : 'слова нет в словаре, вероятность 0'}</p>`,
            )
            .join(''),
        ],
        [
          'Потери и перплексия',
          p
            ? `Берём −ln каждой доли, получаем ${cell(v.map((t) => -log(t.p)))}. Сумма / ${v.length} → ${cell(-mean(v.map((t) => log(t.p))))}. Экспонента среднего → ${cell(p)}. На всех ${corpusPairs.length} переходах обучения получается ${cell(perplexity(train))}. Совпадение фразы с обучающей упрощает проверку.`
            : 'Минус логарифм нуля не даёт конечного числа. Как в Rust, останавливаем расчёт этой метрики (None). Сглаживание действует только внутри словаря.',
        ],
        [
          'Генерация с начала',
          `Каждый раз выбираем наиболее частое продолжение с учётом сглаживания. После «кот» у «ест» и «спит» поровну. Rust при равенстве берёт последнее в порядке словаря. Получаем «${generated.join(' ')}» и маркер конца. Смена проверочной фразы не переучивает счётчики.`,
        ],
      ],
      s,
    ) +
    `<aside><div class="chain">${path(
      [
        [157, 1],
        [158, 2],
        [159, 3],
        [161, 4],
      ],
      k,
    )}</div></aside>`
  )
})
const minigpt = ['Исходный проход', 'Поменять цель', 'Вдвое больше шаг', 'Без причинной маски']
function decoder(k) {
  let ids = [0, 1, k === 1 ? 0 : 1],
    x = states.slice(0, 2),
    rate = k === 2 ? 0.4 : 0.2
  let predictions = x.map((q, j) => {
    let visible = x.slice(0, k === 3 ? 2 : j + 1),
      att = attention(q, visible, visible),
      h = add(q, att[3]),
      p = soft(h),
      target = ids[j + 1],
      grad = p.map((v, l) => (v - (l === target ? 1 : 0)) / 2)
    return { att, h, p, target, loss: -log(p[target]), grad }
  })
  let g = states.slice(0, 2).map((_, r) => [0, 1].map((c) => sum(predictions.map((y) => y.grad[r] * y.h[c]))))
  let weights = x.map((a, j) => add(a, scale(g[j], -rate)))
  let after = predictions.map((y) => soft(weights.map((w) => dot(w, y.h))))
  return { predictions, rate, ids, g, weights, after }
}
story([190, 191, 193, 253], 'Как одна цель меняет веса?', minigpt, 5, (s, k, pick) => {
  let { predictions: a, rate, ids, g, weights, after } = decoder(k)
  return (
    controls(minigpt, pick) +
    `<p>Миниатюра для связи 190–193 с 253. ID 0 и 1 — буквы «а» и «б». Строки [1,0] и [0,1] выбраны вручную. Входные векторы и голова внимания фиксированы. Обучаем только матрицу чтения, как в 193. Шаг ${rate}.</p>
 ${grid('текст,' + ids.join(',') + ';вход,' + ids.slice(0, 2).join(',') + ';цель,' + ids.slice(1).join(','))}` +
    flow(
      [
        [
          'Сдвиг на один символ',
          `Первая позиция должна предсказать ${ids[1]}, вторая ${ids[2]}. ${k === 3 ? 'Диагностика утечки. Первая строка увидит собственную цель во входе справа.' : 'У первой строки виден только первый ключ.'} Берём Q=K=V, делим совпадения на √2.`,
        ],
        [
          'Внимание и остаточное сложение',
          a
            .map(
              (t, j) =>
                `<p>Строка ${j}. Оценки ${cell(t.att[1])} → доли ${cell(t.att[2])}. ${cell(states[j])} + смесь ${cell(t.att[3])} → ${cell(t.h)}.</p>`,
            )
            .join(''),
        ],
        [
          'Потери по словарю',
          `Строки весов [1,0] и [0,1] пока просто читают две координаты как логиты. ${a.map((t) => `<p>Softmax ${cell(t.p)}, цель ${t.target}, −ln выбранной доли → ${cell(t.loss)}.</p>`).join('')}Среднее ${cell(mean(a.map((t) => t.loss)))}.`,
        ],
        [
          'Градиент весов',
          `Для softmax с потерей −ln p цели наклон по логиту равен его доле минус 1 для цели, для остальных равен доле. Делим на 2 из-за среднего. ${cell(a.map((t) => t.grad))}. Умножаем каждый наклон на вход соответствующего веса, складываем по позициям. У первого веса ${a.map((t) => val(t.grad[0]) + ' × ' + val(t.h[0])).join(' + ')} → ${cell(g[0][0])}. Таблица ${cell(g)}.`,
        ],
        [
          'После обновления',
          `Из каждой ячейки вычитаем её наклон × ${rate}. Матрица ${cell(weights)}. Снова берём произведения строк весов с каждым состоянием и softmax → ${cell(after)}. Потери теперь ${cell(-mean(after.map((v, j) => log(v[a[j].target]))))}. Для продолжения берём только последнюю строку. В Rust 253 обучаются и внутренние параметры двух блоков. Там есть позиции, нормализация, несколько голов, нелинейные слои, dropout и AdamW. Их влияние этот расчёт не измеряет.`,
        ],
      ],
      s,
    ) +
    `<aside><div class="chain">${path(
      [
        [190, 1],
        [191, 2],
        [193, 4],
        [253, 5],
      ],
      k,
    )}</div></aside>`
  )
})

// Additional, independently checkable misunderstandings. Do not show conclusions before a prediction.
const traps = {
  1: 'Две ненулевые строки могут дать ноль. Для [1,2] и [−2,1] вклады −2 и 2 взаимно уничтожаются. Нулевая строка тоже даст ноль, но направления у неё нет.',
  2: 'Смена знака разворачивает отрезок. В длине складываются модули, поэтому вертикальный участок не может сократить горизонтальный.',
  3: 'Квадрат длины измеряется в квадратных клетках. Извлечение корня возвращает единицы длины.',
  4: 'Смена порядка точек меняет знак обеих разностей. Квадраты при этом сохраняются.',
  6: 'Удвоение длины умножает и числитель, и знаменатель на два. Для нулевой длины деление невозможно.',
  11: 'Первая строка справа не задаёт первый выход. Прочитай правую матрицу сверху вниз по нужному столбцу.',
  16: 'Каждый наклон измеряет усиление малого изменения. Два последовательных усиления перемножаются. Складывают вклады параллельных путей.',
  20: 'Направление по наклону описывает окрестность текущей точки. Большой шаг способен перенести нас через минимум ещё выше исходной точки.',
  31: 'Большое значение на краю двигает среднее. Центральное число в отсортированном нечётном списке может остаться на месте.',
  40: 'В этом Rust-примере при чётном числе строк берут правую середину. В 031 для обычной медианы брали среднее двух.',
  42: 'Даже не зная тестовых ответов, можно внести утечку. Достаточно изменить центр, используя будущие признаки.',
  48: 'Разные буквы A и K дают остаток 5. Совпадение отпечатков не доказывает тождество содержимого. В уроке Rust используется другой алгоритм.',
  55: 'Смещение участвует с множителем 1 даже при нулевом входе. Нулевой градиент веса на одном объекте не означает, что вес уже оптимален на всей выборке.',
  59: 'Порог меняет решение при готовой вероятности. Переобучать модель для этого не нужно.',
  64: 'Ложная тревога попадает в знаменатель точности, пропуск туда не попадает.',
  65: 'Пропущенные плюсы остаются в знаменателе полноты. Удаление ложной тревоги само по себе её не улучшает.',
  68: 'Порог может превратить обе оценки в один класс. ROC AUC сравнивает сами оценки и даёт полбалла за ничью.',
  78: 'Если прибавить единицу только в числителе, сумма шансов превысит 1. В знаменателе добавляется по одному на каждую запись словаря.',
  98: 'Обученная один раз на всех строках подготовка видела и будущую проверку. В каждом разбиении нужен свой центр.',
  110: 'Две ссылки в графе не требуют двух вычислений квадрата. Но при обратном проходе у узла будут два вклада.',
  116: 'Число 5 задаёт границу только при единичном весе. С положительным весом 2 порог равен 2.5, поэтому вход 3 уже даёт 1.',
  119: 'Если убрать ReLU, противоположные разности взаимно уничтожатся для всех четырёх входов.',
  127: 'В первом шаге общий масштаб наклона сокращается в отношении. На следующих шагах уже влияют накопленные средние.',
  135: 'При выборе максимума сумма окна не сохраняется. Меняется только победитель или его значение.',
  147: 'Длина строки в байтах не равна числу символов. Границы байтовых токенов могут проходить внутри буквы.',
  150: 'Похожая на разделитель последовательность в поле текста не меняет тип этого поля.',
  161: 'Пара знакомых слов с нулевой частотой получает добавку. Отсутствующее в словаре слово её не получает.',
  169: 'Вес задаёт одну долю для всей строки. Если координата нулевая, вклад остаётся нулевым даже при большом весе.',
  171: 'У нуля экспонента 1. Две нулевые оценки дают две единицы, которые делятся на сумму 2. Для полного запрета нужен другой механизм.',
  172: 'Если только обнулить лишние готовые доли, разрешённые не обязательно дадут единицу. Здесь остаток делится на доступную сумму.',
  173: 'Веса нормируются внутри одной строки запроса. Для другой строки меняются запрос и доступные позиции.',
  175: 'Смесь уже содержит часть исходной строки. Остаточный путь всё равно добавляет исходную строку целиком ещё один раз.',
  176: 'Статистику считаем по координатам одной позиции. Признаки соседних токенов не входят в среднее.',
  186: 'Большое положительное число опасно для экспоненты. Вычитание общего максимума сохраняет отношения экспонент и ограничивает наибольшую единицей.',
  190: 'Если подать в качестве цели текущий ID, сеть может копировать вход. Для прогноза нужна следующая позиция.',
  194: 'RMSNorm делит на масштаб без вычитания среднего. Если обе координаты положительные, при положительном усилении они такими и останутся.',
  199: 'Запомнили ключ и значение, но при добавлении позиции доли считаются заново. Новый запрос также читает старые ключи.',
  203: 'Перед чтением приближённого веса целый код нужно умножить на масштаб. Дробные значения при этом могут не восстановиться точно.',
  205: 'Увеличение бюджета помогает, только если нужный фрагмент уже попал в выдачу.',
  208: 'Совпадение слов не проверяет истинность вывода. Проверь каждое утверждение по цитате.',
  253: 'Готовые шансы здесь нужны только для демонстрации сдвига. Настоящие значения в программе зависят от обученных параметров.',
  258: 'Выбор новых адресов не требует заново создавать глобальные записи. В 25-м слое номер источника памяти отличается от номера источника адресов.',
  261: 'Поправки к логитам используются при выборе экспертов. В веса смеси входят исходные положительные оценки.',
  263: 'После первого расхождения оставшиеся черновые ответы обусловлены ошибочным префиксом. Совпадение в конце не спасает хвост.',
  264: 'В численном макете ID выбирается после сведения потоков. Число классов макета нельзя использовать как размер словаря из конфигурации.',
  300: 'Изменение температуры при её положительном значении сохраняет порядок оценок. Меняются доли и вероятность каждого случайного выбора.',
  366: 'Одинаковая фраза имеет разные полномочия в зависимости от источника. Эта проверка приложения не гарантирует, что модель всегда верно понимает чужой текст.',
}
function plot(i, x, y) {
  if (!ranges[i]) return ''
  const [lo, hi] = ranges[i]
  if ([2, 3, 4, 5].includes(i)) {
    let v = i > 3 ? x - 2 : x,
      unit = 90 / max(3, abs(v)),
      b = 46 + unit * 3,
      c = 114 - v * unit
    return `<svg class="plot" viewBox="0 0 310 230" role="img" aria-label="Смещение вправо на 3 и по вертикали на ${v}, прямая соединяет начало с концом"><path d="M10 114H300 M46 5V225" stroke="#93aaa5"/><path d="M46 114H${b}V${c}" stroke="#995511" stroke-width="4" fill="none" stroke-dasharray="6 3"/><path d="M46 114L${b} ${c}" stroke="#086259" stroke-width="3"/><circle cx="${b}" cy="${c}" r="5" fill="#086259"/><text x="${b + 9}" y="${c + 5}">[3, ${val(v)}]</text></svg><p>Пунктир вдоль осей · ${cell(axis(v))}. Сплошная диагональ · ${cell(length2(v))}.</p>`
  }
  if (
    [
      20, 21, 24, 30, 31, 32, 36, 47, 50, 51, 52, 56, 57, 58, 64, 65, 66, 67, 80, 81, 113, 116, 125, 126, 129, 144,
      146, 198, 221, 265, 300, 341,
    ].includes(i)
  ) {
    let lab = labs[i],
      j = i === 116 ? 2 : i === 24 ? 1 : lab.labels.length - 1,
      extract = (o) => (Array.isArray(o[j]) ? o[j][0] : o[j]),
      f = (t) => extract(lab.run(t))
    let a = Array.from({ length: 101 }, (_, t) => +(lo + ((hi - lo) * t) / 100).toFixed(7))
        .concat(x)
        .sort((a, b) => a - b),
      b = a.map(f),
      bot = min(...b),
      top = max(...b)
    let coord = (t, z) => `${24 + ((t - lo) * 352) / (hi - lo)},${154 - (130 * (z - bot)) / (top - bot || 1)}`
    let [cx, cy] = coord(x, extract(y)).split(',')
    return `<p>Как меняется «${esc(lab.labels[j])}»${i === 116 ? ' для входа 3' : ''} при изменении x</p>
  <svg class="plot" viewBox="0 0 400 193" aria-hidden="true"><path d="M24 12V154H376" stroke="#688480" fill="none"/><polyline stroke="#076055" stroke-width="2.5" points="${a.map((v, k) => coord(v, b[k])).join(' ')}" fill="none"/><path stroke="#98420a" stroke-dasharray="3" d="M${cx} 154V${cy}"/><circle cx="${cx}" cy="${cy}" r="6" fill="#98420a"/><text x="24" y="179">${lo}</text><text x="200" y="179">x</text><text text-anchor="end" x="376" y="179">${hi}</text></svg>
  <p>Точка ${cell(x)} → ${cell(extract(y))}. Диапазон отклика на сетке от ${cell(bot)} до ${cell(top)}.</p><details><summary>Числа графика</summary>${a.map((n, k) => `${val(n)} → ${val(b[k])}`).join(' · ')}</details>`
  }
  return ''
}

// Short definitions for direct entry at any lesson. A fixed example stays separate from the adjustable trace.
const terms = [
  [
    /вектор|координат|матрич|матриц/i,
    'Вектор (vector)',
    'Список чисел. Координата — элемент этого списка. В матрице (matrix) такие списки записаны строками одинаковой длины. Первый индекс — строка, второй — столбец.',
  ],
  [
    /модел|нейрон|вес|признак/i,
    'Признак (feature) и вес (weight)',
    'Признак описывает один объект числом. Вес умножает этот признак. Смещение (bias) прибавляется независимо от признаков. В обучении меняют параметры, к которым обычно относятся веса и смещения.',
  ],
  [
    /вероят|шанс|дол[ияю]|распредел/i,
    'Вероятность (probability)',
    'Число от 0 до 1. Доля 0.25 означает четверть или 25%. У распределения по всем взаимоисключающим вариантам сумма равна 1. Из-за округления видимые проценты иногда дают 99.9%.',
  ],
  [
    /градиент|производн|наклон|потер/i,
    'Потери (loss) и градиент (gradient)',
    'Потери — число, которое хотим уменьшить. Производная — наклон, отношение малого изменения результата к вызвавшему его изменению входа в пределе. Градиент собирает такие наклоны по параметрам. Сам он параметры не меняет.',
  ],
  [
    /логит|softmax|сигмоид|экспонент|ln|tanh|log₂|σ/i,
    'Шкалы и функции (scales and functions)',
    'Логит (logit) — оценка до превращения в вероятность. exp(t) — число e ≈ 2.71828 в степени t. ln возвращает эту степень, log₂ использует основание 2. Сигмоида σ(t) = 1/(1+exp(−t)), tanh(t) = 2σ(2t)−1. В softmax берём exp от каждой оценки и делим на сумму по рассматриваемым вариантам.',
  ],
  [
    /токен|эмбеддинг|словар|ID/i,
    'Токен (token), идентификатор (ID) и эмбеддинг (embedding)',
    'Токен — единица разбиения текста. ID — её номер в конкретном словаре. Эмбеддинг — строка признаков по этому номеру. Близкие номера не обязаны давать близкие признаки.',
  ],
  [
    /внимани|запрос.*ключ|KV|QK|attention/i,
    'Внимание (attention)',
    'Запрос (query, Q) описывает, что ищет позиция. По совпадению с ключами (key, K) получаем доли. Значения (value, V) умножаем на эти доли и складываем. Одна голова (head) выполняет один такой независимый расчёт.',
  ],
  [
    /сло[яйе]|активац|нейрон|ReLU|MLP/i,
    'Слой (layer) и активация (activation)',
    'Слой получает числа и вычисляет новые. Промежуточные значения зависят от примера. Функция ReLU(t) заменяет всё ниже нуля нулём. В многослойной сети MLP между линейными преобразованиями стоят такие нелинейные функции.',
  ],
  [
    /TP|TN|ложн|полнот|точност|класс/i,
    'Исходы классификации (classification outcomes)',
    'Плюс означает искомый класс. TP — нашли плюс, FP — ложная тревога, FN — пропустили плюс, TN — правильно отклонили минус. Первая буква показывает верность решения, вторая — сам прогноз.',
  ],
  [
    /обучени|train|провероч|валидац|тест/i,
    'Разбиение (data split)',
    'На обучающей части (train) подгоняем параметры. На проверочной (validation) выбираем настройки. Тест (test) оставляем для оценки уже выбранного решения.',
  ],
]
function definitions(i) {
  const d = inventory.course[i],
    words = [d.title, ...d.walk, labs[i].given, ...labs[i].labels, stories[i]?.title].join(' ')
  let matches = terms.filter(([re]) => re.test(words)).map((t) => t.slice(1))
  const entries = d.terms.map(([label, text]) => [courseTerms.notation(label, i), text])
  return [...entries, ...matches.map(([label, text]) => [esc(label), text])]
    .map(([label, text]) => `<p><b>${label}</b> · ${esc(text)}</p>`)
    .join('')
}
function connections(i) {
  const d = inventory.course[i],
    targets = order.filter((n) => course[n].links.includes(i))
  let detail = (n) => `<p>${link(n, 'guide', end(n))} · ${esc(course[n].example[3].split(':')[0])}</p>`
  return (
    (d.links.length
      ? `<details><summary>Вспомнить расчёты</summary>${d.links.map(detail).join('')}</details>`
      : '') +
    (targets.length
      ? `<details><summary>Где пригодится этот результат</summary>${targets.map((n) => `<p>${link(n)} · ${esc(course[n].walk[2])}</p>`).join('')}</details>`
      : '')
  )
}
const normCases = ['[1, 3]', '[3, 5]', '[2, 2]', '[0, 0]']
story([176, 194, 322], 'Что исчезнет при вычитании среднего?', normCases, 4, (s, k, pick) => {
  let a = [
      [1, 3],
      [3, 5],
      [2, 2],
      [0, 0],
    ][k],
    c = a.map((v) => v - mean(a)),
    v = rms(c),
    u = rms(a)
  let row = (l, r, t) => `<div class="row"><span>${l}</span>${cell(r)}${cell(t)}</div>`
  return (
    controls(normCases, pick) +
    `<p>В каждой строке по два признака. Меняем только первую позицию. Вторая остаётся [9,7]. Обучаемые множители для обеих координат заменены единицами, сдвиги нулями. Предскажи, что сохранится при сдвиге обеих координат на 2.</p>${grid(a.join(',') + ';9,7')}<div class="row head"><span>Первая позиция</span><span>LayerNorm</span><span>RMSNorm</span></div>` +
    [
      row('Что вычитаем', mean(a), 0) + row('После вычитания', c, a),
      row('Квадраты', c.map(sq), a.map(sq)) + row('Сумма пополам', mean(c.map(sq)), mean(a.map(sq))),
      row('Добавить 0.00001 и взять корень', v, u),
      row('Делим обе координаты', ln(a), scale(a, 1 / u)) +
        `<p>Общий сдвиг исчезает при вычитании среднего. Малая добавка спасает от деления на ноль даже на нулевой строке. Вторая позиция не участвует ни в одной сумме первой.</p>`,
    ]
      .slice(0, s)
      .join('')
  )
})
const cells = ['Шаг 1', 'Шаг 2', 'Нулевая рамка', 'Противоположный фильтр']
story([132, 133, 134, 135, 136, 137], 'Как пиксель попадает в несколько окон?', cells, 3, (s, k, pick) => {
  let input = k === 2 ? [0, 1, 3, 2, 4, 0] : [1, 3, 2, 4],
    stride = k === 1 ? 2 : 1,
    filter = k === 3 ? [1, -1] : [-1, 1]
  let offsets = input
      .slice(1)
      .map((_, j) => j)
      .filter((j) => j % stride === 0),
    out = offsets.map((j) => dot(input.slice(j, j + 2), filter))
  return (
    controls(cells, pick) +
    `<p>Возьмём одну строку изображения вместо двумерной сетки. Яркости заданы вручную. Справа от каждого пикселя ищем рост яркости.</p>${grid(input.join(','))}Фильтр ${cell(filter)}, шаг ${stride}.` +
    flow(
      [
        [
          'Положение окна',
          offsets
            .map((j) => grid(input.map((v, l) => (l === j || l === j + 1 ? '!' : '') + v).join(',')))
            .join(''),
        ],
        [
          'Отклик каждого окна',
          offsets
            .map(
              (j, l) => `<p>${input[j]} × (${filter[0]}) + ${input[j + 1]} × (${filter[1]}) = ${cell(out[l])}</p>`,
            )
            .join(''),
        ],
        [
          'Уменьшение',
          `Отклики ${cell(out)}. Для наглядности берём максимум всего ряда → ${cell(max(...out))}. При одинаковых весах и шаге 1 один внутренний пиксель участвует сначала справа, затем слева. Знак его вклада меняется.`,
        ],
      ],
      s,
    )
  )
})
const confusionCases = ['Порог 0.5', 'Поднять до 0.7', 'Опустить до 0.3']
story(
  [61, 62, 63, 64, 65, 66, 67, 70, 902],
  'Как одно решение меняет четыре метрики?',
  confusionCases,
  4,
  (s, k, pick) => {
    let x = thresholds[k],
      { predictions, types, tp, fp, fn, tn, p, r } = counts(x)
    return (
      controls(confusionCases, pick) +
      `<p>Плюс — спам. Для каждого письма считаем оценку ≥ ${x} положительным решением.</p>${grid('Истина,' + truth.join(',') + ';Оценка,' + scores.join(','))}` +
      flow(
        [
          [
            'Решения по письмам',
            grid(
              'Класс,' +
                predictions.join(',') +
                ';Исход,' +
                types.map((t, j) => (t !== counts(0.5).types[j] ? '!' : '') + t).join(','),
            ),
          ],
          [
            'Строки — истина, столбцы — прогноз',
            grid(`истина,плюс,минус;плюс,TP ${tp},FN ${fn};минус,FP ${fp},TN ${tn}`) +
              `Верно ${tp} + ${tn} из 4, доля ${cell((tp + tn) / 4)}.`,
          ],
          [
            'Два разных знаменателя',
            `Среди объявленных плюсов точность P = ${tp}/(${tp}+${fp}). Среди истинных плюсов полнота R = ${tp}/(${tp}+${fn}).${bars(['P', 'R'], [p, r])}`,
          ],
          [
            'Баланс',
            `F1 = 2PR / (P+R). Через счётчики получается ${2 * tp}/(${2 * tp}+${fp}+${fn}) → ${cell((2 * tp) / (2 * tp + fp + fn))}. Сравни пороги 0.3 и 0.7. Доля верных решений одна, но цена ложной тревоги и пропуска может быть разной.`,
          ],
        ],
        s,
      )
    )
  },
)

const policies = [0.5, 0.7, 0.3]
function ppo(p) {
  // Two transitions in states 2 and 3. Both old action probabilities are 0.5.
  let raw = [-0.02 + 0.99 * 0.95, 1],
    center = mean(raw),
    dev = sqrt(mean(raw.map((r) => sq(r - center)))),
    a = raw.map((r) => (r - center) / (dev + 1e-8))
  let ratio = p / 0.5,
    cut = a.map((v) => (ratio > 1.2 && v > 0) || (ratio < 0.8 && v < 0))
  let change = a.map((v, j) => (cut[j] ? 0 : (0.5 * ratio * v * (1 - p)) / 2))
  return { raw, center, dev, a, ratio, cut, change }
}
story(
  [217, 220, 274, 254, 306],
  'Оба действия вели вправо. Почему обновления разные?',
  policies,
  5,
  (s, k, pick) => {
    let p = policies[k],
      { raw, center, dev, a, ratio, cut, change } = ppo(p)
    return (
      controls(
        policies.map((n) => 'Сейчас p = ' + n),
        pick,
      ) +
      `<p>Миниатюра 254. Два перехода вправо, обе старые вероятности 0.5. Оценки ценности всех клеток в начале равны нулю. Меняем только текущий шанс движения вправо для обеих клеток. Сравним отдельные строки таблицы политики (policy) — правила выбора действия.</p>
 ${grid('клетка,2,→,3,→,!4;награда,,−0.02,,1,финиш')}` +
      flow(
        [
          [
            'Сначала конец пути',
            'За вход в цель награда 1. После финиша нет будущего. Ошибка прогноза критика равна 1 − 0. Перед этим за обычный шаг получили −0.02. Как в 254, множители для будущего и переноса ошибки равны 0.99 и 0.95.',
          ],
          [
            'Передаём ошибку назад',
            `Для шага 2 → 3 добавляем к −0.02 величину 0.99 × 0.95 × 1. Преимущества по порядку действий ${cell(raw)}. Критик прибавляет их к прежним нулевым ценностям для получения целей.`,
          ],
          [
            'Сравниваем с группой',
            `Среднее ${cell(center)}. Корень среднего квадрата отклонений ${cell(dev)}. Из каждого преимущества вычитаем среднее, делим на этот корень плюс 10⁻⁸ → ${cell(a)}. Первое преимущество положительно до нормализации, но ниже среднего.`,
          ],
          [
            'Ограничение PPO-Clip',
            `Отношение нового шанса к старому ${p}/0.5 = ${cell(ratio)}. При положительном преимуществе перестаём поощрять рост выше 1.2, при отрицательном — снижение ниже 0.8. Какие обновления актора обнулены? ${cell(cut.map(yn))}. Это граница вклада в обучение, а не запрет самой вероятности.`,
          ],
          [
            'Один шаг по двум строкам',
            `Для действия вправо наклон логарифма шанса равен 1−${p}. Для открытых строк прибавляем к логиту 0.5 × отношение × преимущество × наклон / 2. Получаем добавки ${cell(change)}. Новые вероятности ${cell(change.map((v) => sig(odds(p) + v)))}. Критик отдельно добавляет 0.5 × (цель−0) / 2 → ${cell(scale(raw, 0.25))}. В программе собирают 256 переходов и проходят группу 8 раз.`,
          ],
        ],
        s,
      )
    )
  },
)
const rules = ['Только обучение', 'Подмешать проверку', 'Подмешать тест']
story(
  [39, 40, 42, 43, 54, 95, 98, 99, 241, 903],
  'Когда проверка начинает учить модель?',
  rules,
  4,
  (s, k, pick) => {
    let rows = [[2, 4, 6], [12], [100]],
      fit = k === 0 ? rows[0] : rows[0].concat(rows[k]),
      c = mean(fit),
      targets = [12, 100]
    return (
      controls(rules, pick) +
      `<p>Будем предсказывать одно число для всех объектов. Среднее константной модели подбирают по ответам на обучении. Заранее отложили проверку для выбора и тест для итогового отчёта. Можно ли верить меньшей ошибке, если подсмотреть отложенные ответы?</p>
 ${grid('обучение,2,4,6;проверка,12;тест,100')}` +
      flow(
        [
          [
            'Какие строки доступны?',
            `В расчёт центра попали ${cell(fit)}. ${k ? 'В эту ветвь намеренно внесена утечка.' : 'Оба отложенных ответа скрыты от обучения.'}`,
          ],
          [
            'Подгонка',
            `Сумма ${sum(fit)} / ${fit.length} → ${cell(c)}. Этот прогноз фиксируем до измерения ошибок.`,
          ],
          [
            'Проверка',
            `Абсолютная ошибка |${val(c)} − 12| → ${cell(abs(c - targets[0]))}. Если использовали 12 при подгонке, оптимистичную оценку можно получить и без полезных признаков.`,
          ],
          [
            'Тест',
            `|${val(c)} − 100| → ${cell(abs(c - targets[1]))}. При честном обучении среднее 4 и ошибка 96. Подмешивание 100 уменьшает её за счёт знания самого теста. Даже подготовку признаков в 098 нужно повторять внутри каждого обучающего разбиения.`,
          ],
        ],
        s,
      )
    )
  },
)
const heads = ['Исходные', 'Увеличить вторую оценку', 'Поменять предпочтение', 'Убрать разницу']
story(
  [280, 283, 284, 285, 286, 288, 303, 307, 309],
  'Когда правильный ответ и предпочтение расходятся?',
  heads,
  4,
  (s, k, pick) => {
    let z = [0, k === 1 ? 2 : 1],
      chosen = k === 2 ? 0 : 1
    if (k === 3) z[1] = 0
    let p = soft(z),
      diff = z[chosen] - z[1 - chosen],
      q = sig(diff),
      d = 1 - q,
      next = add(z, chosen ? [-d, d] : [d, -d])
    return (
      controls(heads, pick) +
      `<p>Задача «удвой 3». Условный оценщик ставит ответам «5» и «6» баллы ${cell(z)}. В разметке лучше «${5 + chosen}». Обучаем два балла по одной паре как в 283, здесь шаг 1.</p>` +
      flow(
        [
          [
            'Независимая проверка',
            `2 × 3 = 6. Вознаграждения точной проверки ${cell([0, 1])}. ${chosen ? 'Пара согласуется с арифметикой.' : 'Внесли ошибку в разметку предпочтения.'}`,
          ],
          [
            'Шанс предпочитаемого',
            `Доли softmax по баллам ${cell(p)}. У выбранного разрыв ${cell(diff)}, поэтому его шанс 1/(1+exp(−разрыв)) → ${cell(q)}. Потеря −ln шанса → ${cell(-log(q))}.`,
          ],
          [
            'Обучение оценщика',
            `У предпочитаемого балла градиент равен шансу минус 1, у другого противоположный. После вычитания градиента выбранный балл увеличится на ${cell(d)}, второй уменьшится на столько же. Получаем ${cell(next)}.`,
          ],
          [
            'Что именно улучшилось?',
            `Шанс предпочитаемого стал ${cell(soft(next)[chosen])}. ${chosen ? 'Это согласуется с независимой проверкой на этой паре.' : 'Шанс неверного ответа вырос. Меньшая потеря по разметке не гарантирует верного решения.'} В 284 оценка служит наградой для другой модели, в 285 политика обучается непосредственно по паре с учётом опорной модели.`,
          ],
        ],
        s,
      )
    )
  },
)
