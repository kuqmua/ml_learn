// Each lesson is one document. A route selects a location in the document,
// plus the inputs for the corresponding experiment. No step hides another.
for (const i of order) {
  const modes = course[i].scenarios
  modes.splice(modes.indexOf('guide'), 1, 'figure', 'guide', 'example')
}

function readRoute(hash = location.hash) {
  const [id, mode, t, u] = hash.slice(1).split('/')
  const i = +id,
    d = course[i]
  if (!d) return null
  const m = d.scenarios.includes(mode) || mode === 'reference' ? mode : entryMode
  if (m === 'architecture') return { i, m, ...architecture.parse(t, u) }
  const steps = {
    guide: end(i),
    compare: labs[i].labels.length,
    debug: labs[i].labels.length,
    story: stories[i]?.steps,
  }
  const s = Number.isInteger(+t) && +t >= 0 && +t <= steps[m] ? +t : 0
  let k = 0
  if (m === 'guide' && i === 55 && s === 2 && Number.isInteger(+u) && +u >= 0 && +u <= 3000) k = +u
  if (m === 'debug') k = 2
  if (m === 'figure') k = free(i, u) ? u : /^[012]$/.test(u) ? Number(u) : 0
  if (m === 'compare') k = free(i, u) ? u : Number.isInteger(+u) && +u >= 0 && +u < labs[i].inputs.length ? +u : 1
  if (m === 'story' && Number.isInteger(+u) && +u >= 0 && +u < stories[i].options.length) k = +u
  return { i, m, s, k }
}
function explanationStep(i, s, k) {
  const first = s === 0,
    last = s === end(i)
  const title = first ? 'Исходные данные' : last ? 'Итог' : `Шаг ${s}`
  return `<section class="task reading-step" data-step="${s}"><a class="step-tag" href="${href(i, 'guide', s, k)}">${title}</a>${guide(i, s, k)}</section>`
}

function explainDifference(labels, a, b, first, debug) {
  if (first < 0) return '<p>Все промежуточные значения и итог совпали.</p>'
  const lines = []
  function trace(x, y, path = '') {
    if (val(x) === val(y)) return
    if (Array.isArray(x) && Array.isArray(y) && x.length === y.length) {
      x.forEach((v, j) => trace(v, y[j], path + '[' + j + ']'))
      return
    }
    const change = typeof x === 'number' && typeof y === 'number' && Number.isFinite(y - x) ? y - x : null
    lines.push([path || 'Целиком', val(x), val(y), change])
  }
  trace(a[first], b[first])
  const same = labels.findIndex((_, j) => j > first && val(a[j]) === val(b[j]))
  const numeric = lines.some((l) => l[3] !== null)
  const columns = ['Индекс', 'Было', 'Стало', ...(numeric ? ['Сдвиг Δ'] : [])]
  const rows = lines.map(([pos, x, y, d]) => [pos, x, y, ...(numeric ? [d ?? '—'] : [])])
  const title = (debug ? 'Проверка шага ' : 'Первое отличие · шаг ') + (first + 1) + ' · ' + labels[first]
  const graphic = plates.table(columns, rows, { scale: [3] })
  return (
    plates.layout(plates.panel(title, graphic)) +
    (!debug && same >= 0
      ? `<p>На шаге ${same + 1} «${esc(labels[same])}» результаты снова совпали. По этой строке уже нельзя отличить один вход от другого.</p>`
      : '')
  )
}

