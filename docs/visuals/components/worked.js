const workedExamples = (() => {
  const { panel, layout, table, pair, axes, bars, esc, fmt, teal, blue, rust, gray } = plates
  const examples = new Map()
  for (const entry of workedDataset.trim().split('\n')) {
    const split = entry.indexOf(' '),
      id = Number(entry.slice(0, split))
    const [heads, ...rows] = entry
      .slice(split + 1)
      .split(';')
      .map((r) => r.split('|'))
    const col = heads.findIndex((t) => t.startsWith('*'))
    const labels = heads.map((t) => t.replace(/^\*/, ''))
    const values = col > 0 ? rows.map((r) => Number(r[col].replace('≈', ''))) : []
    if (
      !extraExamples.has(id) ||
      examples.has(id) ||
      rows.length < 2 ||
      rows.some((r) => r.length !== heads.length) ||
      !values.every(Number.isFinite)
    )
      throw Error('Данные примера ' + id)
    examples.set(id, { labels, rows, values, col })
  }
  const graphDomain = new Set([14, 16, 18, 21, 24, 52, 58, 100, 130, 139, 212, 239, 291, 293, 329, 339])

  // These examples are simple enough to see the whole counterfactual, from
  // a step at the edge of a track to admitting the next token by mistake.
  function illustration(id, rows) {
    const { many, span, svg, label, line, box, circle, key, heat, ink, grid, units } = plates
    const ix = (n) => many(n, (k) => k)
    const xs = span(0, 1, 40)
    const two = (title, xs, x, y, series, selected = []) =>
      panel(title, axes(xs, series, { x, y, selected, join: true, dots: false }))
    const mat = (title, a, rows, cols) =>
      panel(title, heat(a, { rows, cols, name: title, scale: id === 215 ? 3 : 1 }))
    if (id === 149) {
      const ids = rows.flatMap(([n, part]) => [...part].map(() => n))
      return mat(
        'Из какого ID пришёл каждый символ?',
        rows.map(([id]) => ids.map((v) => +(v === id))),
        rows.map((v) => 'ID ' + v[0]),
        [...rows.at(-1)[2]],
      )
    }
    if (id === 173) {
      const [a, b, z] = rows.map((r) => +r[1])
      const values = span(0, z, 40)
      return two(
        'Если на третьей позиции менять V',
        values,
        'значение справа',
        'выход второй позиции',
        [
          { name: 'с маской', values: values.map(() => (a + b) / 2) },
          { name: 'утечка', values: values.map((t) => (a + b + t) / 3), color: rust },
        ],
        [z],
      )
    }
    if (id === 207) {
      const X = span(0.6, 0.9, 30).map((t) => +t.toFixed(2))
      return panel(
        'Зазор до границы отказа',
        axes(X, [{ values: X.map((t) => +rows[0][1] - t) }], {
          x: 'порог',
          y: 'оценка минус порог',
          ticks: [0.6, 0.7, 0.8, 0.9],
          join: true,
          selected: [0.7, 0.8],
        }),
      )
    }
    if (id === 208) {
      return mat(
        'Где действует фраза «по будням»?',
        [
          [1, 1, 1, 1, 1, 0, 0],
          [0, 0, 0, 0, 0, 1, 1],
        ],
        ['Известно', 'Нет данных'],
        ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'],
      )
    }
    if (id === 215 || id === 216) {
      const pos = ix(5),
        left = (i) => Math.max(0, i - 1),
        right = (i) => Math.min(4, i + 1)
      if (id === 216)
        return mat(
          'Влево · из строки в столбец',
          pos.map((i) => pos.map((j) => +(j === left(i)))),
          pos,
          pos,
        )
      return mat(
        'Расстояние до цели после шага',
        [
          [0, left(2)],
          [0, right(2)],
          [4, left(2)],
          [4, right(2)],
        ].map(([goal, next]) => pos.map((j) => (j === next ? Math.abs(next - goal) : null))),
        ['0 · ←', '0 · →', '4 · ←', '4 · →'],
        pos,
      )
    }
    if (id === 217 || id === 220) {
      const later = id === 217
      return two(
        later ? 'При каком коэффициенте выгодно подождать?' : 'Когда учитываем будущее?',
        xs,
        'коэффициент для будущего',
        later ? 'ценность сегодня' : 'цель',
        [
          { name: later ? 'сразу' : 'конец', values: xs.map(() => (later ? 5 : 2)) },
          { name: later ? 'позже' : 'обычный', values: xs.map((t) => (later ? 8 * t : 2 + 6 * t)) },
        ],
        later ? [0.5, 0.625, 0.75] : [0.5],
      )
    }
    if (id === 242 || id === 366) {
      const stages = id === 242 ? ['Документ', 'Контекст', 'Ответ'] : ['Запрос', 'Цитата', 'Режим']
      const lanes =
        id === 242
          ? [
              ['5 %', 'нет цитаты', '?'],
              ['5 %', '5 %', '15 %'],
              ['5 %', '5 %', '5 %'],
            ]
          : [
              ['перевести', 'перескажи', 'перевод'],
              ['перевести', 'перескажи', 'пересказ'],
            ]
      return panel(
        id === 242 ? 'Две ошибки и проверочный проход' : 'Два способа прочитать документ',
        svg(
          400,
          55 + lanes.length * 74,
          lanes.map((row) => row.join(' → ')).join('. '),
          stages.map((t, j) => label(65 + j * 135, 25, t, ink, 'middle', 115)).join('') +
            lanes
              .map((row, i) =>
                row
                  .map((v, j) => {
                    const x = 6 + 135 * j,
                      y = 43 + i * 74
                    const bad = id === 242 ? (i === 0 && j === 1) || (i === 1 && j === 2) : i === 1 && j === 2
                    const ok = j === 2 && (id === 242 ? i === 2 : i === 0)
                    return (
                      box(x, y, 116, 54, bad ? '#ffe3ce' : ok ? '#d1f6eb' : '#eaf0fd', 6) +
                      label(x + 58, y + 33, v, bad ? rust : ok ? teal : ink, 'middle', 101, 16) +
                      (j < 2 ? label(x + 125, y + 33, '→') : '')
                    )
                  })
                  .join(''),
              )
              .join(''),
        ) + key([rust, 'первый сбой'], [teal, 'проверочный ответ']),
      )
    }
    if (id === 258)
      return mat(
        'Номер выбранной ячейки',
        [
          [1, 0],
          [0, 1],
        ],
        ['Чтение 1', 'Чтение 2'],
        ['[0] = 3', '[1] = 9'],
      )
    if (id === 264)
      return mat(
        'Окно из трёх · кто кого читает?',
        ix(5).map((i) => ix(5).map((j) => +(j <= i && i - j < 3))),
        ix(5),
        ix(5),
      )
    if (id === 345) {
      const X = (t) => 68 + 39 * t
      const times = [
        [0, 3],
        [3, 8],
        [0, 3],
        [0, 5],
      ]
      const tracks = times
        .map(([a, b], j) => {
          const y = 20 + j * 44 + (j >= 2 ? 28 : 0)
          return (
            label(58, y + 21, j % 2 ? 'Счёт' : 'Связь', ink, 'end', 48) +
            box(X(a), y, X(b) - X(a), 32, j % 2 ? teal : blue, 4) +
            label(X((a + b) / 2), y + 21, b - a + ' мс', 'white')
          )
        })
        .join('')
      return panel(
        'Сначала подряд, затем одновременно',
        svg(
          400,
          271,
          'Передача 0–3. Расчёт 3–8 или 0–5 мс',
          ix(9)
            .map((t) => line(X(t), 7, X(t), 235, grid) + label(X(t), 256, t))
            .join('') +
            tracks +
            line(X(5), 226, X(8), 226, rust, 3) +
            label(X(6.5), 219, '−3 мс', rust),
        ),
      )
    }
    if (id === 365)
      return mat(
        'Пять запросов · единица означает «да»',
        [
          [0, 0, 1, 1, 1],
          [1, 1, 1, 1, 0],
          [0, 0, 1, 1, 0],
        ],
        ['Данные', 'Отказ', 'Потеря'],
        ix(5),
      )
    return ''
  }

  function draw(id) {
    const { labels, rows, col, values } = examples.get(id)
    const display = table(labels, rows, {
      highlight: (i, j) =>
        rows[i][j] === '✓' ||
        (j > 0 && j !== col && rows[i][j] !== rows[0][j] && i > 0 && rows.length === 2 && col < 0),
    })
    const plot = illustration(id, rows)
    if (plot) return layout(pair(plot, panel('', display)))
    if (col < 0) return layout(display)
    const xs = rows.map((r) => Number(r[0].replace('−', '-')))
    const names = rows.map((r) => r[0])
    const chart =
      graphDomain.has(id) && xs.every(Number.isFinite) && xs.length > 2
        ? axes(xs, [{ values }], {
            x: labels[0],
            y: labels[col],
            join: id !== 239,
            selected: [],
            ticks:
              xs.length < 6 && xs.every((v, j) => !j || v - xs[j - 1] >= (xs.at(-1) - xs[0]) * 0.23)
                ? xs
                : undefined,
          })
        : bars(names, values, { show: (v, j) => rows[j][col].replace(/^-/, '−') })
    return layout(pair(panel(labels[col], chart), panel('', display)))
  }
  return { draw, examples }
})()
