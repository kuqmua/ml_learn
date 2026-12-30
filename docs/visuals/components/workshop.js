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
    return `<div class="ws-brief">Раздел ${index + 1} · урок ${step + 1} из ${count}
      <div>Итоговая задача: «${esc(item.title)}»</div></div>`
  }
  function exercise(end) {
    const item = sectionProjects.get(end)
    return `<p>${esc(item.brief)}</p><p>${esc(item.question)}</p>
      <label>Твой расчёт · введи число
        ${answerInput(item, `project-result-${end}`)}
      </label>
      <div class="ws-actions"><button type="button" data-do="check">Проверить</button>
      <button type="button" data-do="hint">Подсказка</button>
      <button type="button" data-do="explain">Показать расчёт</button></div>
      <p role="status" id="project-result-${end}"></p><div class="ws-decision"></div>`
  }
  function answerInput(item, resultId) {
    // A decimal keypad may have neither a minus sign nor a fraction bar.
    return `<input type="text" autocomplete="off" maxlength="40" enterkeyhint="done" aria-describedby="${resultId}"
      placeholder="${item.percent ? 'Число процентов' : 'Число или дробь'}">`
  }
  function projectCard(id) {
    const place = route.get(id)
    if (!place) return ''
    const { end } = place
    return `<section class="ws" data-project="${end}">
      <h3>Практика раздела · ${esc(sectionProjects.get(end).title)}</h3>
      <div class="ws-body">${end === id ? exercise(end) : `<p>${esc(sectionProjects.get(end).brief)}</p>
      <button type="button" data-do="start">Попробовать сейчас</button>
      <p>К этой задаче вернёмся в конце раздела, в уроке ${String(end).padStart(3, '0')}.</p>`}</div></section>`
  }
  // Keep the decimal digits exact: 0.3 / 3 as a Number is not equal to 0.1.
  function decimal(text) {
    const [whole, fraction = ''] = String(text).split('.')
    return [BigInt(whole + fraction), 10n ** BigInt(fraction.length)]
  }
  function assess(item, raw) {
    const text = raw.trim().replaceAll(',', '.').replaceAll('−', '-')
    const percent = text.endsWith('%')
    if (percent && !item.percent) return { message: 'В этой задаче ответ нужен без знака %. Проверь единицы в условии.' }
    const parts = (percent ? text.slice(0, -1).trimEnd() : text).split(/\s*\/\s*/)
    if (parts.length > 2 || !parts.every(part => /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(part)))
      return { message: 'Введи число или дробь, например 0,25 или 1/4. Единицы измерения писать не нужно.' }
    const [top, topScale] = decimal(parts[0])
    const [bottom, bottomScale] = decimal(parts[1] ?? '1')
    if (bottom === 0n) return { message: 'На ноль делить нельзя. Проверь знаменатель дроби.' }
    function matches(expected, multiplier = 1n) {
      const [digits, scale] = decimal(expected)
      return top * bottomScale * scale * multiplier === digits * bottom * topScale
    }
    if (matches(item.answer)) return { ok: true, message: 'Верно. ' + item.calculation }
    if (item.percent && !percent && matches(item.answer, 100n))
      return { message: 'Доля верная. Переведи её в проценты: умножь на 100.' }
    return { message: (matches(item.trap) ? item.diagnosis : item.hint) + ' Попробуй ещё раз.' }
  }
  function calculation(id) {
    const item = practice.get(id)
    if (!item) return ''
    return `<div class="ws-number" data-number="${id}">
      <label>${esc(item.question)}
        ${answerInput(item, `practice-result-${id}`)}
      </label>
      <div class="ws-actions">
        <button type="button" data-do="check">Проверить</button>
        <button type="button" data-do="hint">Подсказка</button>
        <button type="button" data-do="explain">Показать расчёт</button>
      </div>
      <p role="status" id="practice-result-${id}"></p></div>`
  }
  function checkNumber(box, action) {
    const item = practice.get(+box.dataset.number)
    const input = box.querySelector('input')
    const status = box.querySelector('[role=status]')
    const result = action === 'check' ? assess(item, input.value) : null
    status.textContent = result ? result.message : action === 'hint' ? item.hint : item.calculation
    input.setAttribute('aria-invalid', String(result?.ok !== true && action === 'check'))
    if (result && !result.ok) {
      input.focus()
      input.select()
    }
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
      input.setAttribute('aria-invalid', 'true')
      input.focus()
      input.select()
      return
    }
    input.removeAttribute('aria-invalid')
    if (action === 'explain') input.value = String(item.answer).replace('.', ',') + (item.percent ? '%' : '')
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
      const number = event.target.closest('.ws-number [data-do]')
      if (number) return checkNumber(number.closest('.ws-number'), number.dataset.do)
      const button = event.target.closest('.ws [data-do]')
      if (button) handle(button.closest('.ws'), button.dataset.do)
    })
    document.addEventListener('input', event => {
      if (!event.target.matches('.ws-number input, .ws input')) return
      event.target.removeAttribute('aria-invalid')
      event.target.closest('.ws-number, .ws').querySelector('[role=status]').textContent = ''
    })
    document.addEventListener('keydown', event => {
      if (event.isComposing) return
      if (event.key === 'Enter' && event.target.matches('.ws-number input')) {
        event.preventDefault()
        return checkNumber(event.target.closest('.ws-number'), 'check')
      }
      if (event.key === 'Enter' && event.target.matches('.ws input:read-write')) {
        event.preventDefault()
        handle(event.target.closest('.ws'), 'check')
      }
    })
  }
  return { brief, projectCard, assess, calculation }
})()
