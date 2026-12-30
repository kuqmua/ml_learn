const { course, groups } = inventory,
  order = groups.flatMap((g) => g[1]),
  app = document.querySelector('#app')
const num = (i) => (i > 900 ? ['Iris', 'SMS', 'Wine'][i - 901] : String(i).padStart(3, '0'))
const { esc, quiz } = courseUI
function val(v) {
  if (Array.isArray(v)) return '[' + v.map(val).join(', ') + ']'
  if (typeof v !== 'number') return String(v)
  if (!Number.isFinite(v)) return v < 0 ? '−∞' : '∞'
  let rounded = +v.toFixed(5)
  if (v !== 0 && abs(v) < 0.00001) return '≈' + v.toExponential(3)
  // Near a whole number, ordinary rounding can hide the effect of ε in
  // LayerNorm (176, 322) and contradict the seven-digit prediction table.
  if (Number.isInteger(rounded) && abs(v - rounded) > 1e-12) rounded = +v.toPrecision(7)
  return (abs(v - rounded) > 1e-12 ? '≈' : '') + String(rounded)
}
const cell = (v) =>
  Array.isArray(v)
    ? courseMath.value(v, val) || courseMath.collection(v.map(cell))
    : `<span class="value">${courseMath.text(val(v))}</span>`
const entryMode = 'guide'
const href = (i, m = entryMode, s = 0, k = m === 'architecture' ? 25 : 0) => `#${i}/${m}/${s}/${k}`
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
  chapter = '',
  unfinished = false
function menu() {
  document.title = 'Практикум · ML на Rust'
  app.className = 'catalog'
  app.innerHTML = `<div class="search" role="search"><label>${icon('search')}<input type="search" aria-label="Найти урок" placeholder="Номер, термин или функция Rust" id="search"></label><select aria-label="Раздел"><option value="">Все разделы</option>${groups.map(([g], j) => `<option value="${j}">${pad(j + 1)} / ${g}</option>`).join('')}</select>
  <div class="filter-result"><span role="status"></span><button type="button">Сбросить</button></div></div>
  <section class="cover">
<div class="words"><small class="eyebrow">Интерактивный курс</small>
<h1>Как работает<br><em>языковая модель</em></h1>
<p>От двух массивов до генерации текста. Читай расчёты сверху вниз, меняй числа и проверяй свои догадки.</p>
<div class="jump"><a class="primary" href="${href(1)}">Читать с первого урока ${icon('arrow')}</a>${link(173, 'guide', 0, 0, 'Разобрать внимание (attention)')}</div></div>
<div id="preview"></div></section>
<div class="library" id="list"></div>`
  preview(1)
  lessonReading.resume(app.querySelector('.search'), (id, inLab) =>
    inLab ? href(id) : `../../../${course[id].path.split('/')[0]}/visual.html`,
  )
  let input = app.querySelector('#search'),
    select = app.querySelector('select')
  input.value = query
  select.value = chapter
  const reset = app.querySelector('.filter-result button')
  const progress = lessonProgress.catalog(app.querySelector('.search'), draw, groups.map(([, ids]) => ids), id => href(id))
  progress.box.checked = unfinished
  const index = new Map()
  groups.forEach(([g, ids], j) => {
    for (const i of ids) {
      index.set(i, courseTerms.searchIndex(i, [
        num(i), course[i].title, g, courseTerms.sectionAliases[j], course[i].path, labs[i].term,
        ...course[i].functions, ...(course[i].local || []), mission(i).question,
      ]))
    }
  })
  function draw(scrollToSearch = true) {
    query = input.value
    chapter = select.value
    unfinished = progress.box.checked
    const hit = courseTerms.filter(query)
    let matches = 0
    app.querySelector('#list').innerHTML =
      groups
        .map(([g, ids], j) => {
          if (chapter && +chapter !== j) return ''
          const rows = ids.filter((i) => (!unfinished || (i < 900 && !progress.done(i))) && hit(i, index.get(i)))
          matches += rows.length
          return rows.length
            ? `<section><h2><span>${pad(j + 1)}</span><div>${courseTerms.section(j, g)}</div></h2><div class="grid">${rows.map((i) => link(i, entryMode, 0, undefined, `<b>${num(i)}</b><div><strong>${courseTerms.heading(i, course[i].title)}</strong><span>${esc(mission(i).question)}</span></div>${icon('arrow')}`)).join('')}</div></section>`
            : ''
        })
        .join('') || `<p>${esc(progress.empty(query, chapter))}</p>`
    for (const number of app.querySelectorAll('.grid a > b'))
      if (progress.done(Number(number.textContent))) number.parentElement.classList.add('completed')
    reset.disabled = !query && !chapter && !unfinished
    app.querySelector('.cover').hidden = !reset.disabled
    app.querySelector('.filter-result [role=status]').textContent = `Найдено: ${matches}`
    if (scrollToSearch && app.getBoundingClientRect().top < 0) app.scrollIntoView()
  }
  input.onkeydown = (event) => {
    if (event.key === 'Enter' && !event.isComposing) app.querySelector('.grid a')?.click()
  }
  reset.onclick = () => {
    input.value = select.value = ''
    progress.box.checked = false
    draw()
    input.focus()
  }
  input.oninput = select.onchange = draw
  draw()
}

