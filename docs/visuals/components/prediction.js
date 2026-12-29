// The same exercise runs in the reader and in a standalone visual.html.
const prediction = (() => {
  const { esc } = courseUI
  // Preparation, explanation and the hand-off from the exercise to the source.
  const methods = {
    math: ['Отметь, что измеряем и в каких единицах.', 'Какое свойство формулы объясняет результат?', 'Сопоставь каждое слагаемое или множитель с выражением в коде.'],
    algorithm: ['Запиши начальное состояние и правило следующего шага.', 'Восстанови переход, который определил ответ.', 'Найди, где меняется состояние и где расчёт заканчивается.'],
    statistics: ['Уточни, какие наблюдения входят в расчёт.', 'Что можно заключить именно по этим данным?', 'Сверь состав выборки и способ подсчёта итоговой оценки.'],
    optimization: ['Отдели цель от величины, которую меняем.', 'Предскажи, как этот результат повлияет на следующий шаг.', 'Найди значения до обновления и после него. Что понадобится сохранить?'],
    architecture: ['Проследи путь от выхода назад к доступным входам.', 'Какой путь мог передать изменение, а какой не мог?', 'Проверь, откуда читаются данные и какие координаты попадают на выход.'],
    engineering: ['Уточни, что должно сохраниться при смене условий.', 'Какие данные пришлось прочитать, проверить или передать?', 'Найди границу операции. Что станет дороже при удвоении входа?'],
    experiment: ['Зафиксируй остальные условия сравнения.', 'Придумай контрольный пример, который отличит две возможные причины.', 'Проверь, что у сравниваемых запусков различается только нужный фактор.'],
    application: ['Реши, что будет считаться успешным ответом.', 'Что изменится для пользователя и как это проверить?', 'Проследи один случай от исходных данных до решения программы.'],
  }
  const display = (x) => {
    if (Array.isArray(x)) return '[' + x.map(display).join(', ') + ']'
    if (typeof x === 'number') return String(+x.toPrecision(7))
    return String(x)
  }
  const input = (x) => typeof x === 'string' ? `«${x}»` : display(x)
  function trial(id, variant) {
    const { labels, inputs, run } = labs[id]
    const base = run(inputs[0]), changed = run(inputs[variant])
    const a = base.at(-1), b = changed.at(-1)
    const numeric = typeof a === 'number' && typeof b === 'number'
    const options = numeric ? ['Уменьшится', 'Не изменится', 'Увеличится'] : ['Изменится', 'Не изменится']
    const correct = display(a) === display(b) ? 1 : numeric && b > a ? 2 : 0
    const first = labels.findIndex((_, j) => display(base[j]) !== display(changed[j]))
    return { base, changed, correct, options, first }
  }
  function prompt(id, variant) {
    const { given, inputs, labels } = labs[id]
    const { base, options } = trial(id, variant)
    return `<p>${esc(methods[transferCases.get(id).kind][0])} ${esc(given)}</p>
      <div class="pr-input">При x = ${esc(input(inputs[0]))} <b>${esc(labels.at(-1))}: ${esc(display(base.at(-1)))}</b></div>
      <p>Что произойдёт с этим результатом при <b>x = ${esc(input(inputs[variant]))}</b>?</p>
      <div class="pr-choices">${options.map((v, j) => `<button type="button" data-guess="${j}" aria-pressed="false">${v}</button>`).join('')}</div>
      <div role="status"></div>`
  }
  function intro(id) {
    if (!transferCases.has(id)) return ''
    return `<section class="pr" data-predict="${id}" data-case-index="1">
      <h3>Сначала предскажи</h3>
      <div class="pr-question">${prompt(id, 1)}</div>
      <button class="pr-other" type="button">Другой вход</button></section>`
  }
  function retry(id, variant, guess) {
    const { labels, inputs } = labs[id]
    const { base, changed, first, options } = trial(id, variant)
    const last = labels.length - 1
    // Reveal one intermediate result, never the requested final value.
    let clue
    if (first < 0) {
      clue = `Проверь, различает ли операция «${labels[0]}» входы ${input(inputs[0])} и ${input(inputs[variant])}.`
    } else if (first < last) {
      clue = `На шаге «${labels[first]}» было ${display(base[first])}, стало ${display(changed[first])}. ` +
        `Что с этими данными сделает следующий шаг «${labels[first + 1]}»?`
    } else {
      clue = (last ? 'До последней операции строки совпадают. ' : '') +
        `Подставь ${input(inputs[variant])} вместо ${input(inputs[0])} в «${labels[last]}».`
    }
    return `<p><b>Сверь прогноз «${esc(options[guess])}».</b> ${esc(clue)}</p>
      <p>Попробуй выбрать ещё раз или открой разбор.</p>
      <button type="button" data-reveal="${guess}">Показать расчёт</button>`
  }
  function solve(id, variant, guess) {
    const { labels, inputs } = labs[id]
    const { base, changed, correct, first } = trial(id, variant)
    const rows = labels.map((label, j) => {
      const a = display(base[j]), b = display(changed[j])
      return `<tr><th scope="row">${esc(label)}</th><td>${esc(a)}</td><td>${a === b ? esc(b) : `<strong>${esc(b)}</strong>`}</td></tr>`
    }).join('')
    const why = first < 0
      ? 'Все показанные шаги совпали. Какая операция скрыла разницу во входах?'
      : `Первое отличие: «${esc(labels[first])}». ` + (correct === 1
        ? 'Итог совпал. Объясни, где исчезла разница или почему она не повлияла на ответ.'
        : 'Проследи, как новое значение дошло до последней строки. Что осталось прежним?')
    return `<p><b>${guess === correct ? 'Прогноз подтвердился.' : 'Сверь прогноз с расчётом.'}</b> ${esc(display(base.at(-1)))} → ${esc(display(changed.at(-1)))}</p>
      <table><thead><tr><th scope="col">Шаг</th><th scope="col">x = ${esc(input(inputs[0]))}</th><th scope="col">x = ${esc(input(inputs[variant]))}</th></tr></thead><tbody>${rows}</tbody></table>
      <p><b>Объясни.</b> ${why}</p>${id <= 7 ? vectorLab(id, inputs[variant]) : `<p>${esc(methods[transferCases.get(id).kind][1])}</p>`}`
  }
  const challenges = [
    '', 'Найди x, при котором два ненулевых вклада гасят друг друга.',
    'Сравни x = −4 и 4. Как меняется путь, если двигаться на юг вместо севера?',
    'Найди x, при котором диагональ не даёт выигрыша.',
    'Подбери две высоты второй точки, дающие один квадрат расстояния.',
    'Найди наименьшее расстояние, двигая только вторую точку по вертикали.',
    'Пройди через ноль. Когда отношение теряет смысл?',
    'Удвой вторую стрелку, затем разверни её. Что различают три меры?',
  ]
  function vectorLab(id, x) {
    return `<div class="pr-vector"><p>${challenges[id]}</p>
      <label>Свой x <input type="range" min="-6" max="6" step="1" value="${x}"><output>${x}</output></label>
      <div class="pr-live">${drawVector(id, x)}</div></div>`
  }
  function drawVector(id, x) {
    const { plot, line, dot, label, bars } = courseUI.svg
    const blue = '#3047ac', teal = '#067364', ink = '#203354'
    const values = id === 6 && x === 0 ? [0, 0, 'нет направления'] : labs[id].run(x)
    let chart
    if (id === 1 || id === 6 || id === 7) {
      const nums = values.map(v => typeof v === 'number' ? v : 0)
      const titles = id === 1 ? ['1 × x', '2 × 1', 'Сумма'] : id === 6 ? ['Вклад', 'Длины', 'Косинус'] : ['Отклик', 'Косинус', 'Расстояние']
      const { width, height, body } = bars(titles, nums, {
        low: Math.min(0, ...nums), high: Math.max(1, ...nums), labels: values.map(display),
        color: n => n < 0 ? blue : teal, ink, axis: ink, track: '#e5e9f4',
      })
      chart = plot(width, height, body, '', titles.join(', '))
    } else {
      const dy = id <= 3 ? x : x - 2
      const y = 93 - dy * 10
      const text = id <= 3 ? `[3, ${x}]` : `[4, ${x}]`
      chart = plot(340, 188,
        line(95, 10, 95, 180, '#c3cbe3') + line(15, 93, 325, 93, '#c3cbe3') +
        line(95, 93, 125, y, teal, 4) + line(95, 93, 125, 93, blue, 2, '4 2') +
        line(125, 93, 125, y, blue, 2, '4 2') + dot(95, 93, ink, 4) + dot(125, y, teal, 4) +
        label(84, 87, id <= 3 ? '[0, 0]' : '[1, 2]', ink, 'end', 14) +
        label(136, y + 5, text, teal, 'start', 14) +
        label(330, 23, `По осям: ${3 + Math.abs(dy)}`, blue, 'end', 14) +
        label(330, 45, `Прямая: ${display(Math.hypot(3, dy))}`, teal, 'end', 14),
        '', `Смещение [3, ${dy}]. Пунктир — путь по осям, сплошная линия — прямая.`)
    }
    const insight = [
      '',
      x === -2 ? 'Вклады противоположны: −2 и 2. Сумма равна нулю, хотя обе стрелки ненулевые.' : 'Второй вклад всегда 2. Изменение первого вклада целиком переходит в сумму.',
      `Вертикальный участок занимает ${Math.abs(x)} шагов. Смена знака отражает путь, сохраняя число шагов.`,
      x === 0 ? 'Треугольник превратился в отрезок: оба пути равны 3.' : 'По прямой короче: в квадрате суммы длин есть дополнительное слагаемое 2 × 3 × |x|.',
      `Важна высота относительно первой точки: ${x} − 2 = ${x - 2}. Отражение относительно высоты 2 сохраняет квадрат разности.`,
      x === 2 ? 'Точки на одной горизонтали. Остались только 3 единицы вправо.' : 'Горизонтальный разрыв 3 уже задан. Ненулевая вертикальная разность только удлиняет путь.',
      x === 0 ? 'Знаменатель тоже нулевой. Это не прямой угол.' : `Длина второй стрелки ${Math.abs(x)}. При делении остаётся только знак x.`,
      x === 0 ? 'Вторая стрелка исчезла. До начала координат 5, но угол определить нельзя.' : `Длина второй стрелки ${5 * Math.abs(x)}. Для расстояния важна разница масштабов, а для косинуса — только знак.`,
    ]
    return chart + `<p>${labs[id].labels.map((l, j) => `${esc(l)}: <b>${esc(display(values[j]))}</b>`).join(' · ')}</p><p>${esc(insight[id])}</p>`
  }
  function transfer(id) {
    const item = transferCases.get(id)
    if (!item) return ''
    return `<section class="pr pr-transfer" data-transfer="${id}"><h3>Теперь самостоятельно</h3>
      <p>${esc(item.question)}</p><button type="button" aria-expanded="false">Сверить объяснение</button>
      <div role="status"></div><p><b>В Rust.</b> ${esc(item.rust || methods[item.kind][2])} <code>cargo lesson ${id}</code></p></section>`
  }
  if (typeof document !== 'undefined') {
    document.addEventListener('click', event => {
      const button = event.target.closest('.pr button')
      if (!button) return
      const box = button.closest('.pr')
      const result = box.querySelector('[role=status]')
      if (box.dataset.transfer) {
        const open = button.getAttribute('aria-expanded') !== 'true'
        button.setAttribute('aria-expanded', String(open))
        button.textContent = open ? 'Закрыть объяснение' : 'Сверить объяснение'
        result.innerHTML = open ? `<p>${esc(transferCases.get(+box.dataset.transfer).reason)}</p>` : ''
        return
      }
      const id = +box.dataset.predict
      if (button.matches('.pr-other')) {
        const variant = 3 - Number(box.dataset.caseIndex)
        box.dataset.caseIndex = variant
        box.querySelector('.pr-question').innerHTML = prompt(id, variant)
        box.querySelector('[data-guess]').focus()
        return
      }
      const variant = +box.dataset.caseIndex
      if (button.hasAttribute('data-reveal')) {
        result.innerHTML = solve(id, variant, +button.dataset.reveal)
        box.querySelector('[aria-pressed=true]').focus({ preventScroll: true })
        return
      }
      for (const other of box.querySelectorAll('[data-guess]'))
        other.setAttribute('aria-pressed', String(other === button))
      const guess = +button.dataset.guess
      result.innerHTML = guess === trial(id, variant).correct
        ? solve(id, variant, guess)
        : retry(id, variant, guess)
    })
    document.addEventListener('input', event => {
      const vector = event.target.closest('.pr-vector')
      if (!vector) return
      vector.querySelector('output').value = event.target.value
      vector.querySelector('.pr-live').innerHTML = drawVector(+vector.closest('.pr').dataset.predict, +event.target.value)
    })
  }
  return { intro, transfer, trial, solve, retry }
})()
