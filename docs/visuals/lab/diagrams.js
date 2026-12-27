// Each frame should be readable by itself, including on a direct link.
const startWith = {
  55: 'По точкам (0, 1), (1, 3), (2, 5), (3, 7), (4, 9) найди прибавку к ответу при увеличении x на 1. Каким будет прогноз при x = 5?',
  149: 'В словаре этого урока ID от 0 до 255 совпадают с байтами. Номера выше — фрагменты из нескольких байтов. Начни с 267 и следующего за ним пробела.',
  264: 'Выбери последний текстовый токен. У него есть ID — одно целое число. Где появится первая строка признаков и сколько в ней чисел?',
  1: 'Вектор (vector) здесь просто массив. Выбери первый столбец. Что даст одно количество, умноженное на свою цену?',
  2: 'Сначала посчитай горизонтальные рёбра сетки. Затем отдельно посчитай вертикальные.',
  3: 'Сравни путь по улицам с прямым отрезком. Для квадрата со стороной 3 площадь равна 3 × 3.',
  10: 'Выбери «?» в правом столбце y. В каждой строке A свои множители для одних и тех же чисел 5 и 6.',
  167: 'Выбери «?» в столбце y. Матрица A здесь задаёт веса проекции, x — признаки позиции, y — её запрос Q.',
  11: 'Выбери «?» в матрице C. Номер строки укажет на строку A, номер столбца — на столбец B. Индексы от нуля.',
  173: 'Здесь одна строка служит запросом Q, ключом K и значением V. Выбери «спит» и закрой всё справа. Сколько строк участвует в расчёте?',
}
const badge = (t) => `<div class="cap">${esc(t)}</div>`
const formula = (t) => `<div class="equation">${esc(t)}</div>`
const item = (v, active = false) => `<span class="tile ${active ? 'live' : ''}">${esc(v)}</span>`

const stripItems = (arr, j = -1) =>
  courseMath.numeric([arr])
    ? courseMath.array([arr], { mark: (_, k) => (k === j ? 'mx-left' : '') })
    : `<div class="rack">${arr.map((v, k) => item(v, k === j)).join('')}</div>`
const tableOf = (rows, test = () => false) =>
  courseMath.numeric(rows)
    ? courseMath.array(rows, { mark: (r, c) => (test(r, c) ? 'mx-left' : '') })
    : `<div class="cells matrix" style="--width:${max(...rows.map((r) => r.length))}">${rows.map((r, j) => `<div>${r.map((v, k) => item(v, test(j, k))).join('')}</div>`).join('')}</div>`
function sequence(i, s) {
  const {
    example: [, input, mid, out],
    walk: [intro, ops],
  } = course[i]
  const split = (t) => [t.slice(0, t.indexOf(':')), t.slice(t.indexOf(':') + 1)]
  const chunk = (label, data) => `<div class="chunk">${badge(label)}${grid(data)}</div>`
  const raw = s ? ops.split('~')[s - 1] : intro
  const data = raw?.split('@')[1] || (s === 1 ? firstFrames[i] : null)
  if (s === end(i)) return chunk(...split(out))
  if (!s) return chunk(...split(input)) + (data && data !== split(input)[1] ? chunk('Обозначения', data) : '')
  // Some traces need a lookup table or a second input as well as the current step.
  if (data && ((i === 251 && s === 1) || (i === 271 && s === 2) || (i === 902 && s === 2)))
    return chunk(...split(mid)) + chunk('Расчёт', data)
  if (data && i === 258) return chunk(['', 'Full · слой 20', 'Reindex · слой 24', 'Reuse · слой 25'][s], data)
  if (data) return chunk('Расчёт', data)
  return chunk(...split(mid))
}

function basket(s) {
  return (
    courseMath.pairs(s === 0 ? -1 : min(2, s - 1), {
      route: (j) => href(1, 'guide', j + 1),
      visible: min(2, s),
      total: s === 4,
    }) +
    (s === 4 ? `<div class="ribbon"><span style="width:20%">2</span><span style="width:80%">8</span></div>` : '')
  )
}
function distanceView(i, s) {
  const v = i === 2 ? -4 : 4,
    a = i === 4 ? [1, 2] : [0, 0],
    b = [a[0] + 3, a[1] + v]
  const y = v > 0 ? 187 : 37,
    z = 224 - y,
    diag = i !== 2,
    last = s === end(i)
  const msg = last
    ? ['3 + 4 = 7', '√(9 + 16) = 5', '3² + 4² = 25', '√25 = 5'][i - 2]
    : s === 2
      ? i === 4
        ? '3² + 4² = ?'
        : diag
          ? '9 + 16 = 25'
          : '3 + 4 = ?'
      : s === 1
        ? i === 3
          ? '3² = 9    4² = 16'
          : i === 2
            ? 'Вправо на 3'
            : 'Смещение [3, 4]'
        : diag
          ? 'По прямой · ?'
          : 'Вдоль осей · ?'
  return `<svg viewBox="0 0 360 224" class="figure" role="img" aria-label="Из ${a} в ${b}, по горизонтали 3 и по вертикали ${v}">
 <path d="${Array.from({ length: 7 }, (_, j) => `M${67 + j * 37.5} 9V215`).join('') + Array.from({ length: 5 }, (_, j) => `M44 ${37 + j * 37.5}H317`).join('')}" stroke="#cdd4f1" stroke-width="1.1"/>
 <path d="M104.5 ${y}H217V${z}" fill="none" stroke="#5257e1" stroke-width="4" ${diag ? 'stroke-dasharray="6 4"' : ''}/>
 ${diag ? `<path d="M104.5 ${y}L217 ${z}" stroke="#e17521" stroke-width="4"/>` : ''}
 <g fill="#283377" font-size="16" font-weight="600"><circle cx="104.5" cy="${y}" r="6"/><circle cx="217" cy="${z}" r="6"/>
 <text x="37" y="${y + 5}">${val(a)}</text><text x="232" y="${z + 5}">${val(b)}</text><text x="157" y="${y + (diag ? 23 : -12)}">3</text><text x="226" y="116">${v}</text></g></svg>${formula(msg)}`
}