function reference(i) {
  const d = course[i],
    glossary = definitions(i)
  return `${glossary ? `<h2>Как читать обозначения</h2><div class="glossary">${glossary}</div>` : ''}
  <section class="rust"><h3>Где это в Rust</h3>${d.context ? '<p>' + esc(d.context) + '</p>' : ''}
  <p><a href="../../../${d.path}">${d.path}</a> · main() ${d.local?.length ? ' · ' + d.local.join(', ') : ''} ${d.functions.length ? '→ ' + d.functions.join(', ') + ' (src/lib.rs)' : ''}</p>
  Размеры и входы учебной схемы могут отличаться от программы. ${i < 900 ? `<a href="../../../${d.path.split('/')[0]}/visual.html">Схема из курса ↗</a>` : ''}</section>
  ${guidebook.references(i)}
  <div class="links-next">${connections(i)}</div>`
}
const captions = {
  architecture: 'Вся модель',
  figure: 'Интерактивная схема',
  guide: 'Разбор по шагам',
  example: 'Другой пример',
  compare: 'Эксперимент',
  story: 'Связь с другими темами',
  debug: 'Практика',
  reference: 'Справка',
}
function contents(i) {
  return ['guide', 'example', 'figure', 'compare', 'story', 'debug', 'architecture', 'reference'].filter(
    (m) => course[i].scenarios.includes(m) || m === 'reference',
  )
}
function chapterBody({ i, m, k, s }) {
  const mark = `<small class="chapter-mark">${i === 264 && m === 'story' ? 'Численный макет Rust' : captions[m]}${m === 'compare' && courseTerms.focus.has(i) ? ' · ' + courseTerms.experiment(i) : ''}</small>`
  switch (m) {
    case 'figure':
      return figures.html(i, k)
    case 'guide':
      return (
        `<div class="opening"><h2>${esc(mission(i).question)}</h2></div>` +
        guidebook.intro(i) +
        Array.from({ length: end(i) + 1 }, (_, j) => explanationStep(i, j, j === 2 ? k : 0)).join('') +
        guidebook.recap(i) +
        guidebook.model(i)
      )
    case 'architecture':
      return architecture.chapter({ s, k })
    case 'example':
      return secondExample(i)
    case 'story':
      return mark + `<div class="task story-content">${stories[i].draw(stories[i].steps, k)}</div>`
    case 'compare':
      return mark + `<div class="task">${experiment(i, m, k)}</div><div class="bridges">${bridges(i, m, k)}</div>`
    case 'debug':
      return mark + `<div class="task">${experiment(i, m, k)}</div>${transfer(i)}${reviewTask(i)}`
    case 'reference':
      return reference(i)
  }
}
function sectionOf(m) {
  return app.querySelector(`[data-chapter="${m}"]`)
}
// One Tab stop per layer selector. Arrows move focus without re-rendering
// the whole model; Enter follows the selected layer's ordinary link.
function layerControls(chapter) {
  for (const group of chapter.querySelectorAll('.ds-chart, .ds-stripe, .ds-layerbar')) {
    const links = [...group.querySelectorAll('a')]
    const selected = group.querySelector('a[aria-current]') || links[0]
    group.setAttribute('role', 'toolbar')
    group.setAttribute('aria-label', 'Слои · стрелки для перемещения, Enter для выбора')
    for (const link of links) link.tabIndex = link === selected ? 0 : -1
    group.onkeydown = (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
      const current = links.indexOf(event.target)
      if (current < 0) return
      const columns = links.findIndex(link => link.offsetTop >= links[0].offsetTop + links[0].offsetHeight)
      const stride = columns > 0 ? columns : 1
      const next = {
        ArrowLeft: current - 1, ArrowRight: current + 1,
        ArrowUp: current - stride, ArrowDown: current + stride,
        Home: 0, End: links.length - 1,
      }[event.key]
      if (next === undefined) return
      event.preventDefault()
      if (!links[next]) return
      links[current].tabIndex = -1
      links[next].tabIndex = 0
      links[next].focus()
    }
  }
}
function paint(state, keepControl = false) {
  const { i, m, k, s } = state
  let target = sectionOf(m)
  const chapter = keepControl ? document.createElement('section') : target
  chapter.innerHTML = chapterBody(state)
  if (m === 'architecture') layerControls(chapter)
  if (m === 'guide') showRust(chapter.querySelector('.gb-recap'), course[i].path, '../../../', course[i].rustReading)
  if (m === 'example') showVideos(chapter.querySelector('.second-case'), i)
  // One term legend per local calculation rather than one glossary per label.
  const seen = new Set()
  for (const part of chapter.querySelectorAll('.task,.ds-stage,.ds-home')) {
    courseTerms.decorate(part, i, null, m === 'guide' ? seen : undefined)
  }
  if (m === 'story') {
    const visuals = routePlots.render(i, k)
    for (const step of chapter.querySelectorAll('[data-step]')) {
      const j = +step.dataset.step
      const a = document.createElement('a')
      a.className = 'step-tag'
      a.href = href(i, m, j, k)
      a.textContent = `Шаг ${j}`
      step.prepend(a)
      if (visuals[j]) step.insertAdjacentHTML('beforeend', plates.layout(visuals[j]))
    }
  }
  courseMath.decorate(chapter)
  if (keepControl) {
    const live = target.querySelector('.scrub')
    const form = target.querySelector('form')
    // Never detach the slider. Removing a focused range input also cancels
    // pointer capture in the middle of a drag.
    for (const selector of ['.variants', '.challenge', '.worked', '.bridges']) {
      target.querySelector(selector).replaceWith(chapter.querySelector(selector))
    }
    const key = target.querySelector('.term-key'),
      nextKey = chapter.querySelector('.term-key')
    if (key && nextKey) key.replaceWith(nextKey)
    else if (key) key.remove()
    else if (nextKey) target.querySelector('.challenge').before(nextKey)
    const x = inputValue(i, k)
    live.querySelector('input').value = x
    live.querySelector('output').value = x
    form.elements.number.value = x
  }
  target.dataset.variant = k
  target.dataset.at = s
}
// The picture and the comparison describe the same experiment. Keep the
// inputs in step even when the learner scrolls instead of using the link.
function syncExperiment({ i, m, k }) {
  if (m !== 'figure' && m !== 'compare') return
  const other = m === 'figure' ? 'compare' : 'figure'
  if (sectionOf(other).dataset.variant !== String(k)) paint({ i, m: other, k, s: 0 })
}
function locate({ i, m, s, k }) {
  const root = sectionOf(m)
  if (m === 'debug' && dependence.selection(+app.dataset.lesson).length)
    return root.querySelector('[data-correlations]') || root
  if (m === 'guide' && atlas.read(i).length) return root.querySelector('.atlas')
  if (!s) return root
  const step = m === 'architecture' && s === 4 && k >= 160 ? 'weights' : s
  return root.querySelector(`[data-step="${step}"]:not(form,input)`) || root
}
function render(jump = true, from = null) {
  const state = readRoute()
  document.querySelector('.reading-index').href = state ? 'library.html#lesson-' + state.i : 'library.html'
  if (!state) {
    app.removeAttribute('data-lesson')
    menu()
    if (jump) scrollTo(0, 0)
    return
  }
  const { i, m, k, s } = state,
    d = course[i],
    fresh = app.dataset.lesson !== String(i)
  document.title = `${num(i)} · ${d.title} · ${captions[m]}`
  if (fresh) {
    const chapters = contents(i),
      p = order.indexOf(i),
      prev = order[p - 1],
      next = order[p + 1]
    app.className = 'lesson reader book' + (i === 264 ? ' ds-lesson ds-open' : '')
    app.dataset.lesson = i
    app.innerHTML = `<div class="crumb"><a href="#">Курс</a><span> / </span>${esc(groups.find((g) => g[1].includes(i))[0])}</div>
    <h1><span>${num(i)}</span> ${courseTerms.heading(i, d.title)}</h1>
    ${d.reasoning ? `<section class="topic-start"><h2>О чём этот урок</h2><p>${esc(d.reasoning.topic)}</p><p><b>Что разберём.</b> ${esc(d.reasoning.route)}</p></section>` : ''}
    ${chapters.map((v) => `<section class="chapter ${v}" data-chapter="${v}"></section>`).join('')}
    <div class="onward"><a href="${href(i)}">↑ К началу урока</a>
    ${next && (next < 900 || i > 900) ? `${link(next, entryMode, 0, undefined, 'Дальше · ' + name(next) + ' →')}` : '<a href="#">Вернуться к оглавлению →</a>'}</div>
    <footer>${prev ? link(prev, entryMode, 0, undefined, '← ' + name(prev)) : ''}<a href="#">Все уроки</a></footer>`
    for (const v of chapters) paint(v === m ? state : readRoute(href(i, v, 0, v === 'compare' ? 1 : undefined)))
    lessonReading.index(app, i)
  } else {
    const root = sectionOf(m)
    const changed =
      m === 'architecture'
        ? root.querySelector(`[data-step="${s}"]`)?.dataset.state !== String(k) || root.dataset.at !== String(s)
        : root.dataset.variant !== String(k)
    if (changed) paint(state)
  }
  if (m === 'debug') {
    const chart = sectionOf(m).querySelector('[data-correlations]')
    const pair = dependence.selection(i)
    if (chart && pair.length && chart.dataset.pair !== pair.join(',')) chart.outerHTML = dependence.render(i)
  }
  syncExperiment(state)
  if (!jump) return
  const part = location.hash.split('/part/')[1]
  if (part && lessonReading.jump(app, part)) return
  const target = locate(state)
  if (from && !fresh) {
    const matching = Array.from(sectionOf(m).querySelectorAll('a')).filter(
      (a) => a.hash === location.hash && a.matches(from.selector),
    )[from.index]
    if (matching) {
      scrollBy(0, matching.getBoundingClientRect().top - from.top)
      matching.focus({ preventScroll: true })
      return
    }
  }
  if (m === entryMode && target === sectionOf(m)) scrollTo(0, 0)
  else {
    target.scrollIntoView()
    if (!fresh) {
      target.tabIndex = -1
      target.focus({ preventScroll: true })
    }
  }
}
let navigation = null
app.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]')
  if (!a || e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return
  navigation = null
  const selector = [
    '.story .mx-cell',
    '[data-variant]',
    '[data-layer]',
    '[data-case]',
    '[data-quick]',
    '[data-focus]',
    '[data-chart]',
    '.pill',
  ].find((name) => a.matches(name))
  const chapter = a.closest('[data-chapter]')
  const next = readRoute(a.hash)
  if (
    selector &&
    chapter &&
    next?.i === +app.dataset.lesson &&
    next.m === chapter.dataset.chapter &&
    !a.closest('.wordrow')
  ) {
    navigation = {
      selector,
      top: a.getBoundingClientRect().top,
      index: [...chapter.querySelectorAll('a')]
        .filter((el) => el.hash === a.hash && el.matches(selector))
        .indexOf(a),
    }
  }
  if (a.hash === location.hash && a.hash) {
    e.preventDefault()
    render(true, navigation)
    navigation = null
  }
})
app.onsubmit = (e) => {
  e.preventDefault()
  const k = 'v' + Number(e.target.elements.number.value)
  if (free(+e.target.dataset.unit, k)) location.hash = href(e.target.dataset.unit, 'compare', 0, k)
}
app.oninput = (e) => {
  if (e.target.matches('.viz-slide input')) {
    const i = +app.dataset.lesson,
      k = 'v' + Number(e.target.value)
    if (!free(i, k)) return
    const root = sectionOf('figure')
    history.replaceState(null, '', href(i, 'figure', 0, k))
    figures.adjust(root, i, k)
    root.dataset.variant = k
    syncExperiment({ i, m: 'figure', k })
    return
  }
  if (e.target.id !== 'slider') return
  const i = +e.target.dataset.id,
    k = 'v' + Number(e.target.value)
  if (!free(i, k)) return
  history.replaceState(null, '', href(i, 'compare', 0, k))
  const state = readRoute()
  paint(state, true)
  syncExperiment(state)
}
if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
window.onhashchange = () => {
  render(true, navigation)
  navigation = null
}
render()
