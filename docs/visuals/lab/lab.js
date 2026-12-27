const { course, groups } = inventory,
  order = groups.flatMap((g) => g[1]),
  app = document.querySelector('#app')
const num = (i) => (i > 900 ? ['Iris', 'SMS', 'Wine'][i - 901] : String(i).padStart(3, '0'))
const esc = (v) =>
  String(v).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
function val(v) {
  if (Array.isArray(v)) return '[' + v.map(val).join(', ') + ']'
  if (typeof v !== 'number') return String(v)
  if (!Number.isFinite(v)) return v < 0 ? '−∞' : '∞'
  const rounded = +v.toFixed(5)
  if (v !== 0 && abs(v) < 0.00001) return '≈' + v.toExponential(3)
  return (abs(v - rounded) > 1e-12 ? '≈' : '') + String(rounded)
}
const cell = (v) => `<span class="value">${esc(val(v))}</span>`
const entryMode = (i) => (+i === 264 ? 'architecture' : 'guide')
const href = (i, m = entryMode(i), s = 0, k = m === 'architecture' ? 25 : 0) => `#${i}/${m}/${s}/${k}`
const name = (i) => `${num(i)} · ${esc(course[i].title)}`

const link = (i, m, s, k, label = name(i)) => `<a href="${href(i, m, s, k)}">${label}</a>`
const end = (i) => course[i].walk[1].split('~').length + 1
const modes = {
  architecture: 'Полная архитектура',
  guide: 'Разбор',
  compare: 'Эксперимент',
  debug: 'Практика',
  story: 'Общий опыт',
}
const shapes = {
  architecture: 'M8 3h8v6H8zM3 16h7v5H3zM14 16h7v5h-7zM12 9v4M6 16v-3h12v3',
  guide: 'M3 5q5-2 9 1q4-3 9-1v15q-5-2-9 0q-4-2-9 0zM12 6v14',
  compare: 'M9 3h6m-5 0v7l-6 9q-1 2 2 2h12q3 0 2-2l-6-9V3M8 14h8',
  debug: 'M20 11v9H4V4h10M9 11l3 3 9-10',
  story: 'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
  arrow: 'M4 12h16m-7-7 7 7-7 7',
  search: 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6',
  back: 'M20 12H4m7 7-7-7 7-7',
  reset: 'M4 10a8 8 0 1 1 2 8M4 4v6h6',
}
const icon = (n) =>
  `<svg width="20" height="20" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="${shapes[n]}"/></svg>`
const pad = (n) => String(n).padStart(2, '0')
const mission = (i) => prompts[i]
function preview(n) {
  const tokens = ['Кот', 'спит', 'тихо'],
    weights = causal(n)[2],
    px = (i) => 74 + 146 * i
  const p = document.querySelector('#preview')
  p.innerHTML = `<div class="pv-title">Какие слова видит «${tokens[n]}»?</div>
    <svg viewBox="0 0 440 174" aria-hidden="true">
    ${tokens
      .map((t, j) => {
        const w = weights[j] || 0,
          x = px(j),
          y = 108 - w * 83
        return `<rect x="${x - 47}" y="22" width="94" height="86" rx="8" fill="#e1e6fd"/>
      ${
        w
          ? `<rect x="${x - 47}" y="${y - 3}" width="94" height="${108 - y + 3}" rx="7" fill="${n === j ? '#4a50dc' : '#8c97f4'}"/>
      <path d="M${px(n)} 173 C${px(n)} 141 ${x} 153 ${x} 117" stroke="#5257e1" stroke-width="${2 + w * 3.5}" fill="none"/>
      <circle cx="${x}" cy="117" r="4" fill="#5257e1"/>`
          : `<path d="M${x - 10} 55l20 20m0-20-20 20" fill="none" stroke-width="3" stroke="#8692bf"/>`
      }
      <text x="${x}" y="${max(14, y - 11)}" text-anchor="middle" fill="#202c63" font-size="16" font-weight="650">${w ? val(round(w * 1000) / 10) + ' %' : 'закрыто'}</text>`
      })
      .join('')}</svg>
    <div class="tokens">${tokens.map((t, j) => `<button aria-pressed="${j === n}" aria-label="${t}, ${weights[j] ? round(weights[j] * 1000) / 10 + ' %' : 'закрыто'}" data-word="${j}">${t}</button>`).join('')}</div>
    <div class="pv-foot">Выбери слово · ${link(173, 'guide', [1, 3, 4][n], 0, 'Откуда эти доли?')}</div>`
  p.querySelectorAll('button').forEach(
    (b) =>
      (b.onclick = () => {
        preview(+b.dataset.word)
        p.querySelector(`[data-word="${b.dataset.word}"]`).focus({ preventScroll: true })
      }),
  )
}
let query = '',
  chapter = ''