function matrixView(i, s) {
  const A = [
    [1, 2, 3],
    [4, 5, 6],
  ]
  const transpose = (M) => M[0].map((_, c) => M.map((row) => row[c]))
  if (i === 8) {
    const index = s === 1 ? 3 : 5
    return (
      badge(s === 0 ? '2 строки × 3 столбца' : 'Строка 1 · столбец ' + (index - 3)) +
      courseMath.array(A, { mark: (r, c) => (3 * r + c === index ? 'mx-out' : r === 1 ? 'mx-left' : '') }) +
      (s
        ? `<div class="mx-memory">${['Индекс', 'Число']
            .map(
              (l, j) =>
                `<b>${l}</b>` +
                A.flat()
                  .map((x, k) => `<span class="${k === index ? 'mx-out' : ''}">${j ? x : k}</span>`)
                  .join(''),
            )
            .join('')}</div>` + formula(['', '1 × 3 = 3', '3 + 2 = 5', 'A[1, 2] = память[5] = 6'][s])
        : '')
    )
  }
  if (i === 9 || i === 13) {
    const X =
        i === 9
          ? A
          : [
              [1, 2],
              [3, 4],
            ],
      T = transpose(X)
    const row = s === 2 ? 1 : 0
    const reveal = i === 13 ? s >= 2 : s > 2
    const caption =
      i === 9
        ? reveal
          ? 'Форма изменилась, чисел по-прежнему 6'
          : `Строка ${row} → столбец ${row}`
        : s === 1
          ? 'Суммы до перестановки'
          : s === end(i)
            ? 'Суммы после перестановки'
            : 'Перестановка осей'
    const show = (Y, name, f) =>
      `<span class="mx-part"><span class="mx-name">${name}</span>${courseMath.array(Y, { mark: f })}<span class="mx-shape">${Y.length} × ${Y[0].length}</span></span>`
    const pair = `<div class="mx-line">${show(X, 'A', (r) => (r === row ? 'mx-left' : ''))} → ${show(
      T.map((a) => a.map((v, c) => (reveal || i === 13 || s > c ? v : '?'))),
      'Aᵀ',
      (_, c) => (row === c ? 'mx-left' : ''),
    )}</div>`
    if (i === 13 && (s === 1 || s === end(i)))
      return (
        badge(caption) +
        courseMath.product(s === 1 ? X : T, [[1], [1]], 0, { trace: false }) +
        formula((s === 1 ? X : T).map((row) => row.join(' + ') + ' = ' + sum(row)).join('   ·   '))
      )
    return badge(caption) + pair
  }
  const n = i === 11 ? 2 : 1,
    index = min(2 * n - 1, max(0, s - 1))
  const config = { link: (r, c) => href(i, 'guide', 1 + r * n + c), visible: s, short: s > 0 && s < end(i) }
  return i === 167
    ? courseMath.product(
        [
          [1, 0],
          [0, 0.5],
        ],
        [[1], [2]],
        index,
        config,
      )
    : courseMath.sample(i, index, config)
}
function combine(i, s) {
  const residual = i === 175
  const x = residual ? [1, 2] : [1, 0],
    y = residual ? [0.2, -0.5] : [0, 2]
  const scaled = (v, f) => v.map((t) => t * f)
  const a = scaled(x, residual ? 1 : 0.25),
    b = scaled(y, residual ? 1 : 0.75)
  const part = (title, vector, mark) =>
    `<span class="mx-part"><span class="mx-name">${title}</span>${courseMath.array([vector], { mark: (_, c) => (!residual || s === c + 1 || s === end(i) ? mark : '') })}</span>`
  const line = (...pieces) =>
    `<div class="mx-line mx-combine">${pieces.map((t) => (t === '+' || t === '=' || t === '×' ? '<span class="mx-op">' + t + '</span>' : t)).join(' ')}</div>`
  if (!residual && s > 0 && s <= 2) {
    const f = s === 1 ? 0.25 : 0.75
    return (
      line(
        f,
        '×',
        part('V' + (s === 1 ? '₀' : '₁'), s === 1 ? x : y, 'mx-left'),
        '=',
        part('Вклад', s === 1 ? a : b, 'mx-out'),
      ) + formula((s === 1 ? x : y).map((v) => `${f} × ${v} = ${f * v}`).join('   ·   '))
    )
  }
  if (!residual && !s) return line(part('V₀ · доля 0.25', x, 'mx-left'), part('V₁ · доля 0.75', y, 'mx-right'))
  const t = a.map((v, j) => v + b[j])
  const eq = line(
    part(residual ? 'Вход' : 'Вклад 0', a, 'mx-left'),
    '+',
    part(residual ? 'Поправка' : 'Вклад 1', b, 'mx-right'),
    '=',
    part(
      'Сумма',
      t.map((v, j) => (s === end(i) || (residual && s > j) ? v : '?')),
      'mx-out',
    ),
  )
  return (
    eq +
    (s && s !== end(i)
      ? formula(
          a
            .map((v, j) => `${v} ${b[j] < 0 ? '−' : '+'} ${abs(b[j])} = ${t[j]}`)
            .filter((_, j) => !residual || s === j + 1)
            .join('   ·   '),
        )
      : '')
  )
}

const views = { 1: basket }
for (const i of [2, 3, 4, 5]) views[i] = (s) => distanceView(i, s)
for (const i of [8, 9, 10, 11, 13, 167]) views[i] = (s) => matrixView(i, s)
for (const i of [169, 175]) views[i] = (s) => combine(i, s)
const hasDiagram = (i) => !!views[i],
  diagram = (i, s, k) => views[i]?.(s, k)

// Same four observations for all threshold experiments, with the denominator marked by membership.
function thresholdFigure(i, x) {
  const { types, predictions } = counts(x)
  const inSet = types.map((c) => (i === 64 ? c.endsWith('P') : i === 65 ? ['TP', 'FN'].includes(c) : true))
  const axis = `<div class="threshold" style="--limit:${100 * x}%">
 ${scores.map((v, j) => `<div><div style="height:${v * 100}%"><span>${v}</span></div></div>`).join('')}
 <b>≥ ${x}</b></div>`
  return `<section class="sensor">
 ${badge('Порог срабатывания · ' + x)}${axis}
 <table><tbody>${[
   ['Истина', truth],
   ['Ответ', predictions],
   ['Исход', types],
 ]
   .map(
     ([label, arr]) =>
       `<tr><th scope="row">${label}</th>${arr.map((v, j) => `<td class="${!inSet[j] ? 'skip' : types[j][0] === 'F' ? 'marked' : ''}">${v}</td>`).join('')}</tr>`,
   )
   .join('')}</tbody></table>
 <p>${types.map((t, j) => `${j + 1} · ${{ TP: 'найдено', FP: 'ложная тревога', FN: 'пропуск', TN: 'верное молчание' }[t]}`).join('　')}</p>
 ${i >= 63 && i <= 65 ? formula(`${['Все ответы', 'Только тревоги', 'Реальные события'][i - 63]} · ${types.filter((t, j) => inSet[j] && t[0] === 'T').length} / ${inSet.filter(Boolean).length}`) : ''}
 </section>`
}
views[62] = (s) =>
  s === end(62)
    ? thresholdFigure(62, 0.5)
    : badge('Сравни с порогом 0.5') +
      tableOf(
        [
          ['Цель', ...truth],
          ['Шанс', ...scores],
          ['Ответ', ...counts(0.5).predictions.map((v, j) => (s > 1 || (s === 1 && j < 2) ? v : '?'))],
        ],
        (r, c) => s && c && r === 2 && (s === 1 ? c < 3 : c >= 3),
      )
