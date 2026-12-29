// The route, not the package number, determines when a project is due.
const workshop = (() => {
  const { esc } = courseUI
  const route = new Map()
  for (const [index, [, ids]] of inventory.groups.entries()) {
    const end = ids.at(-1)
    if (!sectionProjects.has(end)) continue
    ids.forEach((id, step) => route.set(id, { end, index, step, count: ids.length }))
  }
  function brief(id) {
    const place = route.get(id)
    if (!place) return ''
    const { end, index, step, count } = place
    const item = sectionProjects.get(end)
    return `<div class="ws-brief"><small>Раздел ${index + 1} · урок ${step + 1} из ${count}</small>
      <h3>${esc(item.title)}</h3><p>${esc(item.brief)}</p></div>`
  }
  function exercise(end) {
    const item = sectionProjects.get(end)
    return `<p>${esc(item.brief)}</p><p>${esc(item.question)}</p>
      <label>Твой расчёт · введи число
        <input type="text" inputmode="decimal" autocomplete="off" maxlength="40">
      </label>
      <div class="ws-actions"><button type="button" data-do="check">Проверить</button>
      <button type="button" data-do="hint">Подсказка</button>
      <button type="button" data-do="explain">Показать расчёт</button></div>
      <p role="status"></p><div class="ws-decision"></div>`
  }
  function projectCard(id) {
    const place = route.get(id)
    if (!place) return ''
    const { end } = place
    return `<section class="ws" data-project="${end}">
      <h3>Практика раздела · ${esc(sectionProjects.get(end).title)}</h3>
      <div class="ws-body">${end === id ? exercise(end) : `<button type="button" data-do="start">Попробовать сейчас</button>
      <p>К этой задаче вернёмся в конце раздела, в уроке ${String(end).padStart(3, '0')}.</p>`}</div></section>`
  }
  function assess(item, raw) {
    const text = raw.trim().replace(',', '.').replace('−', '-')
    if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(text))
      return { message: 'Введи одно число без единиц измерения. Дробную часть можно отделить запятой.' }
    const value = Number(text)
    if (value === item.answer) return { ok: true, message: 'Верно. ' + item.calculation }
    return { message: (value === item.trap ? item.diagnosis : item.hint) + ' Попробуй ещё раз.' }
  }
  function handle(box, action) {
    const end = +box.dataset.project
    const item = sectionProjects.get(end)
    if (action === 'start' || action === 'reset') {
      box.querySelector('.ws-body').innerHTML = exercise(end)
      box.querySelector('input').focus()
      return
    }
    const status = box.querySelector('[role=status]')
    const decision = box.querySelector('.ws-decision')
    if (action === 'hint') {
      status.textContent = item.hint
      return
    }
    if (action === 'action' || action === 'alternative') {
      const correct = action === 'action'
      decision.querySelector('[role=status]').textContent = correct
        ? 'Решение принято. ' + item.review
        : 'Пересмотри решение. ' + item.review
      for (const choice of decision.querySelectorAll('[aria-pressed]'))
        choice.setAttribute('aria-pressed', String(choice.dataset.do === action))
      return
    }
    const input = box.querySelector('input')
    const result = action === 'explain' ? { ok: true, message: item.calculation } : assess(item, input.value)
    status.textContent = result.message
    if (!result.ok) {
      input.select()
      return
    }
    input.readOnly = true
    box.querySelector('.ws-actions').remove()
    const order = route.get(end).index % 2 ? ['alternative', 'action'] : ['action', 'alternative']
    decision.innerHTML = `<h4 tabindex="-1">Что предложишь команде?</h4>
      <div class="ws-actions">${order.map(key => `<button type="button" data-do="${key}" aria-pressed="false">${esc(item[key])}</button>`).join('')}</div>
      <p role="status"></p><button type="button" data-do="reset">Решить заново</button>`
    decision.querySelector('h4').focus()
  }
  if (typeof document !== 'undefined') {
    document.addEventListener('click', event => {
      const button = event.target.closest('.ws [data-do]')
      if (button) handle(button.closest('.ws'), button.dataset.do)
    })
    document.addEventListener('keydown', event => {
      if (event.key === 'Enter' && event.target.matches('.ws input:read-write')) {
        event.preventDefault()
        handle(event.target.closest('.ws'), 'check')
      }
    })
  }
  return { brief, projectCard, assess }
})()
