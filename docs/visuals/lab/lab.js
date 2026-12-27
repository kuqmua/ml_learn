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
const cell = (v) => courseMath.value(v, val) || `<span class="value">${esc(val(v))}</span>`
const entryMode = (i) => (+i === 264 ? 'architecture' : 'guide')
const href = (i, m = entryMode(i), s = 0, k = m === 'architecture' ? 25 : 0) => `#${i}/${m}/${s}/${k}`
const name = (i) => `${num(i)} · ${esc(course[i].title)}`

const link = (i, m, s, k, label = name(i)) => `<a href="${href(i, m, s, k)}">${label}</a>`
const end = (i) => course[i].walk[1].split('~').length + 1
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
<p>От двух массивов до генерации текста. Читай расчёты сверху вниз, меняй числа и проверяй свои догадки.</p>
<div class="jump"><a class="primary" href="${href(1)}">Читать с первого урока ${icon('arrow')}</a>${link(173, 'guide', 0, 0, 'Разобрать внимание (attention)')}</div></div>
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
  if (!bars && rows.length === 1 && rows[0].length === 1 && courseMath.numeric(rows))
    return courseMath.scalar(rows[0][0])
  if (!bars && courseMath.numeric(rows))
    return courseMath.array(
      rows.map((row) => row.map((v) => v.replace(/^!/, ''))),
      { mark: (r, c) => (rows[r][c].startsWith('!') ? 'mx-left' : '') },
    )
  let top = max(...rows.flat().map((n) => Number(n.replace(/^!/, '')) || 0), 0.000001)
  return `<div class="scroll"><table>${rows.map((r) => `<tr>${r.map((n) => `<td class="${n.startsWith('!') ? 'marked' : ''}">${esc(n.replace(/^!/, ''))}${bars ? `<meter aria-label="Относительная величина" value="${Number(n.replace(/^!/, '')) || 0}" max="${top}"></meter>` : ''}</td>`).join('')}</tr>`).join('')}</table></div>`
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
  const chart = hasDiagram(i) && i !== 106 ? '' : progression.render(i, s, end(i))
  return `<div class="workspace">
 <article class="explain ${finished ? 'result' : ''}">
 ${speech}
 ${!s ? `<div class="take"><b>С чего начать</b><p>${esc(startWith[i] || caption)}</p></div>` : ''}
 </article>
 <div class="board${chart ? ' with-chart' : ''}"><div class="sheet">${board}</div>${chart}</div>
 ${finished ? `<div class="take"><b>Запомни</b><p>${esc(note)}</p>${traps[i] ? `<p>${esc(traps[i])}</p>` : ''}</div>` : lastOp ? `<div class="take"><b>Твой прогноз</b><p>${esc(q)}</p></div>` : ''}
 </div>
 ${!s ? `<p class="origin">Учебные данные${board.includes('≈') ? ' · знак ≈ означает округление' : ''}</p>` : ''}
 ${!s && recall ? `<p class="recall">${esc(recall[1])} ${link(recall[0], 'guide', recall[2] || end(recall[0]), 0, 'К расчёту ' + num(recall[0]) + ' ↗')}</p>` : ''}
 ${i === 55 && s === 2 ? lineWalk(k) : ''}
`
}