function menu() {
  document.title = 'Практикум · ML на Rust'
  app.className = 'catalog'
  app.innerHTML = `<section class="cover">
<div class="words"><small class="eyebrow">Интерактивный курс</small>
<h1>Как работает<br><em>языковая модель</em></h1>
<p>Пройди путь от двух массивов до генерации текста. Вычисляй по шагам и проверяй догадки на маленьких данных.</p>
<div class="jump"><a class="primary" href="${href(1)}">Начать с векторов ${icon('arrow')}</a>${link(173, 'guide', 0, 0, 'Разобрать внимание (attention)')}</div></div>
<div id="preview"></div></section>
<div class="search"><label>${icon('search')}<input type="search" aria-label="Найти урок" placeholder="Номер, термин на русском или английском, функция Rust" id="search"></label><select aria-label="Раздел"><option value="">Все разделы</option>${groups.map(([g], j) => `<option value="${j}">${g}</option>`).join('')}</select></div>
<div class="library"><div class="chapters"><h2>Разделы</h2>${[['Весь курс'], ...groups].map(([g], j) => `<button data-index="${j ? j - 1 : ''}"><b>${j ? pad(j) : '∙∙∙'}</b>${esc(g)}</button>`).join('')}</div>
<div id="list"></div></div>`
  preview(1)
  let input = app.querySelector('#search'),
    select = app.querySelector('select')
  input.value = query
  select.value = chapter
  function draw() {
    query = input.value
    chapter = select.value
    for (const b of app.querySelectorAll('.chapters button'))
      b.setAttribute('aria-pressed', String(b.dataset.index === chapter))
    app.querySelector('#list').innerHTML =
      groups
        .map(([g, ids], j) => {
          if (chapter && +chapter !== j) return ''
          const needle = courseTerms.normalize(query)
          let rows = ids.filter((i) =>
            courseTerms
              .normalize(
                [
                  num(i),
                  course[i].title,
                  g,
                  courseTerms.sections[j],
                  course[i].path,
                  labs[i].term,
                  ...courseTerms.topics.get(i),
                  ...(courseTerms.focus.get(i) || []),
                  ...course[i].functions,
                  ...(course[i].local || []),
                  mission(i).question,
                ].join(' '),
              )
              .includes(needle),
          )
          return rows.length
            ? `<section><h2><span>${pad(j + 1)}</span><div>${courseTerms.section(j, g)}</div></h2><div class="grid">${rows.map((i) => link(i, entryMode(i), 0, undefined, `<b>${num(i)}</b><div><strong>${courseTerms.heading(i, course[i].title)}</strong><span>${esc(mission(i).question)}</span></div>${icon('arrow')}`)).join('')}</div></section>`
            : ''
        })
        .join('') || '<p>Совпадений нет. Попробуй номер урока или выбери все разделы.</p>'
  }
  input.oninput = select.onchange = draw
  app.querySelectorAll('.chapters button').forEach(
    (b) =>
      (b.onclick = () => {
        select.value = b.dataset.index
        draw()
        app.querySelector('.library').scrollIntoView()
      }),
  )
  draw()
}