function parabola(i, s) {
  const slope = i === 14,
    offset = slope ? 0 : 3,
    X = (t) => 28 + 53 * t,
    Y = (t) => 180 - 9 * sq(t - offset)
  const p = slope ? 3 : 0
  const second = slope
    ? 3 + [1, 1, 0.1, 0.001, 0.001][s]
    : ({ 20: [0, 0, 0.6, 0.6], 21: [0, 1.2, 1.92, 1.92], 24: [0, 0.06, 0.6, 6.6] }[i][s] ?? 0)
  const a = [X(p), Y(p)],
    b = [X(second), Y(second)]
  const caption =
    slope && s === 4
      ? 'h → 0 · наклон → 6'
      : slope
        ? `x = 3  →  ${second}  ·  h = ${val(second - 3)}`
        : `Вес ${second}  ·  потери ${val(sq(second - 3))}`
  const curve = Array.from({ length: 69 }, (_, j) => j / 10)
    .map((t) => [X(t), Y(t)])
    .join(' ')
  return (
    badge(slope ? 'Выход x²' : 'Потери (вес − 3)²') +
    `<svg class="figure" viewBox="0 0 410 215" role="img" aria-label="${caption}">
 <path d="M28 10V180H402" fill="none" stroke="#828eb6"/>
 ${Array.from({ length: 7 }, (_, j) => `<text x="${X(j)}" y="202" text-anchor="middle" fill="#435078" font-size="15">${j}</text>`).join('')}
 <polyline points="${curve}" fill="none" stroke="#5059d7" stroke-width="3"/>
 <path d="M${a} H${b[0]}V${b[1]} M${b}V180" stroke="#a64d19" stroke-width="2" stroke-dasharray="4" fill="none"/>
 <path d="M${a}L${b}" stroke="#cb6018" stroke-width="3"/>
 <circle cx="${a[0]}" cy="${a[1]}" r="6" fill="#5059d7"/>
 <circle cx="${b[0]}" cy="${b[1]}" r="6" fill="#cb6018"/></svg>${formula(caption)}`
  )
}
for (const i of [14, 20, 21, 24]) views[i] = (s) => parabola(i, s)
function towers(label, arr, j = -1) {
  const height = max(1, ...arr.map(abs))
  return (
    badge(label) +
    `<div class="towers">${arr.map((n, k) => `<div ${k === j ? 'class="chosen"' : ''}><b>${val(n)}</b><i style="height:${max(3, (86 * abs(n)) / height)}px"></i></div>`).join('')}</div>`
  )
}
for (let i of [
  30, 31, 33, 36, 50, 51, 52, 55, 56, 57, 58, 59, 63, 64, 65, 68, 70, 80, 81, 85, 87, 88, 102, 105, 106, 108, 116,
  128, 129, 130, 135, 136, 138, 171, 172, 174, 186, 190, 192, 200, 203, 249, 265, 300, 301, 324,
]) {
  views[i] = (s) => {
    let [, input, , output] = course[i].example
    const chart = (t) => {
      const [label, data] = [t.slice(0, t.indexOf(':')), t.slice(t.indexOf(':') + 1)]
      const values = data
        .replace(/^#/, '')
        .split(',')
        .map((t) => Number(t.replace(/^!?≈?/, '').replace('−', '-')))
      if (
        !data.includes('≈') &&
        values.length >= 2 &&
        values.length <= 10 &&
        values.every((v) => Number.isFinite(v) && v >= 0)
      )
        return towers(label, values)
      return badge(label) + grid(data)
    }
    if (s === end(i)) return chart(output)
    return s ? sequence(i, s) : chart(input)
  }
}
function graphFlow(labels, values, idx, converging = false) {
  return `<div class="nodes">${labels.map((n, j) => `${j ? (converging && j === 2 ? '<span>←</span>' : '<span>→</span>') : ''}<div ${j === idx ? 'class="live"' : ''}><small>${esc(n)}</small><b>${esc(values[j])}</b></div>`).join('')}</div>`
}
views[110] = (s) =>
  graphFlow(['Вход', 'Квадрат', 'Две ссылки'], [2, s ? 4 : '?', s >= 2 ? '4 + 4' : '?'], s) +
  formula(s === end(110) ? '4 + 4 = 8' : 'a = x × x')
views[111] = (s) =>
  badge('Прямой проход') +
  graphFlow(['x', 'a = x²', 'a + a'], [2, 4, 8]) +
  badge('Обратный проход') +
  graphFlow(['Выход', 'По a', 'По x'], [1, s ? '1 + 1' : '?', s > 1 ? '2 × 4' : '?'], s)
views[112] = (s) =>
  badge('Два аргумента, один источник') +
  graphFlow(['x слева', 'x × x', 'x справа'], [3, 9, 3], 1, true) +
  formula(s ? 'Вклады 3 и 3' : 'x = 3') +
  (s === end(112) ? formula('3 + 3 = 6') : '')
views[120] = (s) =>
  graphFlow(['Вход', 'Ветви', 'Выход'], ['x=2, y=3', s ? '2×3 и 2' : 'xy и x', s > 1 ? '6 + 2' : '?'], s)
for (let i of [82, 84, 89])
  views[i] = (s) => {
    if (i === 89)
      return (
        badge('Три проверки для 2.5') +
        tableOf([['≥ 1', '≥ 2', '≥ 4'], s ? ['да', 'да', 'нет'] : ['?', '?', '?']]) +
        (s === end(i) ? formula('2 против 1') : '')
      )
    return (
      badge(i === 82 ? 'Признак и метка' : 'Значение признака') +
      (i === 82
        ? tableOf([
            [1, 2, 3, 4],
            ['−', '−', '+', '+'],
          ])
        : formula('3.5')) +
      `<div class="fork"><b>Меньше 2.5?</b><div>↙　　　　↘</div>${stripItems(['Да · −', 'Нет · +'], s && i === 84 ? 1 : -1)}</div>`
    )
  }

// The words name the rows of the fixed numeric example, not tokens from a loaded model.
function attentionView(s) {
  const n = s <= 1 ? 0 : s <= 3 ? 1 : 2,
    a = states.slice(0, n + 1),
    [raw, z, w, out] = causal(n)
  const label = ['Кот', 'спит', 'тихо']
  const allowed = s > 0,
    read = s === 1 || s >= 3
  const nav = label
    .map(
      (v, j) =>
        `<a href="${href(173, 'guide', [1, 2, 4][j])}" class="pill ${allowed && n === j ? 'on' : ''}">${v}<br>${val(states[j])}</a>`,
    )
    .join('')
  if (!allowed)
    return (
      badge('Условные токены · два признака') +
      `<div class="wordrow">${nav}</div>` +
      badge('Какие ключи доступны каждой строке?') +
      tableOf(
        [['', 'Кот', 'спит', 'тихо'], ...label.map((v, r) => [v, ...label.map((_, c) => (c <= r ? '✓' : '×'))])],
        (r, c) => r > 0 && c === r,
      )
    )
  const ex = z.map((v) => exp(v - max(...z)))
  return (
    badge('Выбери строку запроса') +
    `<div class="wordrow">${nav}</div>` +
    badge('Запрос ' + val(states[n]) + ' × ключи') +
    `<div class="scores">${label.map((v, j) => `<div><b>${v}</b><span>${j > n ? '× закрыто' : states[n].map((x, h) => `${x}×${states[j][h]}`).join(' + ') + ` = ${raw[j]}`}</span></div>`).join('')}</div>` +
    formula('Делим на √2 → ' + val(z)) +
    (read
      ? `<div class="calc">
 ${badge('Доли внимания · softmax')}
 <div>Вычти максимум ${val(max(...z))}.<br>Останется ${cell(z.map((t) => t - max(...z)))}.</div>
 <div>exp → ${cell(ex)}. Сумма ${cell(sum(ex))}.</div>
 ${bars(label, w)}
 <small>Доля = exp / сумма</small></div>
 ${s === 4 ? '' : `<div class="calc">${badge('Вклад каждого V по столбцам')}${[0, 1].map((c) => `<div>${w.map((p, j) => `${val(p)} × ${a[j][c]}`).join(' + ')} → <b>${val(out[c])}</b></div>`).join('')}</div>`}`
      : '')
  )
}
views[173] = attentionView
views[199] = (s) => {
  const [r, z, w, out] = cached(1)[1]
  return (
    badge('Память одного слоя') +
    tableOf(
      [
        ['Источник', 'K', 'V'],
        ['Кэш', val(keys[0]), val(values[0])],
        ...(s ? [['Новая', val(keys[1]), val(values[1])]] : []),
      ],
      (r, c) => r === 2,
    ) +
    (s ? formula('Запрос [0, 1]') : '') +
    (s >= 2 ? formula('Q · K → ' + val(r)) : '') +
    (s >= 3 ? formula('После деления → ' + val(z)) : '') +
    (s >= 4 ? bars(['Кэш', 'Новая'], w) : '') +
    (s >= 5 ? tableOf(values.slice(0, 2).map((v, j) => scale(v, w[j]).map(val))) : '') +
    (s === end(199) ? formula('Сумма → ' + val(out)) : '')
  )
}
views[147] = (s) => {
  const letters = [...'кот 🐈']
  return (
    badge('Символы и байты UTF-8') +
    `<div class="bytes">${letters
      .map(
        (t, j) =>
          `<div><b>${t === ' ' ? '·' : t}</b>${
            (s && j < 3) || s >= 2
              ? utf(t)
                  .map((n) => item(n))
                  .join('')
              : item('?')
          }</div>`,
      )
      .join('')}</div>` +
    formula(s === end(147) ? '6 + 1 + 4 = 11 байтов' : '· обозначает пробел')
  )
}
views[148] = (s) =>
  badge('Исходные символы') +
  stripItems([...'abab']) +
  (s ? badge('Соседние пары') + stripItems(['ab', 'ba', 'ab']) : '') +
  (s >= 2 ? formula('ab → 256') : '') +
  (s === end(148) ? stripItems([256, 256]) : '')
views[149] = (s) => {
  const t = tokenize('кот 🐈 спит')
  return (
    badge('Пробелы отмечены точкой') +
    formula('кот·🐈·спит') +
    `<div class="pieces">${t.tokens.map((id, j) => `<div><b>ID ${id}</b><span>${s > 1 || (s && j < 2) ? t.pieces[id].join(' · ') : '?'}</span></div>`).join('')}</div>` +
    (s === end(149) ? formula(t.restored) : '')
  )
}
views[151] = (s) => {
  const texts = ['кот спит', 'кот играет', '🐈 спит']
  return (
    badge('Один словарь BPE') +
    tableOf([
      ['Текст', 'Байты', 'Токены'],
      ...texts.map((t, j) => [t, s > j ? utf(t).length : '?', s > j ? tokenize(t).tokens.length : '?']),
    ])
  )
}
views[154] = (s) =>
  badge('Словарь · ID → признаки') +
  tableOf([
    ['ID', 'x', 'y'],
    [1, 0.8, 0.2],
    [2, 0.7, 0.3],
  ]) +
  badge('Читаем по индексам 1, 2, 1') +
  tableOf(
    [1, 2, 1].map((id) => [id, '→', s ? (id === 1 ? '[0.8, 0.2]' : '[0.7, 0.3]') : '?']),
    (r, c) => c !== 1 && r !== 1,
  )
for (let i of [179, 243, 132, 134, 135, 137, 262])
  views[i] = (s) => {
    const src = course[i].example[1]
      .split(':')[1]
      .split(';')
      .map((r) => r.split(',').map((x) => +x.replace('!', '')))
    let sz = i === 262 ? 3 : 2
    const body = src
      .map((r, j) =>
        r
          .map(
            (v, k) =>
              `<span style="--level:${(v / max(...src.flat())) * 0.8}" class="${i === 179 || i === 262 ? ((floor(j / sz) + floor(k / sz)) % 2 ? '' : 'patch') : ''}">${v}</span>`,
          )
          .join(''),
      )
      .join('')
    return (
      badge(course[i].example[1].split(':')[0]) +
      `<div class="pixels" style="--cols:${src[0].length}">${body}</div>` +
      (s ? stage(course[i].example[2]) : '') +
      (s === end(i) ? stage(course[i].example[3]) : '')
    )
  }
views[255] = (s) =>
  badge('Входные ID') +
  stripItems([10, 11, 12, 13]) +
  badge('Локальное окно · три места') +
  stripItems(
    [
      ['?', '?', '?'],
      [10, 11, 12],
      [11, 12, 13],
      [12, 13, 14],
      [12, 13, 14],
    ][s],
    s ? 2 : -1,
  ) +
  formula(s > 2 ? 'Decode · один новый ID 14' : 'Prefill · заполняем память')
views[264] = (s) => {
  const detail = [0, 3, 6, 9, 10, 13, 16, 18][s]
  const part = s === 2 || s === 5 ? 4 : s === 3 ? 2 : s === 4 ? 3 : s >= 6 ? 5 : 0
  return `<div class="modelpath">${[
    ['Вход', 'Текст или патчи'],
    ['Представление', '5120 признаков'],
    ['Слои 0…19', 'Окно и сжатие'],
    ['Слои 20…39', 'Чтение памяти'],
    ['Внутри слоя', 'Общая ветвь и эксперты'],
    ['Выходная матрица', s === end(264) ? '129 280 оценок' : 'По оценке на токен'],
  ]
    .map(
      ([title, t], j) =>
        `<div ${j === (s === 1 ? 1 : part) ? 'class="live"' : ''}><b>${title}</b><span>${t}</span></div>`,
    )
    .join(
      '<span>↓</span>',
    )}</div><p>${link(264, 'architecture', detail, s === 3 ? 14 : 25, detail ? 'Развернуть этап · ' + architecture.titles[detail] : 'Открыть всю архитектуру →')}</p>`
}

// Data and model share the same coordinates. The two test inputs lie past the dashed line.
views[55] = (s, t = 0) => {
  const { w, b } = fitLine(t)
  const X = (x) => 30 + x * 55,
    Y = (y) => 218 - 14 * y
  return (
    badge('По горизонтали вход · по вертикали цель') +
    `<svg class="figure" viewBox="0 0 400 250" role="img" aria-label="Обучающие пары (0,1), (1,3), (2,5), (3,7), (4,9). Тест при x = 5, 6">
 <path d="M30 8V218H384" fill="none" stroke="#7180ad"/>
 <path d="M${X(4.5)} 15V222" stroke="#7180ad" stroke-dasharray="4"/>
 ${[0, 1, 2, 3, 4, 5, 6]
   .map((x) => {
     const y = 2 * x + 1
     return `<text x="${X(x)}" y="239" font-size="15" fill="#435078" text-anchor="middle">${x}</text>
 ${
   x < 5 || (s >= 3 && x === 5) || s === 4
     ? `<circle cx="${X(x)}" cy="${Y(y)}" r="6" fill="${x < 5 ? '#414ac8' : '#0a725c'}"/>
 <text x="${X(x)}" y="${Y(y) - 13}" text-anchor="middle" fill="#273774" font-size="16">${y}</text>`
     : ''
 }`
   })
   .join('')}
 ${s ? '<path d="M30 148H360" stroke="#a25118" stroke-width="2.5" stroke-dasharray="8 5"/>' : ''}
 ${s === 2 ? `<path d="M30 ${Y(b)}L${X(4)} ${Y(4 * w + b)}" stroke="#414ac8" stroke-width="3"/>` : ''}
 ${s >= 3 ? `<path d="M30 204 L${X(s === 3 ? 5 : 6)} ${Y(s === 3 ? 11 : 13)}" stroke="#414ac8" stroke-width="3"/>` : ''}
 </svg>${formula(['Обучение x = 0…4', 'Пунктир · постоянный прогноз 5', `Прогноз · ${val(w)} × x + ${val(b)}`, 'Прямая · 2 × 5 + 1 = 11', 'При x = 6 получаем 13 и 5'][s])}`
  )
}
views[116] = (s) =>
  badge('Вход z') +
  stripItems([-2, 0, 2]) +
  `<div class="down">↓</div>` +
  formula('ReLU(z) = max(0, z)') +
  `<div class="down">↓</div>` +
  stripItems(s ? [0, 0, s >= 2 ? 2 : '?'] : ['?', '?', '?'], s === 1 ? 0 : s === 2 ? 2 : -1)
for (const i of [
  25, 26, 27, 29, 39, 42, 61, 67, 70, 95, 96, 98, 241, 315, 316, 318, 332, 349, 354, 355, 359, 362, 363, 364, 365,
  366,
]) {
  views[i] = (s) => {
    const intro = {
      25: [
        ['Верные', 'Ложные'],
        ['+ + + +', '+ + + + + +'],
      ],
      26: [
        ['1-я ↓ / 2-я →', 'О', 'Р'],
        ['О', 'ОО', 'ОР'],
        ['Р', 'РО', 'РР'],
      ],
      27: [
        ['Группа', 'Всего', 'Доля +'],
        ['А', 100, '90%'],
        ['Б', 9900, '5%'],
      ],
      29: [
        ['Всего плюсов', 5785],
        ['Из группы А', 931],
      ],
      39: [
        ['Обучение', '0–5'],
        ['Проверка', '6–7'],
        ['Тест', '8–9'],
      ],
      42: [
        ['Обучение', '1, 2, 3'],
        ['Тест', 100],
      ],
      61: [
        ['Истина', ...truth],
        ['Ответ', 1, 1, 0, 0],
      ],
      67: [
        ['Истина ↓', 'Да', 'Нет'],
        ['Да', 'TP 2', 'FN 1'],
        ['Нет', 'FP 1', 'TN 4'],
      ],
      70: [
        ['Обычных', 9],
        ['Редких', 1],
      ],
      95: [
        ['Индекс', 0, 1, 2],
        ['Группа', 'А', 'Б', 'В'],
        ['Индекс', 3, 4, 5],
        ['Группа', 'А', 'Б', 'В'],
      ],
      96: [
        ['Класс +', '1, 3, 5, 7'],
        ['Класс −', '0, 2, 4, 6'],
      ],
      98: [
        ['Обучение', '1, 3'],
        ['Проверка', 100],
      ],
      241: [
        ['Обучение', 6],
        ['Проверка', 2],
        ['Тест', 2],
      ],
      315: [
        ['Копия 1', 1, 3],
        ['Копия 2', 5, 7],
      ],
      316: [
        ['Столбец 0', '[1, 3]', '× 5'],
        ['Столбец 1', '[2, 4]', '× 6'],
      ],
      318: [
        ['Узел 0', 'Эксперты 0, 1'],
        ['Узел 1', 'Эксперты 2, 3'],
      ],
      332: [
        ['А', 1, 2, 3, 4, 5],
        ['Б', 1, 2, 3, 8, 5],
      ],
      349: [
        ['Города', 'Рим', 'Омск'],
        ['Код', 'Скобки', 'Цикл'],
      ],
      354: [
        ['Шаг 1', '2 + 3 = 6'],
        ['Шаг 2', '6 + 4 = 9'],
      ],
      355: [
        ['Шаг 1', '2 + 3 = 6'],
        ['Шаг 2', '6 + 4 = 9'],
      ],
      359: [
        ['Цель', 'А Б В Г'],
        ['Первая', 'А Б В А'],
        ['Вторая', 'А Б В —'],
      ],
      362: [
        ['Эксперт', 'да нет да нет'],
        ['Судья', 'да да да нет'],
      ],
      363: [
        ['Прогон 1', 'А', 'Б'],
        ['Прогон 2', 'Б', 'А'],
      ],
      364: [
        ['Факт', '2 + 2 = 4'],
        ['Версия А', 4],
        ['Версия Б', 5],
      ],
      365: [
        ['Допустимо', 'да да нет нет'],
        ['Отказ', 'нет да да да'],
      ],
      366: [
        ['Источник', 'Текст'],
        ['Настройка', 'выбрать сводку'],
        ['Документ', 'выбрать сводку'],
      ],
    }[i]
    if (!s && [39, 318].includes(i)) return sequence(i, s)
    const [, input, mid, out] = course[i].example
    const highlight = (r, c) => {
      if (!s) return false
      if (i === 332) return s === 1 ? c > 0 && c <= 3 : c === 1 || c === 2
      if (i === 61) return s === 1 ? c === 1 || c === 2 : c >= 3
      if (i === 363) return c === 1 && r < s
      if (i === 95) return c === 1
      if (i === 26) return c === 2 && r === 2
      if (i === 27 || i === 366) return r === min(s, 2)
      return r === min(s - 1, intro.length - 1)
    }
    const partial = {
      39: 'Объекты 0…5 меняют веса',
      315: '(1 + 3)/2 и (5 + 7)/2',
      316: '5 × [1, 3] → [5, 15]',
      318: '0 ÷ 2 → 0,  3 ÷ 2 → 1 целый',
      349: 'Рим 9 · Омск 8 · Скобки 1 · Цикл 0',
      354: '2 + 3 = 5',
      355: 'Замечание о шаге 2',
      359: 'Четвёртый ответ · А или —',
      362: 'Проверяем парами ↓',
      363: 'Первый выбор · А',
      364: 'Версия А → 4 и 4',
      365: '1 отказ на 2 допустимых',
      366: 'Роль задаёт загрузчик',
    }
    return (
      badge(input.split(':')[0]) +
      tableOf(intro, highlight) +
      (s === 1 && partial[i] ? formula(partial[i]) : s >= 2 ? `<div class="down">↓</div>` + stage(mid) : '') +
      (s === end(i) ? stage(out) : '')
    )
  }
}
for (const i of [215, 216, 217, 220])
  views[i] = (s) => {
    const j = i === 215 ? min(4, 2 + s) : i === 216 ? 0 : i === 217 ? (s > 1 ? 4 : s ? 3 : 0) : s ? 4 : 3
    return (
      badge('Положение агента · цель 4') +
      stripItems([0, 1, 2, 3, 4], j) +
      formula(
        i === 216
          ? ['Влево от 0', '0 − 1 = −1', '−1 < 0', 'Позиция 0'][s]
          : i === 217
            ? ['Старт · 0', '3 × (−0.01)', '−0.03 + 1', '0.97'][s]
            : i === 215
              ? `Клетка ${j} → цель 4`
              : s
                ? 'Награда 1 + будущее 0'
                : '3 → 4',
      )
    )
  }
for (const i of [182, 187, 190, 253, 297])
  views[i] = (s) => {
    const tokens = i === 253 ? [...'hello'] : i === 190 ? [0, 1, 2, 3] : i === 297 ? [...'АБВГ'] : [0, 1, 2]
    const predicting = [190, 253, 297].includes(i)
    const a = predicting ? tokens.slice(0, -1) : tokens
    const heading = predicting
      ? tableOf([
          ['Ряд', ...tokens],
          ...(s
            ? [
                ['Вход', ...a, '–'],
                ['Цель', ...tokens.slice(1), '–'],
              ]
            : []),
        ])
      : tableOf(states)
    return (
      badge(predicting ? 'Сдвиг на один шаг' : 'Строки входа') +
      heading +
      (i === 297
        ? s >= 2
          ? formula('Через два шага · А → В, Б → Г')
          : ''
        : s >= 1 && i !== 190
          ? badge('Строка → какие ключи открыты') +
            tableOf(
              a.map((t, r) => [t, ...a.map((_, c) => (c <= r || i === 182 ? '✓' : '×'))]),
              (r, c) => r === min(a.length - 1, s - 1) && c > 0 && (c <= r + 1 || i === 182),
            )
          : '') +
      (i === 190 && s >= 2 ? formula('Цель 1 · логиты [0.2, 2, 0.1, 0]') : '') +
      (s === end(i) ? stage(course[i].example[3]) : '')
    )
  }
for (const i of [317, 333, 334, 345])
  views[i] = (s) => {
    const timeline = (label, items, total) =>
      `<div class="timebar"><b>${label}</b><div>${items.map(([t, d], j) => `<span style="width:${(100 * d) / total}%" class="${t === '—' ? 'empty' : ''}">${t}</span>`).join('')}</div></div>`
    if (i === 334)
      return (
        badge('От отправки запроса · мс') +
        timeline(
          'Момент получения токенов',
          [
            [120, 120],
            [150, 30],
            [200, 50],
          ],
          200,
        ) +
        (s
          ? timeline(
              'Ожидание',
              [
                ['120', 120],
                ['30', 30],
                ['50', 50],
              ],
              200,
            )
          : '') +
        (s >= 3 ? formula('(30 + 50) / 2 = 40 мс') : '')
      )
    if (i === 345)
      return (
        badge('Время · мс') +
        timeline('Счёт', [[5, 5]], 8) +
        [5, 0, 2]
          .slice(0, s)
          .map((t) => timeline(`Обмен с ${t} мс`, [...(t ? [['—', t]] : []), [3, 3]], 8))
          .join('') +
        (s === end(i) ? formula('При обмене 7 мс · max(7, 5) = 7') : '')
      )
    const stages =
      i === 317
        ? [
            ['А', 'Б', 'В', '—'],
            ['—', 'А', 'Б', 'В'],
          ]
        : [
            ['А', 'В', 'В'],
            ['Б', 'Б', 'Б'],
          ]
    return (
      badge(i === 317 ? 'Очередь · А → Б → В' : 'Длины · А 1, Б 3, В 2') +
      stages
        .map((row, j) =>
          timeline(
            (i === 317 ? 'Стадия ' : 'Место ') + (j + 1),
            row.map((v, k) => [k < (i === 317 && s === 2 ? 3 : s) ? v : '?', 1]),
            row.length,
          ),
        )
        .join('') +
      (s >= 3 ? formula(i === 317 ? '6 из 8 мест заняты' : '3 такта вместо 5') : '')
    )
  }
views[344] = (s) =>
  badge('Два токена · два эксперта') +
  tableOf([
    ['Токен', 'Э₀ · ×1', 'Э₂ · ×3'],
    ['А · 2', s >= 2 ? 2 : s ? 'А' : '?', s >= 2 ? 6 : s ? 'А' : '?'],
    ['Б · 4', s >= 2 ? 4 : s ? 'Б' : '?', s >= 2 ? 12 : s ? 'Б' : '?'],
  ]) +
  (s >= 3 ? formula('А → (2 + 6) / 2 = 4') + formula('Б → (4 + 12) / 2 = 8') : '')
views[360] = (s) =>
  graphFlow(['Текст', 'Проверка', 'Вызов'], ['add 2 3', s ? 'add(2, 3)' : '?', s > 1 ? 5 : '?'], min(s, 2)) +
  (s > 2 ? formula('Запись инструмента · 5') : '')
views[361] = (s) =>
  badge('По очереди') +
  graphFlow(['2 + 3', '+ 4', '+ 5'], s ? [5, 9, 14] : ['?', '?', '?']) +
  badge('Две независимые пары') +
  tableOf([['2 + 3', '4 + 5'], s >= 2 ? [5, 9] : ['?', '?']]) +
  (s >= 2 ? formula('5 + 9 = 14') : '')

// The first operation in these later lessons was described only in prose in the source.
const firstFrames = {
  287: 'АБ → А,Б;БА → Б,А;АБ → А,Б;БА → Б,А;АВ → А,В',
  288: '1 − 0.5,=,!0.5',
  289: 'код,на диске,в потоке;доля,5%,!20%',
  290: '2×2,4,✓;3×2,!5,×;2×2,4,✓;4×2,8,✓',
  291: '1 × 16,2 × 8,4 × 4;16,16,16',
  292: 'Кот спит!,→,!кот спит',
  293: '0/4,2/4,4/4;0,π/2,π',
  294: 'блок,20;общий,10;всегда,!30',
  295: '1,2+3,!5;−1,−2−3,!−5',
  296: '1 + 3,2;!4,2',
  298: 'быстрая,1,1;медленная,0.01 ÷ 4,!0.0025',
  299: '!код,·,·,·,·,·,·;·,·,·,!код,·,·,·;·,·,·,·,·,·,!код',
  300: '0 ÷ 0.5,!0;ln 3 ÷ 0.5,!ln 9',
  301: '0.6,+,0.3,=,!0.9',
  302: '2,+3,+4,→,!9',
  303: '0.5 − 0.8,=,!−0.3',
  304: '8,9,10;×,!✓,×',
  305: '10 × 0.5,=,!5',
  306: '0.5 × 1,+,0.5 × 0,=,!0.5',
  307: '0.75 ÷ 0.5,!1.5;0.25 ÷ 0.5,!0.5',
  308: '1,0,1,0;0.5,−0.5,0.5,−0.5',
  309: '19,содержит 9,!✓;19,равно 9,×',
  310: 'примеры,∅;синий,?',
  311: '2,÷,10,=,!0.2',
  312: '0,+0,+0,+0,=,!0',
  313: 'f32,32 бита;BF16,16 бит',
  314: 'знак,порядок,дробь;1,4,!3;1,5,!2',
  319: '4,+,6,=,!10',
  320: 'ID 1,0,2;прибавка,1,0;состояние,!1,!2',
  321: '1 × 0,!0;1 × ln 3,!ln 3',
  322: '1 − 2,!−1;3 − 2,!1',
  323: '3/4,!0.75;1/4,!0.25',
  324: '0.6,+,0.3,=,!0.9',
  325: 'начало,пользователь,!привет',
  326: '12 ÷ 4,!3;12 ÷ 12,!1',
  327: '2,2;4 + 6 + 8,!18',
  328: '2²,!4;2 × 4,!8',
  329: '1,1 + 1/256,1 + 2/256;!1,←,',
  330: 'шаг 1,1 ÷ 2,!0.5',
  331: '2 ÷ 2,блок 1;2 % 2,смещение 0',
  335: 'запрос × ключ,→,max(0),→,вклад',
  336: '6 × ½,10 × ½;3,5',
  337: '0.9 × 0,=,!0',
  338: 'цель,4;прочитано,0;не хватает,!4',
  339: '2 + 2,=,!4',
  340: 'старая × 0,+4,!4',
  341: '0,10,30;0,1,3',
  342: '(1 + 2 + 3) ÷ 3,!2;(4 + 5 + 6) ÷ 3,!5',
  343: 'exp(0),!1;1 × 2,!2',
  346: '1 × 0,3 × 2;0,!6',
  347: 'индекс,7,15;уровень,0,1;×1.04,0,!1.04',
  348: '1,0;0,1;!1,!1',
  350: '1,2;2 − 1,!1',
  351: '2 × 3,2 × (−1);6,−2',
  352: 'max(0 и 2),→,!2',
  353: '[2 1],первая больше;[2 −1],первая больше',
  356: 'А,0 0 1,!0;Б,1 1 0,!1',
  357: '2 + 3,5;подмена,!6',
  358: 'вариант,итог,ход;1,9,✓;2,9,×;3,8,×',
}

// Exact loop from lesson 055. The row contributions use the same old w and b.
function fitLine(t) {
  const samples = [1, 3, 5, 7, 9]
  let w = 0,
    b = 0
  for (let iteration = 0; iteration <= t; iteration++) {
    const rows = samples.map((target, x) => {
      const y = w * x + b,
        e = y - target,
        grad = (2 * e) / samples.length
      return [x, target, y, e, grad * x, grad]
    })
    const gw = sum(rows.map((r) => r[4])),
      gb = sum(rows.map((r) => r[5]))
    const next = [w - 0.02 * gw, b - 0.02 * gb]
    if (iteration === t) return { w, b, rows, gw, gb, next, loss: mean(rows.map((r) => sq(r[3]))) }
    ;[w, b] = next
  }
}
function lineWalk(t) {
  const { w, b, rows, gw, gb, next, loss } = fitLine(t)
  return `<section class="trainer"><small class="eyebrow">Обучение как в Rust · ${t} из 3000 обновлений</small>
 <nav>${[0, 1, 2, 10, 50, 500, 3000].map((n) => `<a href="${href(55, 'guide', 2, n)}" class="pill ${n === t ? 'on' : ''}">${n}</a>`).join('')}</nav>
 <p>Текущий прогноз ${cell(val(w) + ' × x + ' + val(b))}. Для каждой строки вычитаем цель. Наклон квадрата промаха равен удвоенному промаху. Деление на 5 учитывает усреднение по пяти примерам.</p>
 <div class="scroll"><table><thead><tr><th>x</th><th>Цель</th><th>Прогноз</th><th>Промах e</th><th>По весу<br>2ex / 5</th><th>По смещению<br>2e / 5</th></tr></thead><tbody>${rows.map((r) => `<tr>${r.map((v) => `<td>${val(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
 <p>Потери ${cell(loss)}. Суммы двух последних столбцов дают градиенты ${cell(gw)} и ${cell(gb)}. Строка с x = 0 влияет только на смещение.</p>
 ${
   t < 3000
     ? `<div class="equation">w → ${val(w)} − 0.02 × (${val(gw)}) → ${val(next[0])}<br>b → ${val(b)} − 0.02 × (${val(gb)}) → ${val(next[1])}</div>
 <a class="pill" href="${href(55, 'guide', 2, t + 1)}">Сделать одно обновление →</a>`
     : '<p>Цикл завершён. Используем полученные параметры для двух отложенных входов.</p>'
 }
 </section>`
}
const explanations = {
  190: [
    '',
    '',
    '',
    'У правильной цели доля exp(2) / (exp(0.2) + exp(2) + exp(0.1) + exp(0)) ≈ 0.68956. Потеря −ln этой доли равна примерно 0.3717. До логарифма сохраняем все разряды.',
  ],
  1: [
    '',
    'Сначала индекс 0. Количество 1 умножаем на цену 2. Получили стоимость яблок в монетах. Накопленная сумма была 0, после прибавления стала 2.',
    'У индекса 1 обе величины относятся к грушам. Каждая из двух стоит четыре монеты. Их вклад 8. Если умножить 2 на цену яблока, массивы останутся правильного размера, а смысл потеряется.',
    'Мы получили два слагаемых в одной единице измерения. Осталось свернуть их в одно число. В коде такую переменную часто называют sum. Внутри внимания этот же приём даст оценку связи двух слов.',
    '2 + 8 = 10 монет. Это скалярное произведение (dot product). При смене знака всех цен получим −2 − 8 = −10. С отрицательными признаками удобнее думать о вкладе со знаком, чем о покупке.',
  ],
  11: [
    '',
    'Первая корзина содержит 1 яблоко и 2 груши. В магазине 0 они стоят 5 и 7. За яблоки платим 5, за груши 14. Их сумма 19 попадает в ячейку (0, 0).',
    'Перейдём к магазину 1. Корзина та же, меняются только цены. Получаем 6 + 16 = 22. Именно поэтому одна строка слева используется во всех магазинах.',
    'Теперь берём 3 яблока и 4 груши. Для магазина 0 это 15 + 28 = 43. Сохрани корзину и смени только магазин.',
  ],
  55: [
    '',
    'Сумма пяти обучающих целей равна 25. Деление на 5 даёт 5. У постоянной модели есть один параметр, и для квадратичной ошибки оптимально взять среднее. Проверь, что отклонения −4, −2, 0, 2, 4 взаимно уничтожаются.',
    'В начале вес w и смещение b равны нулю. После каждого шага мы уменьшаем их на 0.02 соответствующего градиента. Здесь 0.02 — выбор автора программы. Переключай номер обновления и следи за наклоном линии и ошибками в таблице ниже.',
    'После 3000 обновлений вес близок к 2, смещение к 1. Один дополнительный шаг по x поднимает прогноз примерно на 2. Для первого отложенного входа 5 это даёт 2 × 5 + 1 = 11.',
    'Для x = 6 получаем 13. Обе цели продолжили закономерность обучающей части. Ошибка прямой почти нулевая. Постоянный ответ 5 промахнулся на 6 и 8. Средний квадрат равен (36 + 64) / 2 = 50.',
  ],
  173: [
    '',
    'У слова «Кот» доступна только собственная строка. Даже при другой оценке доля единственного источника была бы равна 1. Прочитали V первой строки целиком и получили [1, 0].',
    'Для «спит» используем запрос [0, 1]. Каждая пара с ключом даёт одно число. Два признака ключа задают делитель √2. Заметь, что ноль у «Кот» получен вычислением. У «тихо» вовсе нет допуска к сумме.',
    'После вычитания максимума у «Кот» остаётся примерно −0.707. Экспонента превращает его в 0.493, а ноль у «спит» в 1. Делим на общую сумму 1.493. Долю первой строки умножаем на [1, 0], второй на [0, 1].',
    '«Тихо» читает все три строки. Первые две имеют одинаковую оценку и получают равные доли. У последней строки значение V = [1, 1], поэтому она добавляет свою долю сразу к двум координатам.',
  ],
  264: [
    '',
    'Номер токена задаёт адрес строки в обученной таблице. Читаем 5120 признаков. Для изображения сначала собираем признаки участков и приводим их к нужной ширине. Теперь оба вида входа занимают позиции последовательности.',
    'Позиция передаёт между слоями четыре вектора. Каждый подслой получает их взвешенную смесь, а затем распределяет свою поправку обратно. В слоях 1 и 14 подключается ещё одна добавка по знакомым сочетаниям токенов.',
    'В начале читаем только соседние позиции слева, включая свою. Начиная со слоя 2 появляются и сжатые записи. Например, из пяти позиций можно собрать две полные пары. Пятая пока не завершила пару.',
    'Выбор похож на хранение массива и списка индексов в двух переменных. На слое 20 собрали записи. На 24 заново выбрали номера нужных. На 25 читаем по этим номерам, используя сохранённые записи слоя 20.',
  ],
}
const linkSteps = {
  3: [2, 'Сначала считаем путь вдоль улиц. Получили семь шагов.'],
  10: [1, 'В каждой строке пригодится знакомая сумма двух произведений.'],
  11: [10, 'Один магазин уже дал нам столбец из двух чеков.'],
  51: [50, 'Возьми те же промахи 0, 1 и 3.'],
  55: [52, 'Восстанови прогноз для заданных веса и смещения. Теперь найдём сами параметры.'],
  61: [59, 'Сначала порог превращает вероятность в метку.'],
  64: [61, 'Восстанови, где ложная тревога и где пропуск.'],
  65: [64, 'Вспомни, что попадало в знаменатель точности.'],
  111: [110, 'Используем тот же квадрат 4 и его сумму с собой 8.'],
  149: [147, 'После раскрытия ID вернись к байтам кошки.'],
  155: [154, 'Понадобятся две строки таблицы с номерами 1 и 2.'],
  173: [171, 'Вспомни, как превратить две оценки в доли.'],
  187: [173, 'Мы уже получили контекст «спит» без третьей позиции.'],
  199: [
    173,
    'Запрос и первые два ключа те же. Значения V заменили на [2, 0] и [0, 4]. Доли должны сохраниться.',
    3,
  ],
  192: [191, 'Используем последнюю строку [0.5100, 1.6555].'],
  355: [354, 'Проверь два равенства из решения с верным итогом и двумя ошибками.'],
}

// Details of the current operation on the fixed inputs. Keep the operands visible above.
const workings = {}
for (const row of `
7 2 3 × 3 + 4 × 4 = 25
8 3 Данные[5] → 6
9 3 3 · (0, 2) → (2, 0)
10 3 [17, 39] · два ответа
13 1 [1 + 2, 3 + 4] = [3, 7]
13 2 [1 + 3, 2 + 4] = [4, 6]
14 1 (16 − 9) / (4 − 3) = 7
20 1 2 × (0 − 3) = −6
20 3 (0.6 − 3)² = 2.4² = 5.76
21 3 1.2 + 0.72 = 1.92
31 2 1 ← [3, 7] → 9
34 2 SE = √(20/3) / 2 ≈ 1.291
82 1 1−  2−   │   3+  4+
82 2 Порог = (2 + 3) / 2 = 2.5
82 3 Слева 2 из 2 «−» · справа 2 из 2 «+»
83 2 Проверка до разреза ≈ 0.333
84 2 3.5 < 2.5 → нет → вправо
84 3 Лист справа → +
89 2 2.5 ≥ 4 → нет · голоса [1, 1, 0]
90 2 Новый прогноз = старый + поправка
92 2 (0.5 + 0.5 + 1) / 3 = ⅔
112 2 Слева 3 → x ← справа 3
328 3 8 × (2 × 2) = 32
126 2 0.8 − 0.1 × 2.6 = 0.54
330 3 0.1 × [0, ½, 1, 1] → [0, 0.05, 0.1, 0.1]
293 3 0.02 + 0.08 × ½ = 0.06
265 2 min(1, 2.5 / 5) = 0.5
327 3 1 − 0.1 × (2 + 18) / 4 = 0.5
266 2 2 × (1 − 0.1 × 0.2) = 1.96
313 3 16 бит BF16 + 16 нулей → 32 бита
329 3 1 + 2/256 = 1.0078125
132 2 3 × 0 + 4 × (−1) = −4
134 2 3 старта по горизонтали × 3 по вертикали
135 2 max(3, 2) = 3
137 2 Верхний левый угол · 0 − 1 = −1
137 3 max(−1, −2, −4, −4) = −1
243 2 Отличия · верх, низ, лево, право
243 3 √(1 + 1 + 1 + 1) = 2
244 2 784 × 10 = 7840 весов и 10 смещений
245 2 [−2, 0.4, 3] → [0, 0.4, 3]
246 2 8 × 24 × 24 → 8 × 12 × 12
138 2 tanh(0 + 0.7 × 0.664) ≈ 0.434
139 2 0.04413 − 0.7 ≈ −0.65587
141 2 0.993 старого + 0.007 нового
145 2 Поправка ≈ −0.2354
146 2 0.8 × 1 + 0.4 × 1 = 1.2
146 3 tanh(1.2) × σ(−0.1) ≈ 0.396
146 4 tanh(0.594) × σ(0.2772) ≈ 0.303
340 3 3 × ¼ = 0.75
154 2 Строка 2 → ID 1 → [0.8, 0.2]
154 3 Форма · 3 позиции × 2 признака
156 2 Ошибка → градиент → строка выбранного ID
252 2 0.1 × 0.44 × 0.44 = 0.01936
289 3 Индексы кода · 0 1 2 3 4 → 0 1 2
247 2 8 + 8 + 8 = 24
249 2 (4 + 0 + 4) / 3 = 8/3
268 2 4 чтения + 4 записи на каждое из двух ядер
248 2 [128, 32] × [32, 64] → [128, 64]
315 3 (1 + 3 + 5 + 7) / 4 = 4
316 3 [5 + 12, 15 + 24] = [17, 39]
272 2 Один кандидат · оставляем ID 1
273 2 (1 − 0)² = 1  <  (1 − 3)² = 4
299 3 3 ∉ {0, 1, 5, 6}
209 2 2 × √0.75 − √0.25 ≈ 1.232
215 3 4 − 2 = 2 перехода
220 2 Q ← Q + шаг × (1 − Q)
220 3 Q[3, вправо] меняется · Q[3, влево] прежнее
274 2 1.9 − 0.9 = 1
254 2 Исходное 1.4 · после ограничения 1.2
306 3 0.5 × 1.6 × 1 + 0 = 0.8
365 3 Обоснованные отказы · 2 из 2
300 3 9 / (1 + 9) = 0.9
324 3 ⅔ ≤ 0.75 < 1 → второй токен
301 3 0.85 хватает для порога → остаётся один
337 3 После удаления · 1 × 10 = 10
322 3 [1, 3] + [0, 0] → норма → [−1, 1]
177 2 0.3 × 1 + 0.4 × 2 = 1.1
179 2 Сверху · [1, 2, 5, 6] и [3, 4, 7, 8]
179 3 Снизу · [9, 10, 13, 14] и [11, 12, 15, 16]
321 3 ¼ × 2 + ¾ × 6 = 5
184 2 [2, 1] / 3 = [⅔, ⅓]
341 3 Разрыв двух старших · 20 → ≈2.33
277 3 (3 + 6) / (1 + 1) = 4.5
343 3 Узел 0 → 5 · узел 1 → 3
188 2 0.014 × 1 + 0.986 × 3 ≈ 2.972
190 3 −ln(0.68956) ≈ 0.3717
191 2 0.3445 × [1, 0] + 0.6555 × [0.1, 1]
193 2 Контекст закреплён → обновляем выход
320 3 3 × 2 = 6 вместо 2 × 6 = 12
287 3 После А · Б ⅔ и В ⅓
291 3 0.5 + 0.5 = 1
278 2 0.6 < 0.7 → выбран ID 0
292 3 Чистая часть · 1 / 2 = 50 %
311 3 (45 − 28) / 45 = 17/45
298 3 4 × [1, 0.0625, 0.0025] → [4, 0.25, 0.01]
197 2 2 × 0.1 = 0.2 рад · 1 × 0.1 = 0.1 рад
198 2 3 × σ(3) ≈ 2.858
336 3 8 × 0.25 = 2
338 3 Поправка [½ × (6 − 2), 0] = [2, 0]
200 2 Сумма exp · 1 + 0.5488 ≈ 1.5488
295 3 2 токена × 1 ветвь = 2 умножения
201 2 Одна позиция · доля 1 в каждой голове
314 3 E4M3 → 1.125 · E5M2 → 1
279 2 0.16 + 0.16 < 0.01 + 0.36
347 3 1.04 − 1 = 0.04
346 3 0 − 0.5 × (−2) = 1
276 2 2.5 × [0.4, 0.8] = [1, 2]
348 3 0.6 × 1 + 0.8 × 0 = 0.6
349 3 A · 1 группа, Б · 2 группы
350 3 2 − (1 − 1) = 2
351 3 0 − 2 = −2
312 3 3 / 4 = 0.75
352 3 (0 + 0.25) / 2 = 0.125
353 3 (0² + 1²) / 2 = 0.5
280 2 0 − (0.5 − 1) / 2 = 0.25
325 3 Роль и маркеры · 5 − 1 = 4 дополнительных ID
310 3 Убираем примеры → снова нет соответствия
290 3 4 − 1 ошибка − 1 повтор = 2
303 3 σ(0.3) ≈ 0.574
356 3 Большинство · А → 0, Б → 1
302 3 (2 + 3) + 4 = 5 + 4 = 9
305 3 Шанс формата · 0.5 → 0.622 → 0.707
283 2 [0, 0] − 2 × [−0.5, 0.5] = [1, −1]
288 3 1 − 0.622 ≈ 0.378
284 2 1 − 0.2 × ln(1.5) ≈ 0.919
307 3 Прямое KL ≈ 0.131 · обратное ≈ 0.144
285 2 0.5 × ln(3) ≈ 0.549 → σ ≈ 0.634
286 2 [1, 0, 0] − 0.5 → [0.5, −0.5, −0.5]
309 3 Награда [1, 1, 1] · цель достигнута [1, 0, 0]
304 3 1 − 0.5 = 0.5
308 3 Одинаковая награда → нулевые преимущества
326 3 Успех = 1 − доля наборов без побед
354 3 Итог 1 · шаги [0, 0]
355 3 Найден шаг 2 · пропущен шаг 1
357 3 Пересчёт · 2 + 3 + 4 = 9
358 3 По итогу 1/2 · по шагам 2/2
362 3 Согласие · 3 / 4 = 75 %
363 3 Индекс 0 = 0 · ответы А ≠ Б
360 4 Неизвестная операция → ошибка до вызова
366 3 Документ → цитата · настройка → режим
361 3 3 вызова · 3 раунда или 2 раунда
361 4 Время = вычисления на пути + ожидание
255 4 Позиции [2, 3, 4] → ID [12, 13, 14]
331 3 Логический порядок адресов · 4, 5, 0, 1
332 3 5 − 2 = 3 новых расчёта
333 4 Расписание общее · память Б и В раздельная
334 2 150 − 120 = 30 · 200 − 150 = 50
334 4 1 токен → 0 интервалов → None
319 3 4 / 2 = 2 токена/с
256 3 Делитель √4 = 2
296 3 2 × 2 = 4 числа вместо 8
339 3 2 × 2 + 3 × 2 = 10
257 3 1 × 0.25 + 9 × 0.75 = 7
335 3 Рейтинг · 1.5 > 0.75 > 0.25
259 2 0.25 × 2 + 0.75 × 6 = 5
260 2 −√4, 0, √4 → −2, 0, 2
261 3 0.5 × 1.5 = 0.75 каждому
294 3 Храним 30 + 60 · используем 30 + 30
323 3 2 × (0.75 × 0.65 + 0.25 × 0.35) = 1.15
318 3 Назначений · узел 0 → 1, узел 1 → 3
344 4 Без ID · 2 и 4 нельзя привязать к отправителям
262 2 Слева · [1, 2, 3, 7, 8, 9, 13, 14, 15]
262 3 Справа · [4, 5, 6, 10, 11, 12, 16, 17, 18]
342 3 2 + 3 × 2 = 8 позиций
263 2 Черновик [3, 4, 5] → принято [3, 8]
297 3 +1 · 3 цели, +2 · 2 цели
903 2 (1 + 1) / (1 + 1) = 1 → 5 − 11 = −6
`
  .trim()
  .split('\n')) {
  const [, id, s, value] = row.match(/^(\d+) (\d+) (.+)$/)
  workings[id + '-' + s] = value
}