function changeCell(actual, prior) {
  if (!Array.isArray(actual)) {
    const changed = val(actual) !== val(prior)
    return `<span class="value ${changed ? 'corrected' : ''}">${esc(val(actual))}</span>`
  }
  return (
    courseMath.value(actual, val, prior, true) ||
    `<div class="array">${actual.length ? actual.map((v, j) => changeCell(v, prior?.[j])).join('') : '[ ]'}</div>`
  )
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
function experiment(i, m, k) {
  const { inputs, run, labels, given } = labs[i],
    debug = m === 'debug'
  const x = inputValue(i, k),
    a = run(inputs[0]),
    b = run(x)
  const changed = labels.map((_, j) => val(b[j]) !== val(a[j])),
    first = changed.indexOf(true)
  const missing = changed.lastIndexOf(true)
  let question = debug ? `Что получишь на шаге «${labels[missing]}»?` : 'Где впервые изменится результат?'
  const selected = 0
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
  const title = `<h2>${debug ? 'Какой результат получится на новом входе?' : what[i] || 'Как изменится расчёт при новом входе?'}</h2>`
  const { form, slider } = custom(i, x, labels.length)
  const head = `<div class="paper"><b>${courseMath.inputs(i, given)}</b>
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
      const mode = debug
        ? j === missing
          ? 'Искомая строка'
          : ''
        : j === first
          ? 'Первое отличие'
          : changed[j]
            ? 'Изменилось'
            : 'Без изменений'
      const work = dataPath(i, x, b, j)
      const values = (v, prior, input) =>
        `<div class="trace-value" data-input="x = ${esc(input)}">${changeCell(v, prior)}</div>`
      return `<div class="trace-step" data-step="${j + 1}">
      <div class="traceline"><a class="ordinal" href="${href(i, m, j + 1, k)}" aria-label="Шаг ${j + 1}">${j + 1}</a>
      <div>${esc(l)}${mode ? `<small>${mode}</small>` : ''}</div>
      ${debug ? '' : values(a[j], a[j], inputs[0])}${values(b[j], debug ? b[j] : a[j], x)}</div>${work}</div>`
    })
    .join('')
  let panel = `<div class="trace ${debug ? 'solve' : ''}"><div class="traceline head"><span></span><span>Действие</span>${debug ? '' : `<span>x = ${esc(inputs[0])}</span>`}<span>x = ${esc(x)}</span></div>${table}</div>`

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
  return (
    title +
    head +
    `<div class="challenge"><h3>${esc(question)}</h3>
   ${quiz(answers, correct, hint, why, review)}</div>
   <div class="worked"><h3>${debug ? 'Решение по шагам' : 'Два расчёта рядом'}</h3>
   ${panel}${debug ? traces.trial(i, x) + dependence.render(i) : traces.charts(i, x) + traces.lesson(i, x)}<div class="result">
   ${explainDifference(labels, a, b, debug ? missing : first, debug)}
   ${finalView(i, x, b)}</div></div>`
  )
}
function quiz(answers, correct, hint, why, success) {
  return `<div class="quiz">${answers.map((a, j) => `<button data-right="${j === correct}" data-feedback="${esc(j === correct ? success || a : Array.isArray(why) ? why[j] : why)}" type="button">${esc(a)}</button>`).join('')}<p role="status"></p><p class="hint"><b>Подсказка</b> · ${esc(hint)}</p></div>`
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
function reviewTask(d) {
  if (d.quiz) {
    const [q, a, b, c, index] = d.quiz
    return `<section class="review"><h3>Ещё одна проверка по заданию из курса</h3><p>${esc(q)}</p>Какой критерий проверяет именно это задание?${quiz([a, b, c], index, 'Сопоставь упомянутые в вопросе величины с тем, что предлагается измерить.', d.example[4])}<section><h3>Как проверить</h3>${esc([a, b, c][index])}</section></section>`
  }
  return d.recall
    ? `<section class="review"><h3>Ещё вопрос из курса</h3><p>${esc(d.recall[0])}</p><section><h3>Решение</h3>${esc(d.recall[1])}</section></section>`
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
function transfer(i) {
  const task = checkpoints[i]
  if (!task) return ''
  const [q, right, wrong, hint, why] = task
  const pos = (i + q.length) % 2
  return `<section class="transfer"><small class="eyebrow">${groups.some(([, ids]) => ids.at(-1) === i) ? 'Задача на весь раздел' : 'Проверь себя'}</small><h3>${esc(q)}</h3>
 ${quiz(pos ? [wrong, right] : [right, wrong], pos, hint, hint, why)}
 <section><h3>Разбор</h3>${esc(why)}</section></section>`
}
function stage(s) {
  let p = s.indexOf(':')
  return `<b>${esc(s.slice(0, p))}</b>` + grid(s.slice(p + 1))
}