function grid(str) {
  let bars = str.startsWith('#'),
    rows = str
      .replace(/^#/, '')
      .split(';')
      .map((r) => r.split(','))
  let top = max(...rows.flat().map((n) => Number(n.replace(/^!/, '')) || 0), 0.000001)
  return `<div class="scroll"><table>${rows.map((r) => `<tr>${r.map((n) => `<td class="${n.startsWith('!') ? 'marked' : ''}">${esc(n.replace(/^!/, ''))}${bars ? `<meter aria-label="Относительная величина" value="${Number(n.replace(/^!/, '')) || 0}" max="${top}"></meter>` : ''}</td>`).join('')}</tr>`).join('')}</table></div>`
}
function stage(s) {
  let p = s.indexOf(':')
  return `<b>${esc(s.slice(0, p))}</b>` + grid(s.slice(p + 1))
}
function annotate(s) {
  let [t, g] = s.split('@')
  return `<p>${esc(t)}</p>` + (g ? grid(g) : '')
}

function guide(i, s, k) {
  const {
      walk: [intro, ops, q, a],
      example: [, , , , note],
    } = course[i],
    steps = ops.split('~')
  const finished = s > steps.length,
    lastOp = s === steps.length
  const raw = finished ? a : s ? steps[s - 1] : intro
  const caption = explanations[i]?.[s] || raw.split('@')[0]
  const { idea } = mission(i)
  const recall = linkSteps[i]
  const speech = s ? `<p>${esc(caption)}</p>` : `<p>${esc(idea)}</p>`
  const extra = workings[i + '-' + s]
  const board = (diagram(i, s, k) || sequence(i, s)) + (extra ? formula(extra) : '')
  const previous = steps.slice(0, finished ? s : Math.max(0, s - 1))
  return `<div class="workspace">
 <div class="board"><div class="sheet">${board}</div></div>
 <article class="explain ${finished ? 'result' : ''}">
 <small class="eyebrow">${finished ? 'Результат' : s ? 'Действие ' + s : 'Как подойти к задаче'}</small>
 ${speech}
 ${!s && recall ? `<p class="recall">${esc(recall[1])} ${link(recall[0], 'guide', recall[2] || end(recall[0]), 0, 'К расчёту ' + num(recall[0]) + ' ↗')}</p>` : ''}
 ${finished ? `<div class="take"><b>Запомни</b><p>${esc(note)}</p></div>` : lastOp ? `<div class="take"><b>Твой прогноз</b><p>${esc(q)}</p></div>` : s ? '' : `<div class="take"><b>С чего начать</b><p>${esc(startWith[i] || caption)}</p></div>`}
 ${finished && traps[i] ? `<p>${esc(traps[i])}</p>` : ''}
 </article></div>
 ${i === 55 && s === 2 ? lineWalk(k) : ''}
 ${s > 1 ? `<details class="trail"><summary>Восстановить предыдущие действия</summary>${previous.map((op, j) => `<div>${link(i, 'guide', j + 1, 0, 'Шаг ' + (j + 1))}${annotate(explanations[i]?.[j + 1] || op)}</div>`).join('')}</details>` : ''}`
}

function changeCell(actual, prior) {
  if (!Array.isArray(actual)) {
    const changed = val(actual) !== val(prior)
    return `<span class="value ${changed ? 'corrected' : ''}">${esc(val(actual))}</span>`
  }
  return `<div class="array">${actual.length ? actual.map((v, j) => changeCell(v, prior?.[j])).join('') : '[ ]'}</div>`
}
function dataPath(i, x, r, j) {
  const v = val(x),
    before = j ? r[j - 1] : x
  const line = {
    1: [`1 × (${v})`, `2 × 1`, `${val(r[0])} + 2`],
    2: ['|3|', `|${v}|`, `3 + ${val(r[1])}`],
    3: [`3 + |${v}|`, `[3², (${v})²]`, `9 + ${val(x * x)}`, `√${val(r[2])}`],
    4: [`[4 − 1, ${v} − 2]`, `[3², (${val(x - 2)})²]`, `9 + ${val(sq(x - 2))}`],
    5: [`[3², (${val(x - 2)})²]`, `9 + ${val(sq(x - 2))}`, `√${val(r[1])}`],
    11: [
      `[${v} × 5, 2 × 7]`,
      `[${v} × 6, 2 × 8]`,
      `[${val(5 * x)} + 14, ${val(6 * x)} + 16]`,
      '[3 × 5 + 4 × 7, 3 × 6 + 4 × 8]',
    ],
    14: [`(3 + ${v})²`, `${val(r[0])} − 9`, `${val(r[1])} / ${v}`],
    55: [
      `3 × (${v}) + 1`,
      `2 × (${val(r[0])} − 5)`,
      `[${val(r[1])} × (${v}), ${val(r[1])} × 1]`,
      `[3, 1] − 0.1 × ${val(before)}`,
    ],
    116: [
      `[3, 5, 8] × ${v}`,
      `${val(r[0])} − 5 по каждому элементу`,
      `max(0, z) для z из ${val(r[1])}`,
      `5 / ${v}`,
    ],
    171: [
      `[0, ${v}] − ${val(max(0, x))}`,
      `exp для ${val(r[0])}`,
      Array.isArray(r[1]) ? r[1].map(val).join(' + ') : '',
      `${val(r[1])} / ${val(r[2])}`,
    ],
    175: [`½ × [${v}, 0] + ½ × [0, 2]`, `[0, 2] + ${val(r[0])}`],
    192: [`max(1, ${v}, 0)`, `индекс ${val(r[0])} в [1, ${v}, 0]`, `[0, 1] и ещё ID ${val(r[1])}`],
    344: [`[${v}, ${v}]`, `[1 × ${v}, 3 × ${v}]`, `½ × ${val(x)} + ½ × ${val(3 * x)}`],
  }[i]?.[j]
  if (!line) return ''
  return formula(line + ' → ' + val(r[j]))
}
function finalView(i, x, r) {
  if (i >= 62 && i <= 67) return thresholdFigure(i, x)
  if (i === 173 || i === 199) {
    const off = i === 173 ? 0 : 1,
      w = r[2 + off],
      rows = i === 173 ? states : values
    return (
      badge('Из долей в координаты') +
      bars(['0', '1', '2'], w) +
      [0, 1]
        .map((c) => formula(w.map((v, j) => val(v) + ' × ' + rows[j][c]).join(' + ') + ' → ' + val(r.at(-1)[c])))
        .join('')
    )
  }
  if ([171, 172, 186].includes(i))
    return bars(
      r.at(-1).map((_, j) => 'ID ' + j),
      r.at(-1),
    )
  if (i === 11)
    return `<div class="mat">${tableOf(
      [
        [x, 2],
        [3, 4],
      ],
      (a, b) => a === 0 && b === 0,
    )} × ${tableOf([
      [5, 6],
      [7, 8],
    ])} → ${tableOf(
      r.slice(2).map((row) => row.map(val)),
      (a) => a === 0,
    )}</div>`
  if (i === 149) return graphFlow(['Строка', 'Блоки', 'ID'], ['«' + x + '»', val(r[0]), val(r[1])])
  if (i === 264 || i === 258)
    return i === 264 ? graphFlow(['Записи KV', 'Адреса', 'Чтение'], [r[0][0], r[0][1], 'слой ' + x], 2) : ''
  return plot(i, x, r)
}
function experiment(i, m, s, k) {
  const { inputs, run, labels, given } = labs[i],
    debug = m === 'debug'
  const x = inputValue(i, k),
    a = run(inputs[0]),
    b = run(x),
    done = s === labels.length
  const changed = labels.map((_, j) => val(b[j]) !== val(a[j])),
    first = changed.indexOf(true)
  const missing = changed.lastIndexOf(true)
  let question = debug ? `Что получишь на шаге «${labels[missing]}»?` : 'Где впервые изменится результат?'
  const selected = done ? s : 0
  const what = {
    1: 'Как один знак может обнулить всю сумму?',
    2: 'Влияет ли направление на длину пути?',
    3: 'Какая диагональ сохранит прежнюю длину?',
    11: 'Какие ячейки зависят от левого верхнего элемента?',
    14: 'К чему приближает уменьшение шага?',
    55: 'Когда вес перестаёт влиять на ошибку?',
    62: 'Какие письма поменяют класс при новом пороге?',
    64: 'Сколько ложных тревог осталось среди срабатываний?',
    65: 'Сколько настоящих событий осталось за порогом?',
    116: 'Где проходит граница с новым весом?',
    149: 'Что станет с парой ab при вставке пробела?',
    171: 'Останется ли шанс у меньшей оценки?',
    173: 'Какие строки прочтёт новый запрос?',
    199: 'Что нужно добавить в память на этом шаге?',
    264: 'В каком слое созданы записи и где выбраны их адреса?',
  }
  const title = `<h2>${debug ? 'Восстанови пропущенный результат' : what[i] || 'Как изменится расчёт при новом входе?'}</h2>`
  const { form, slider } = custom(i, x, done ? s : 0)
  const head = `<div class="paper"><b>${esc(given)}</b>
 ${debug ? `<div>Новые данные ${cell('x = ' + x)}</div>` : `<div class="variants">Было ${cell('x = ' + inputs[0])} → ${inputs.map((v, j) => `<a class="pill ${k === j ? 'on' : ''}" href="${href(i, m, selected, j)}">x = ${esc(v)}</a>`).join(' ')}${free(i, k) ? `<b>Своё x = ${x}</b>` : ''}</div>${form}`}</div>${debug ? '' : slider}`
  const lastChanged = val(a.at(-1)) !== val(b.at(-1))
  const review = debug
    ? `При x = ${x} на шаге «${labels[missing]}» получаем ${val(b[missing])}. Значение ${val(a[missing])} подошло бы для x = ${inputs[0]}.`
    : first < 0
      ? `При x = ${inputs[0]} и x = ${x} все показанные значения совпадают.`
      : `Первое отличие на шаге ${first + 1}. ${val(a[first])} → ${val(b[first])}. ` +
        (lastChanged
          ? `В конце вместо ${val(a.at(-1))} получаем ${val(b.at(-1))}.`
          : `Последняя строка ${val(b.at(-1))} совпала. Проверь, от каких входов зависит именно она.`)
  let table = labels
    .map((l, j) => {
      const seen = j < s,
        mode = debug
          ? j === missing
            ? 'Искомая строка'
            : ''
          : j === first
            ? 'Первое отличие'
            : changed[j]
              ? 'Изменилось'
              : 'Без изменений'
      return `<div class="traceline ${j === s - 1 ? 'active' : ''}"><span class="ordinal">${j + 1}</span>
 <div>${esc(l)}${seen && mode ? `<small>${mode}</small>` : ''}</div>${debug ? '' : changeCell(a[j], a[j])}${seen ? changeCell(b[j], debug ? b[j] : a[j]) : `<span class="unknown">${debug && j === missing ? 'Твой ответ' : '?'}</span>`}</div>`
    })
    .join('')
  let panel = `<div class="trace ${debug ? 'solve' : ''}"><div class="traceline head"><span></span><span>Действие</span>${debug ? '' : `<span>x = ${esc(inputs[0])}</span>`}<span>x = ${esc(x)}</span></div>${table}</div>`
  let content = ''
  if (!s) {
    let answers = [...labels, 'Все результаты совпадут'],
      correct = first < 0 ? labels.length : first
    let hint = `Проверь, как в «${labels[0]}» участвует x. Остальные входы закреплены. Следи за округлением и знаком.`
    let why
    if (debug) {
      const choices = new Map()
      for (const v of inputs) choices.set(val(run(v)[missing]), v)
      answers = [...choices.keys()]
      const offset = (i * 17) % answers.length
      answers = answers.slice(offset).concat(answers.slice(0, offset))
      correct = answers.indexOf(val(b[missing]))
      hint = missing
        ? `До искомой строки пройди ${labels.slice(0, missing).join(' → ')}. Везде используй x = ${x}.`
        : `Вычисли только «${labels[0]}». ${mission(i).idea}`
      why = answers.map(
        (t) =>
          `Этот результат получился бы при x = ${choices.get(t)}. Сейчас x = ${x}. ${missing ? `Восстанови предыдущее действие «${labels[missing - 1]}».` : 'Проверь, на какое место входа попадает x.'}`,
      )
    } else {
      why = answers.map((_, j) =>
        j === labels.length
          ? `Проверь, не совпал ли только итог. Первый расчёт использует исходные данные для x = ${inputs[0]}.`
          : changed[j]
            ? `В этой строке действительно есть разница. Проверь предыдущие строки, начиная с «${labels[0]}».`
            : `Для «${labels[j]}» оба расчёта дают ${val(a[j])}. Проверь остальные строки.`,
      )
    }
    content = `<div class="challenge"><div><h3>${esc(question)}</h3>${quiz(answers, correct, hint, why, review)}</div>${panel}</div>`
  } else {
    content = panel + dataPath(i, x, b, s - 1)
    if (done)
      content += `<div class="result">${esc(review)}${traps[i] ? `<p>${esc(traps[i])}</p>` : ''}${finalView(i, x, b)}</div>`
  }
  return title + head + content
}
function quiz(answers, correct, hint, why, success) {
  return `<div class="quiz">${answers.map((a, j) => `<button data-right="${j === correct}" data-feedback="${esc(j === correct ? success || a : Array.isArray(why) ? why[j] : why)}" type="button">${esc(a)}</button>`).join('')}<p role="status"></p><details><summary>Подсказка</summary>${esc(hint)}</details></div>`
}

app.onclick = (e) => {
  let b = e.target.closest('[data-right]')
  if (!b) return
  let p = b.parentNode.querySelector('[role=status]')
  b.parentNode.querySelectorAll('button').forEach((t) => t.setAttribute('aria-pressed', String(t === b)))
  p.dataset.mistake = b.dataset.right === 'false'
  p.textContent =
    b.dataset.right === 'true' ? 'Верно. ' + b.dataset.feedback : b.dataset.feedback + ' Попробуй ещё раз.'
}
function render() {
  let [id, m, t, u] = location.hash.slice(1).split('/'),
    i = Number(id),
    d = course[i]
  if (!d) return menu()
  const lab = labs[i],
    p = order.indexOf(i),
    prev = order[p - 1],
    next = order[p + 1],
    story = stories[i]
  if (!d.scenarios.includes(m)) m = entryMode(i)
  const arch = m === 'architecture'
  const state = arch ? architecture.parse(t, u) : null
  const k = arch
    ? state.k
    : m === 'debug'
      ? 2
      : m === 'guide'
        ? i === 55 && +t === 2 && Number.isInteger(+u) && +u > 0 && +u <= 3000
          ? +u
          : 0
        : m === 'compare' && free(i, u)
          ? u
          : Number.isInteger(+u) && +u >= 0 && +u < (m === 'story' ? story.options.length : lab.inputs.length)
            ? +u
            : 1
  let last = arch ? architecture.last : m === 'guide' ? end(i) : m === 'story' ? story.steps : lab.labels.length
  let s = arch ? state.s : Number.isInteger(+t) && +t >= 0 && +t <= last ? +t : 0

  const to = (n) => href(i, m, n, m === 'guide' && n !== 2 ? 0 : k),
    title = name(i)
  document.title = title + ' · ' + modes[m]
  app.className = 'lesson' + (i === 264 ? ' ds-lesson' : '') + (arch ? ' ds-open' : '')
  const glossary = definitions(i)
  const group = groups.find((g) => g[1].includes(i))
  const tabs = Object.keys(modes).filter((v) => d.scenarios.includes(v))
  const root = '../../../'
  const stepName = (j) => (!j ? 'Вход' : j === last ? 'Итог' : String(j))
  const target = m === 'guide' ? 'compare' : m === 'compare' ? 'debug' : m === 'debug' && story ? 'story' : null
  const cta =
    s === last
      ? target
        ? link(
            i,
            target,
            0,
            target === 'compare' ? 1 : 0,
            { compare: 'Изменить условие', debug: 'Решить задачу', story: 'Собрать вместе' }[target] +
              ` ${icon('arrow')}`,
          )
        : next && next < 900
          ? link(next, entryMode(next), 0, undefined, 'Следующий урок ' + icon('arrow'))
          : '<a href="#">К оглавлению</a>'
      : `<a class="primary" href="${to(s + 1)}">${s === 0 ? (m === 'guide' ? 'Начать разбор' : 'Открыть разбор') : s === last - 1 ? 'Показать итог' : 'Дальше'} ${icon('arrow')}</a>`
  app.innerHTML = `
 <div class="crumb"><a href="#">Курс</a><span> / </span>${esc(group[0])}</div>
 <h1><span>${num(i)}</span> ${courseTerms.heading(i, d.title)}</h1>
 <nav class="tabs" aria-label="Опыты">${tabs.map((v) => `<a ${m === v ? 'aria-current="page"' : ''} href="${href(i, v, 0, v === 'compare' ? 1 : undefined)}">${icon(v)} ${i === 264 && v === 'guide' ? 'Кратко' : i === 264 && v === 'story' ? 'Макет Rust' : modes[v]}</a>`).join('')}</nav>
 ${
   arch
     ? architecture.draw(s, k)
     : `<section class="desk">
 <div class="rail"><span>${s === last ? 'Итог' : s ? `Шаг ${s} из ${m === 'guide' ? last - 1 : last}` : 'Начало'}</span><div class="steps" aria-label="Шаги опыта">${Array.from({ length: last + 1 }, (_, j) => `<a href="${to(j)}" ${s === j ? 'aria-current="step"' : j < s ? 'class="past"' : ''}>${stepName(j)}</a>`).join('')}</div></div>
 <div class="task">
 ${m === 'guide' ? `<h2>${esc(mission(i).question)}</h2>` + guide(i, s, k) : m === 'story' ? story.draw(s, k) : experiment(i, m, s, k)}
 </div>
 <nav class="controls" aria-label="Управление шагами"><a href="${href(i, m, 0, m === 'compare' ? 1 : 0)}">${icon('reset')} Сначала</a>${s ? `<a href="${to(s - 1)}">${icon('back')} Назад</a>` : ''}${cta}</nav>
 </section>
 <div class="legend">${courseTerms.focus.has(i) && m !== 'guide' ? '<span>' + courseTerms.experiment(i) + '</span> · ' : ''}Учебный пример · Данные подобраны для разбора, если не указано иное. Знак ≈ означает округление.</div>
 ${s === last && m === 'guide' ? transfer(i) + reviewTask(d) : ''}
 <div class="bridges">${bridges(i, m, k, s, last)}</div>`
 }
 <div class="reference">
 ${glossary ? `<details><summary>Как читать обозначения</summary>${glossary}</details>` : ''}
 ${connections(i)}
 <details><summary>Где это в Rust</summary>${d.context ? '<p>' + esc(d.context) + '</p>' : ''}<p><a href="${root + d.path}">${d.path}</a> · main() ${d.local?.length ? ' · ' + d.local.join(', ') : ''} ${d.functions.length ? '→ ' + d.functions.join(', ') + ' (src/lib.rs)' : ''}</p>Размеры и входы учебной схемы могут отличаться от программы. ${i < 900 ? `<a href="${root + d.path.split('/')[0]}/visual.html">Схема из курса ↗</a>` : ''}</details>
 </div>
 ${s === last && next && next < 900 ? `<p class="peek">Следующий вопрос · ${esc(mission(next).question)}</p>` : ''}
 <footer>${prev ? link(prev, entryMode(prev), 0, undefined, '← ' + num(prev) + ' · ' + courseTerms.heading(prev, course[prev].title)) : ''}${next && (next < 900 || i > 900) ? link(next, entryMode(next), 0, undefined, num(next) + ' · ' + courseTerms.heading(next, course[next].title) + ' →') : '<a href="#">К оглавлению →</a>'}</footer>`
  courseTerms.decorate(app.querySelector('.task, .ds-stage, .ds-home'), i)
}
window.onhashchange = (e) => {
  const before = e.oldURL.split('#')[1]?.split('/'),
    now = location.hash.slice(1).split('/')
  const oldSection = document.activeElement.closest('.ds-body a')
  render()
  const same = before?.slice(0, 2).join() === now.slice(0, 2).join()
  if (!same || !now[0]) scrollTo(0, 0)
  else if (now[1] === 'architecture') {
    const target = app.querySelector('.ds-stage') || app.querySelector('.ds-home')
    if (before[2] !== now[2]) {
      if (now[2] === '4' && (oldSection?.closest('.ds-mobile-jump,.ds-inspector h3') || before[2] === '15')) {
        const node = app.querySelector('.ds-wiring')
        node.scrollIntoView()
        node.querySelector('a').focus({ preventScroll: true })
        return
      }
      if (target.getBoundingClientRect().top < 0 || innerWidth < 800) target.scrollIntoView()
      target.focus({ preventScroll: true })
    } else {
      const kind = ['case', 'layer', 'focus', 'quick', 'chart'].find((key) =>
        oldSection?.hasAttribute('data-' + key),
      )
      const active = kind ? app.querySelector('.ds-body a[data-' + kind + '][aria-current]') : null
      active?.focus({ preventScroll: true })
      if (!active && oldSection?.closest('.ds-wiring')) {
        const map = app.querySelector('.ds-wiring')
        map?.scrollIntoView({ block: 'start' })
        map?.querySelector('a')?.focus({ preventScroll: true })
      }
    }
    return
  } else if (app.querySelector('.desk')?.getBoundingClientRect().top < 0)
    app.querySelector('.desk').scrollIntoView()
  if (same) {
    const focus = app.querySelector('.controls a:last-child')
    focus?.focus({ preventScroll: true })
    if (
      now[1] === 'story' &&
      now[2] !== before[2] &&
      +now[2] &&
      app.querySelector('.task>article')?.getBoundingClientRect().top > innerHeight * 0.6
    )
      app.querySelector('.task>article').scrollIntoView({ block: 'center' })
    if (now[1] === 'guide' && now[0] === '55' && now[2] === '2' && before[2] === '2')
      app.querySelector('.board')?.scrollIntoView()
  }
}
render()

function reviewTask(d) {
  if (d.quiz) {
    const [q, a, b, c, index] = d.quiz
    return `<details class="review"><summary>Проверка из tests/self_check.rs</summary><p>${esc(q)}</p>Какой критерий проверяет именно это задание?${quiz([a, b, c], index, 'Сопоставь упомянутые в вопросе величины с тем, что предлагается измерить.', d.example[4])}<details><summary>Показать критерий</summary>${esc([a, b, c][index])}</details></details>`
  }
  return d.recall
    ? `<details class="review"><summary>Ещё вопрос из курса</summary><p>${esc(d.recall[0])}</p><details><summary>Проверить рассуждение</summary>${esc(d.recall[1])}</details></details>`
    : ''
}

function custom(i, x, s) {
  if (!ranges[i]) return { form: '', slider: '' }
  const [lo, hi, step] = ranges[i],
    rule = `step="${step}" min="${lo}" max="${hi}" value="${x}"`
  return {
    form: `<form data-unit="${i}" data-step="${s}"><label>Своё x от ${lo} до ${hi} <input aria-label="Своё значение x" name="number" type="number" ${rule} required></label> <button>Сравнить</button></form>`,
    slider: s
      ? `<div class="scrub"><label for="slider">Меняй x</label><input id="slider" type="range" ${rule} data-id="${i}" data-step="${s}"><output for="slider">${x}</output></div>`
      : '',
  }
}
app.onsubmit = (e) => {
  e.preventDefault()
  const { unit: i, step } = e.target.dataset
  const k = 'v' + Number(e.target.elements.number.value)
  if (free(i, k)) location.hash = href(i, 'compare', step, k)
}
app.oninput = (e) => {
  const slider = e.target
  if (slider.id !== 'slider') return
  const { id, step } = slider.dataset,
    i = Number(id),
    k = 'v' + Number(slider.value)
  if (!free(i, k)) return
  history.replaceState(null, '', href(i, 'compare', step, k))
  // Keep the live control mounted for pointer capture and keyboard adjustment.
  const copy = document.createElement('main')
  copy.innerHTML = experiment(i, 'compare', +step, k)
  for (let selector of ['.variants', '.trace', '.task>.equation', '.result']) {
    const node = app.querySelector(selector)
    if (node) node.replaceWith(copy.querySelector(selector.replace('.task>', ':scope >')))
  }
  app.querySelector('output').value = slider.value
  app.querySelector('form input').value = slider.value
  app.querySelector('.bridges').innerHTML = bridges(i, 'compare', k)
  for (let a of app.querySelectorAll('.steps a,.controls a:nth-child(2)')) {
    const [n, m, t] = a.hash.slice(1).split('/')
    if (m === 'compare') a.href = href(n, m, t, k)
  }
}

function transfer(i) {
  const task = checkpoints[i]
  if (!task) return ''
  const [q, right, wrong, hint, why] = task
  const pos = (i + q.length) % 2
  return `<section class="transfer"><small class="eyebrow">${groups.some(([, ids]) => ids.at(-1) === i) ? 'Задача на весь раздел' : 'Проверь себя'}</small><h3>${esc(q)}</h3>
 ${quiz(pos ? [wrong, right] : [right, wrong], pos, hint, hint, why)}
 <details><summary>Показать решение</summary>${esc(why)}</details></section>`
}