function grid(str) {
  let bars = str.startsWith('#'),
    rows = str
      .replace(/^#/, '')
      .split(';')
      .map((r) => r.split(','))
  if (!bars) return courseMath.grid(rows)
  const top = max(...rows.flat().map((n) => Number(n.replace(/^!/, '')) || 0), 0.000001)
  return courseUI.table([], rows, {
    rowHeader: false,
    cell: (n) => {
      const label = n.replace(/^!/, '')
      return {
        html: `${esc(label)}<meter aria-label="Относительная величина" value="${Number(label) || 0}" max="${top}"></meter>`,
      }
    },
  })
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
  const reason = course[i].reasoning?.causes[s - 1]
  const extra = workings[i + '-' + s]
  const board = (diagram(i, s, k) || sequence(i, s)) + (extra ? formula(extra) : '')
  const chart = hasDiagram(i) && i !== 106 ? '' : progression.render(i, s, end(i))
  return `<div class="workspace">
 <article class="explain ${finished ? 'result' : ''}">
 ${speech}
 ${reason ? `<p class="step-reason">${esc(reason)}</p>` : ''}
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
    courseMath.collection(actual.map((v, j) => changeCell(v, prior?.[j])))
  )
}
function dataPath(i, x, r, j) {
  if (i === 11) {
    const [a, b] = courseMath.operands(i, x)
    if (j === 3) return ''
    const terms = (c) => a[0].map((v, k) => `${val(v)} × ${b[k][c]}`)
    if (j < 2) return formula(`[${terms(j).join(', ')}] → ${val(r[j])}`)
    return b[0].map((_, c) => formula(`${terms(c).join(' + ')} = ${val(r[j][c])}`)).join('')
  }
  const v = val(x),
    before = j ? r[j - 1] : x
  const line = {
    1: [`1 × (${v})`, `2 × 1`, `${val(r[0])} + 2`],
    2: ['|3|', `|${v}|`, `3 + ${val(r[1])}`],
    3: [`3 + |${v}|`, `[3², (${v})²]`, `9 + ${val(x * x)}`, `√${val(r[2])}`],
    4: [`[4 − 1, ${v} − 2]`, `[3², (${val(x - 2)})²]`, `9 + ${val(sq(x - 2))}`],
    5: [`[3², (${val(x - 2)})²]`, `9 + ${val(sq(x - 2))}`, `√${val(r[1])}`],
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
      r
        .at(-1)
        .map((value, c) =>
          formula(w.map((v, j) => val(v) + ' × ' + rows[j][c]).join(' + ') + ' → ' + val(value)),
        )
        .join('')
    )
  }
  if ([171, 172, 186].includes(i))
    return bars(
      r.at(-1).map((_, j) => 'ID ' + j),
      r.at(-1),
    )
  if (i === 11) return courseMath.product(...courseMath.operands(i, x), 0, { trace: false })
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
  const reason = course[i].forecast?.[k - 1]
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
    for (const v of inputs) {
      const answer = val(run(v)[missing])
      if (!choices.has(answer)) choices.set(answer, [])
      choices.get(answer).push(v)
    }
    answers = [...choices.keys()]
    const offset = (i * 17) % answers.length
    answers = answers.slice(offset).concat(answers.slice(0, offset))
    correct = answers.indexOf(val(b[missing]))
    hint = missing
      ? `До искомой строки пройди ${labels.slice(0, missing).join(' → ')}. Везде используй x = ${x}.`
      : `Вычисли только «${labels[0]}». ${mission(i).idea}`
    why = answers.map(
      (t) =>
        `Этот результат получился бы при ${choices.get(t).map(v => `x = ${v}`).join(' или ')}. Сейчас x = ${x}. ${missing ? `Восстанови предыдущее действие «${labels[missing - 1]}».` : 'Проверь, на какое место входа попадает x.'}`,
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
   ${quiz(answers, correct, hint, why, reason ? `${review} ${reason}` : review)}</div>
   <div class="worked"><h3>${debug ? 'Решение по шагам' : 'Два расчёта рядом'}</h3>
   ${panel}<div class="result">
   ${explainDifference(labels, a, b, debug ? missing : first, debug)}
   ${finalView(i, x, b)}</div>
   ${debug ? traces.trial(i, x) + dependence.render(i) : traces.charts(i, x) + traces.lesson(i, x)}</div>`
  )
}
app.onclick = (e) => {
  const reveal = e.target.closest('[data-review-answer]')
  if (reveal) {
    const open = reveal.getAttribute('aria-expanded') !== 'true'
    reveal.setAttribute('aria-expanded', String(open))
    reveal.textContent = open ? 'Закрыть разбор' : 'Показать разбор'
    const result = reveal.nextElementSibling
    result.textContent = open ? reveal.dataset.reviewAnswer : ''
    if (open) courseMath.decorate(result)
    return
  }
  const button = e.target.closest('.quiz [data-right]')
  if (button) courseUI.answer(button)
}
function reviewAnswer(text) {
  return `<button type="button" aria-expanded="false" data-review-answer="${esc(text)}">Показать разбор</button><p role="status"></p>`
}
const directHints = {
  187: 'Нарисуй первую строку причинной маски. Какие значения в ней доступны?',
  190: 'Порядок действий важен: сначала найди потерю для каждой позиции, потом усредни.',
  192: 'Подпиши под каждой строкой логитов номер токена, который она предсказывает.',
  196: 'Сколько разных строк K хранится на одну позицию? Сколько строк V?',
  199: 'Раздели две операции: какие пары нужно вычислить и какие пары нужно прочитать?',
}
function reviewTask(i) {
  const d = course[i]
  if (d.quiz) {
    const [q, a, b, c, index] = d.quiz
    const title = d.criteria ? 'Как проверить результат?' : 'Ещё вопрос из курса'
    const hint = d.criteria
      ? 'Сопоставь величины в задании с тем, что предлагается измерить.'
      : directHints[i]
    const feedback = d.criteria
      ? d.criteria.map(id => `Этот критерий относится к уроку ${num(id)} «${course[id].title}».`)
      : d.feedback
    return `<section class="review"><h3>${title}</h3><p>${esc(q)}</p>${quiz([a, b, c], index, hint, feedback)}${reviewAnswer([a, b, c][index])}</section>`
  }
  return d.recall
    ? `<section class="review"><h3>Ещё вопрос из курса</h3><p>${esc(d.recall[0])}</p>${reviewAnswer(d.recall[1])}</section>`
    : ''
}

function custom(i, x, s) {
  if (!ranges[i]) return { form: '', slider: '' }
  return courseUI.experimentInput(i, s, x, ranges[i])
}
function transfer(i) {
  const task = checkpoints[i]
  if (!task) return ''
  const [q, right, wrong, hint, why] = task
  const pos = (i + q.length) % 2
  return `<section class="transfer"><small class="eyebrow">${groups.some(([, ids]) => ids.at(-1) === i) ? 'Задача на весь раздел' : 'Проверь себя'}</small><h3>${esc(q)}</h3>
 ${quiz(pos ? [wrong, right] : [right, wrong], pos, hint, 'Проверь, выполняется ли условие задачи.', why)}
 ${reviewAnswer(why)}</section>`
}
function stage(s) {
  let p = s.indexOf(':')
  return `<b>${esc(s.slice(0, p))}</b>` + grid(s.slice(p + 1))
}
