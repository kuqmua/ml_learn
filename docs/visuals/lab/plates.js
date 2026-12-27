// Data graphics embedded at the calculation, also used in standalone visual.html.
const plates = (() => {
  const blue = '#284ec4',
    teal = '#007568',
    rust = '#b84a11',
    gray = '#50617c',
    ink = '#15274b',
    grid = '#d9e2ef'
  const { min, max, abs, round, exp, sqrt, sign } = Math
  const many = (n, fn) => Array.from({ length: n }, (_, i) => fn(i))
  const esc = (v) =>
    String(v).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
  const fmt = (v, n = 4) => {
    if (Array.isArray(v)) return '[' + v.map((t) => fmt(t, n)).join(', ') + ']'
    if (typeof v !== 'number') return String(v)
    if (!Number.isFinite(v)) return v < 0 ? '−∞' : '∞'
    const d =
      (abs(v) > 0 && abs(v) < 10 ** -n) || (abs(v) > 1e6 && !Number.isSafeInteger(v))
        ? v.toExponential(2)
        : String(+v.toFixed(n))
    return (abs(+d - v) > 1e-10 ? '≈' : '') + d.replaceAll('-', '−')
  }
  const span = (lo, hi, n) => many(n + 1, (j) => lo + (j * (hi - lo)) / n)
  const box = (x, y, w, h, fill, r = 2) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`
  const line = (x, y, u, v, c = grid, w = 1, dash = '') =>
    `<line x1="${x}" x2="${u}" y1="${y}" y2="${v}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash}"/>`
  const label = (x, y, t, c = gray, align = 'middle', width = 64, size = 14) => {
    const fit =
      String(t).length * size * 0.68 > width ? ` textLength="${width}" lengthAdjust="spacingAndGlyphs"` : ''
    return `<text x="${x}" y="${y}" text-anchor="${align}" fill="${c}" font-size="${size}"${fit}>${esc(t)}</text>`
  }
  const circle = (x, y, c, r = 5) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="white" stroke-width="1.5"/>`
  const svg = (w, h, description, content) =>
    `<svg class="pl-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(description)}">${content}</svg>`
  const panel = (name, body) =>
    `<figure class="pl-panel">${name ? `<figcaption>${esc(name)}</figcaption>` : ''}${body}</figure>`
  const pair = (a, b) => `<div class="pl-pair">${a}${b}</div>`
  const layout = (body) => `<div class="pl-set">${body}</div>`
  const key = (...items) =>
    `<div class="pl-key">${items.map(([c, t]) => `<span><i style="background:${c}"></i>${esc(t)}</span>`).join('')}</div>`
  const eq = (s) => `<div class="pl-eq">${esc(s)}</div>`
  const colors = [blue, teal, rust, '#7548aa']
  const notes = (names, values) => names.map((n, j) => n + ' ' + fmt(values[j])).join(' · ')
  function table(titles, rows, { marked = -1, highlight = () => false, scale = [], compact = false } = {}) {
    const ranges = titles.map((_, j) =>
      max(1e-12, ...rows.map((row) => (Number.isFinite(row[j]) ? abs(row[j]) : 0))),
    )
    const cell = (v, i, j) => {
      const band =
        Number.isFinite(v) && scale.includes(j)
          ? ` style="--pct:${(abs(v) * 100) / ranges[j]}%;--tone:${v < 0 ? '#facda9' : '#c5d5ff'}"`
          : ''
      const tag = j ? 'td' : 'th scope="row"'
      return `<${tag} class="${band ? 'pl-band ' : ''}${highlight(i, j) ? 'pl-hot' : ''}"${band}>${esc(fmt(v))}</${j ? 'td' : 'th'}>`
    }
    return `<div class="pl-over"><table class="pl-table${compact ? ' pl-small' : ''}"><thead><tr>${titles.map((t) => `<th scope="col">${esc(t)}</th>`).join('')}</tr></thead><tbody>${rows.map((row, i) => `<tr${i === marked ? ' class="pl-mark"' : ''}>${row.map((v, j) => cell(v, i, j)).join('')}</tr>`).join('')}</tbody></table></div>`
  }
  function bars(names, values, { focus = -1, unit = '', limit = 0, paint, show = (v) => fmt(v, 3) } = {}) {
    const negative = min(...values) < 0,
      positive = max(...values) > 0
    const peak = max(...values.map(abs), limit) || 1
    const start = 110,
      zero = negative ? (positive ? 208 : 308) : start,
      len = negative && positive ? 98 : 198
    const rows = values
      .map((v, i) => {
        const y = 16 + i * 39,
          w = (len * abs(v)) / peak
        const color = paint?.(i, v) || (i === focus ? teal : v < 0 ? rust : blue)
        return (
          label(101, y + 18, names[i], ink, 'end', 96, 15) +
          box(start, y, 198, 25, '#eff3fa', 4) +
          box(zero + (v < 0 ? -w : 0), y, w, 25, color, 3) +
          label(316, y + 18, show(v, i) + unit, color, 'start', 77, 15)
        )
      })
      .join('')
    const h = values.length * 39 + 12
    return svg(
      398,
      h + 22,
      names.map((name, j) => name + ' ' + show(values[j], j) + unit).join(' · '),
      rows +
        line(zero, 8, zero, h, gray) +
        label(zero, h + 16, 0) +
        (negative ? label(start, h + 16, fmt(-peak, 3), gray, 'middle', 82) : '') +
        (positive ? label(308, h + 16, fmt(peak, 3), gray, 'middle', 82) : ''),
    )
  }
  // An array is a series only when the caller provides its x coordinates.
  function axes(
    xs,
    series,
    { x = 'x', y = 'y', ticks, limits, center, selected = [], dots = true, join = false, guides = false } = {},
  ) {
    let lo = min(...xs),
      hi = max(...xs)
    if (lo === hi) {
      lo -= 1
      hi += 1
    }
    const values = series.flatMap((r) => r.values)
    let low = limits ? limits[0] : min(...values),
      high = limits ? limits[1] : max(...values)
    if (low === high) {
      const d = max(abs(high) * 0.1, 1)
      low -= d
      high += d
    }
    const bottom = 236,
      left = 64,
      right = 365
    const X = (t) => left + ((right - left) * (t - lo)) / (hi - lo),
      Y = (v) => bottom - ((v - low) / (high - low)) * (bottom - 30)
    const xsTicks = ticks || span(lo, hi, 4)
    const marks =
      xsTicks
        .map(
          (t) =>
            line(X(t), 30, X(t), bottom, t === 0 ? gray : grid) +
            label(X(t), bottom + 24, fmt(t, 3), gray, 'middle', 56, 15),
        )
        .join('') +
      span(low, high, 4)
        .map(
          (v) =>
            line(left, Y(v), right, Y(v), v === 0 ? gray : grid) +
            label(left - 8, Y(v) + 5, fmt(v, 3), gray, 'end', 53, 15),
        )
        .join('') +
      line(left, 30, left, bottom, gray) +
      line(left, bottom, right, bottom, gray) +
      label(left, 17, y, ink, 'start', 310, 16) +
      label(right, bottom + 46, x, ink, 'end', 312, 16)
    const guidesAtMean = center
      ? line(X(center[0]), 30, X(center[0]), bottom, teal, 1.65, '4 4') +
        line(left, Y(center[1]), right, Y(center[1]), teal, 1.65, '4 4')
      : ''
    const fixed = guidesAtMean + selected.map((t) => line(X(t), 30, X(t), bottom, teal, 1.3, '4 4')).join('')
    const paths = series
      .map(({ values, color, points, connect }, k) => {
        const c = color || colors[k % 4]
        const path =
          (connect ?? join)
            ? `<polyline points="${values.map((v, j) => X(xs[j]) + ',' + Y(v)).join(' ')}" fill="none" stroke="${c}" stroke-width="2.6" stroke-linejoin="round"/>`
            : ''
        return (
          path +
          values
            .map((v, j) => {
              const chosen = selected.includes(xs[j])
              if (!chosen && !(points ?? dots)) return ''
              return (
                (chosen && guides ? line(left, Y(v), X(xs[j]), Y(v), teal, 1.3, '3 3') : '') +
                circle(
                  X(xs[j]),
                  Y(v),
                  center && (v - center[1]) * (xs[j] - center[0]) < 0
                    ? rust
                    : chosen && series.length === 1
                      ? teal
                      : c,
                  chosen ? 6 : xs.length > 10 ? 3.5 : 5,
                )
              )
            })
            .join('')
        )
      })
      .join('')
    const desc = series.map((r) => (r.name || y) + ' · ' + notes(xs, r.values)).join('. ')
    return (
      svg(400, bottom + 53, desc, marks + fixed + paths) +
      (series.length > 1 ? key(...series.map((r, j) => [r.color || colors[j % 4], r.name])) : '')
    )
  }
  function heat(
    values,
    { rows, cols, active, showNumbers = true, name = 'Значения', scale, mark = () => false } = {},
  ) {
    const m = values.length,
      n = values[0].length
    const peak = scale || max(...values.flat().filter(Number.isFinite).map(abs), 1e-8)
    const left = rows ? min(108, max(30, ...rows.map((l) => String(l).length * 10 + 16))) : 6
    const top = cols ? 27 : 4,
      width = (395 - left) / n,
      height = min(48, max(13, Math.min(width, 365 / m)))
    let body = cols
      ? cols.map((c, j) => label(left + (j + 0.5) * width, 18, c, gray, 'middle', width - 3)).join('')
      : ''
    for (let i = 0; i < m; i++) {
      const y = top + i * height
      if (rows) body += label(left - 6, y + height / 2 + 5, rows[i], gray, 'end', left - 8)
      for (let j = 0; j < n; j++) {
        const x = left + j * width,
          v = values[i][j],
          on = mark(i, j) || active === i * n + j
        const t = Number.isFinite(v) ? min(1, abs(v) / peak) : 0
        const palette =
          v < 0
            ? ['#fff2e8', '#ffd5b5', '#ffa868', '#b84913', '#87300f']
            : ['#ecf1fa', '#d3e2ff', '#98bbff', '#325dc4', '#183786']
        body += box(x + 1, y + 1, width - 2, height - 2, v === null ? '#e5e9ef' : palette[Math.round(4 * t)])
        if (on)
          body += `<rect x="${x + 1.5}" y="${y + 1.5}" width="${width - 3}" height="${height - 3}" stroke="${teal}" stroke-width="3" rx="3" fill="none"/>`
        if (active === i * n + j)
          body += `<rect x="${x - 0.6}" y="${y - 0.6}" width="${width + 1.2}" height="${height + 1.2}" stroke="${ink}" stroke-width="2.5" rx="3" fill="none"/>`
        if (showNumbers || on)
          body += label(
            x + width / 2,
            y + height / 2 + 5,
            v === null ? '×' : fmt(v, 2),
            t >= 0.625 ? 'white' : ink,
            'middle',
            width - 7,
            min(16, height * 0.65),
          )
      }
    }
    return svg(400, top + m * height + 6, name + ' · ' + notes(rows || many(m, (j) => j), values), body)
  }
  const units = (items, focus = -1) =>
    `<div class="pl-route">${items.map(([t, v], i) => `<div class="${focus === i ? 'pl-mark' : ''}"><small>${esc(t)}</small><b>${esc(fmt(v))}</b></div>`).join('')}</div>`
  function signedGate(x) {
    const z = sign(x) * sqrt(abs(x))
    return 1 / (1 + exp(-z))
  }
  function memory([cell, x, img]) {
    const a = Math.floor(cell / 16),
      b = cell % 16,
      record = (i, j) => (i === 7 && j === 9 ? 2 : i === 9 && j === 7 ? -1 : 0)
    const contents = many(16, (i) => many(16, (j) => record(i, j)))
    const v = contents[a][b],
      z = sign(x) * sqrt(abs(x)),
      g = signedGate(x)
    const ids = [
      [121, '7 → 9'],
      [151, '9 → 7'],
      [118, '7 → 6'],
    ]
    const select = (slot, k, items) =>
      `<div class="at-choices">${items.map(([j, t]) => `<button class="at-key" type="button" aria-pressed="${j === k}" data-at="${slot}" data-choice="${j}">${t}</button>`).join('')}</div>`
    const values = span(-9, 9, 36)
    const axis = many(16, (j) => ([0, 3, 7, 9, 12, 15].includes(j) ? String(j) : ''))
    return layout(
      pair(
        panel(
          '1 · Адрес по двум последним ID',
          select(0, cell, ids) +
            heat(contents, {
              rows: axis,
              cols: axis,
              active: cell,
              name: 'Таблица пар',
              showNumbers: false,
              mark: (i, j) => !!contents[i][j],
            }) +
            eq(`M[${a}, ${b}] = ${fmt(v)}`),
        ),
        panel(
          '2 · Вентиль (gate) по сходству',
          `<label class="at-range">Сходство x<input type="range" min="-9" max="9" step="0.5" value="${x}" data-at="1" aria-label="Сходство x"><output>${fmt(x)}</output></label>` +
            axes(values, [{ values: values.map(signedGate) }], {
              x: 'сходство x',
              y: 'доля записи',
              limits: [0, 1],
              selected: [x],
              join: true,
              dots: false,
              guides: true,
            }) +
            eq(`z = sign(x) × √|x| → ${fmt(z)}\nσ(z) = 1 / (1 + exp(−z)) → ${fmt(g)}`),
        ),
      ) +
        select(2, img, [
          [0, 'Текст'],
          [1, 'Изображение'],
        ]) +
        units(
          [
            ['Последние ID', [a, b]],
            ['Запись', v],
            ['Доля', img ? 'обход' : g],
            ['Добавка', img ? 0 : g * v],
          ],
          3,
        ) +
        table(
          ['Сходство', 'Корень', 'Доля', img ? 'Добавка' : 'Запись × доля'],
          [...new Set([-4, 0, 4, x])]
            .sort((a, b) => a - b)
            .map((t) => [t, sign(t) * sqrt(abs(t)), signedGate(t), img ? 0 : signedGate(t) * v]),
          { scale: [2, 3] },
        ) +
        `<p class="pl-note">Строка — предпоследний ID, столбец — последний. Показаны ID 0…15 и две ненулевые записи из 260. ${img ? 'Для изображения Rust сразу возвращает 0. Кривая показывает ветвь для текста.' : 'Поменяй порядок ID. Форма кривой сохранится, знак добавки может измениться.'}</p>`,
    )
  }
  atlas.studies.set(260, {
    title: 'Память Engram · таблица 16 × 16 и вентиль',
    defaults: [121, 0, 0],
    draw: memory,
  })
  return {
    many,
    esc,
    fmt,
    span,
    box,
    line,
    label,
    circle,
    svg,
    panel,
    pair,
    layout,
    key,
    eq,
    colors,
    blue,
    teal,
    rust,
    ink,
    gray,
    grid,
    table,
    bars,
    axes,
    heat,
    units,
    signedGate,
  }
})()

// One small multiple per intermediate result. A categorical value never
// acquires a continuous axis just because its ID happens to be numeric.
const traces = (() => {
  const { many, esc, fmt, bars, axes, table, panel, pair, layout, key, heat, units, eq, blue, teal, rust, gray } =
    plates
  const discrete = (t) =>
    /индекс|адрес|победител|номер|какой|токен ID|ID\b|слой \d|выбранн|класс\b|метк[аи]|флаг|маск[аи]|порядок|индексы/i.test(
      t,
    )
  const equal = (a, b) => a === b || fmt(a, 6) === fmt(b, 6)
  const cache = new Map()
  function sample(i, x, debug) {
    const { inputs, run } = labs[i]
    if (!cache.has(i)) {
      const domain = atlas.sampleRuns(i).domain
      cache.set(i, { domain, values: new Map([...inputs, ...domain].map((t) => [t, run(t)])) })
    }
    const { domain, values } = cache.get(i)
    const distinct = [...new Set(debug ? [inputs[0], x] : [...inputs.slice(0, 2), x])]
    const points = domain.length ? [...new Set([...domain, x])].sort((a, b) => a - b) : distinct
    return {
      runs: points.map((t) => values.get(t) ?? run(t)),
      points,
      continuous: domain.length > 0,
      distinct,
      rows: distinct.map((t) => values.get(t) ?? run(t)),
    }
  }
  function stage(label, j, x, data) {
    const { runs, points, continuous, distinct, rows } = data
    const values = rows.map((r) => r[j])
    const selected = distinct.indexOf(x)
    const names = distinct.map((v) => 'x = ' + fmt(v))
    const ys = runs.map((r) => r[j])
    if (!discrete(label) && ys.every(Number.isFinite)) {
      if (continuous && Math.max(...ys) - Math.min(...ys) > 1e-10) {
        return (
          axes(points, [{ values: ys }], { x: 'вход x', y: 'результат', selected: [x], guides: true }) +
          eq(`x = ${fmt(x)}  →  ${fmt(values[selected])}`)
        )
      }
      return bars(names, values, { focus: selected })
    }
    if (!discrete(label) && values.every((v) => Array.isArray(v) && v.length)) {
      const arrays = values.map((v) => v.flat(Infinity))
      const n = arrays[0].length
      if (n && n <= 9 && arrays.every((v) => v.length === n && v.every(Number.isFinite))) {
        if (
          continuous &&
          n <= 3 &&
          ys.every((v) => Array.isArray(v) && v.length === n && v.every(Number.isFinite))
        ) {
          const series = many(n, (k) => ({ name: '[' + k + ']', values: ys.map((v) => v[k]) }))
          if (series.some((r) => Math.max(...r.values) - Math.min(...r.values) > 1e-9))
            return (
              axes(points, series, { x: 'вход x', y: 'по координатам', selected: [x] }) + eq(fmt(values[selected]))
            )
        }
        return (
          heat(arrays, {
            rows: names,
            cols: many(n, (j) => j),
            mark: (r, c) => r === selected && !equal(arrays[0][c], arrays[r][c]),
          }) + key([teal, 'изменение'], [blue, 'плюс'], [rust, 'минус'])
        )
      }
    }
    if (values.every(Array.isArray)) {
      const n = Math.max(...values.map((r) => r.length))
      if (n > 0 && n <= 16)
        return table(
          ['№', ...names],
          many(n, (q) => [q, ...values.map((r) => r[q] ?? '—')]),
          { compact: true, highlight: (r, c) => c === selected + 1 && !equal(values[selected][r], values[0][r]) },
        )
    }
    return table(
      ['Вход', 'Значение'],
      values.map((v, k) => [names[k], v]),
      { marked: selected },
    )
  }
  function charts(i, x) {
    const data = sample(i, x, false)
    const { labels } = labs[i]
    return layout(
      `<div class="pl-series">${labels.map((l, j) => panel(`${j + 1} · ${l}`, stage(l, j, x, data))).join('')}</div>` +
        eq('Выбранный вход x = ' + x),
    )
  }
  const trial = (i, x) => {
    const { run, labels, inputs } = labs[i],
      results = run(x)
    const base = run(inputs[0])
    const image = figures.specs.get(i).draw(x, results, i, run)
    return layout(
      pair(
        panel(
          'Проверка при x = ' + x,
          `<div class="pl-check" role="img" aria-label="${esc(notesFor(labels, results))}">${image}</div>`,
        ),
        panel(
          'Сверка с исходным входом',
          table(
            ['Операция', 'x = ' + inputs[0], 'x = ' + x],
            labels.map((t, j) => [t, base[j], results[j]]),
            { highlight: (r, c) => c === 2 && !equal(results[r], base[r]) },
          ),
        ),
      ),
    )
  }
  function notesFor(labels, results) {
    return labels.map((t, j) => t + ' ' + fmt(results[j])).join('. ')
  }
  // Show how the result moves through the individual steps. Each row is an
  // independent run on an allowed input, each column a single operation.
  function changes(i, x) {
    const { labels, inputs, run } = labs[i],
      base = run(inputs[0])
    const { points, runs } = sample(i, x, false)
    const chosen =
      points.length <= 9
        ? points
        : [...new Set([...many(8, (j) => points[Math.round(((points.length - 1) * j) / 7)]), x])].sort(
            (a, b) => a - b,
          )
    const matrix = chosen.map((t) => runs[points.indexOf(t)].map((v, j) => (equal(v, base[j]) ? 0 : 1)))
    return panel(
      'Изменения относительно x = ' + inputs[0],
      heat(matrix, {
        rows: chosen.map((t) => 'x=' + fmt(t)),
        cols: labels.map((_, j) => '№ ' + (j + 1)),
        name: 'Отличия от первого опыта',
        mark: (r) => chosen[r] === x,
      }) + key([blue, '1 · другое значение'], ['#e1e9fa', '0 · совпало']),
    )
  }
  function lesson(i, x = labs[i].inputs[1]) {
    const { inputs, labels, run } = labs[i]
    const base = run(inputs[0])
    return layout(
      pair(
        changes(i, x),
        panel(
          'Номер столбца → операция',
          table(
            ['№', 'Операция', 'x = ' + inputs[0]],
            labels.map((l, j) => [j + 1, l, base[j]]),
          ),
        ),
      ),
    )
  }

  // The graph above shows one x. Read the surrounding grid at full resolution,
  // even when a wide slider would be sampled sparsely on the main axes.
  function neighbors(i, x) {
    const { inputs } = labs[i]
    const range = ranges[i]
    if (!range) return inputs
    const [lo, hi, dx] = range
    const n = Math.round((hi - lo) / dx) + 1
    const start = Math.max(0, Math.min(n - 5, Math.round((x - lo) / dx) - 2))
    const points = many(Math.min(5, n), (j) => +(lo + dx * (start + j)).toFixed(6))
    return points.includes(x) ? points : [...new Set([...inputs, x])]
  }
  function probe(i, x) {
    const { labels, run } = labs[i]
    const points = neighbors(i, x)
    const here = points.indexOf(x)
    const samples = points.map((t) => run(t))
    const cols = labels.map((text, j) => ({ text, j, values: samples.map((a) => a[j]) }))
    // Prefer a step affected by the input and always keep the worked result.
    const lead = cols.slice(0, -1).find(({ values }) => values.some((v) => !equal(v, values[0]))) || cols[0]
    const last = cols.at(-1)
    const fields = lead === last ? [last] : [lead, last]
    const data = points.map((t, r) => [t, ...fields.map((f) => f.values[r])])
    const scale = fields.flatMap(({ text, values }, j) =>
      !discrete(text) && values.every(Number.isFinite) ? [j + 1] : [],
    )
    const highlight = (r, c) => c > 0 && r !== here && equal(data[r][c], data[here][c])
    const title =
      ranges[i] && points.length >= 5
        ? 'Соседние входы · шаг ' + fmt(ranges[i][2])
        : 'Какой вход даёт тот же результат?'
    const above = fields.map(({ text }, k) => (k ? 'Б' : 'А') + ' · ' + esc(text))
    const header = ['Вход x', ...fields.map((f, j) => (j ? 'Б' : 'А'))]
    return `<div class="viz-probe">${layout(
      panel(
        title,
        `<div class="pl-columns">${above.map((t) => `<div>${t}</div>`).join('')}</div>` +
          table(header, data, { scale, marked: here, highlight }) +
          key(['#d6f1eb', 'выбор и совпадения'], ...(scale.length ? [['#c5d5ff', 'модуль в столбце']] : [])),
      ),
    )}</div>`
  }

  return { charts, trial, changes, lesson, probe, neighbors }
})()

// The three compact boards come from the lesson itself, not from an unrelated
// run of the variable-x experiment. Keep IDs and source tokens categorical.
const progression = (() => {
  const {
    many,
    esc,
    fmt,
    bars,
    axes,
    table,
    panel,
    pair,
    layout,
    key,
    heat,
    units,
    eq,
    blue,
    teal,
    rust,
    gray,
    ink,
    grid,
    svg,
    box,
    line,
    label,
    circle,
  } = plates
  const indices = (n) => many(n, (j) => j)
  const num = (t) =>
    Number(
      t
        .replace(/^[!≈]+/, '')
        .replaceAll('−', '-')
        .trim() || NaN,
    )
  const split = (s) => {
    const cut = s.indexOf(':')
    return {
      title: s.slice(0, cut),
      rows: s
        .slice(cut + 1)
        .replace(/^#/, '')
        .split(';')
        .map((r) => r.split(',')),
    }
  }
  const parse = (i) => inventory.course[i].example.slice(1, 4).map(split)
  const categorical =
    /слова|словари|порядок|индекс|номер|токен|префикс|класс|метк|байт|адрес|слои|id\b|текст|бит[ыа]|цель ответа/i
  function picture(i, { title, rows }, s) {
    const data = rows.map((row) => row.map(num))
    const n = data[0].length
    const mark = (r, c) => rows[r][c].startsWith('!')
    const values = data.flat()
    const fixed = data.every((row) => row.length === n)
    const flat = rows.flat()
    if (!categorical.test(title) && values.every(Number.isFinite) && fixed && values.length > 1) {
      if (data.length === 1 || n === 1) {
        return bars(
          values.map((_, k) => '[' + k + ']'),
          values,
          { focus: flat.findIndex((t) => t.startsWith('!')) },
        )
      }
      return heat(data, { rows: indices(rows.length), cols: indices(n), name: title, mark })
    }
    const names = rows.map((row) => row[0].replace(/^!/, ''))
    if (
      !categorical.test(title) &&
      n === 2 &&
      fixed &&
      rows.length > 1 &&
      data.every((row) => Number.isFinite(row[1])) &&
      names.every((t) => t.length <= 11)
    )
      return bars(
        names,
        data.map((r) => r[1]),
        { focus: rows.findIndex((r) => r[1].startsWith('!')) },
      )
    if (flat.length <= 8 && flat.every((t) => t.length <= 12)) {
      const longest = Math.max(...flat.map((t) => t.length))
      const columns = Math.min(4, Math.max(1, Math.floor(43 / (longest + 3))), n)
      const w = 384 / columns
      let body = '',
        y = 8
      for (const row of rows) {
        row.forEach((v, j) => {
          if (j && j % columns === 0) y += 53
          const x = 8 + (j % columns) * w
          const t = v.replace(/^!/, '')
          const chosen = v.startsWith('!') || ['✓', 'да'].includes(t)
          const no = ['×', 'нет', 'запрет'].includes(t)
          const sign = /^(=|×|÷|≈|→|−|\+)$/.test(t)
          if (!sign) body += box(x + 2, y, w - 5, 43, chosen ? '#d4f2e9' : no ? '#ffe5cf' : '#eaf0ff', 6)
          body += label(x + w / 2, y + 27, t, chosen ? teal : no ? rust : ink, 'middle', w - 14, 17)
        })
        y += 53
      }
      return svg(400, y - 2, title + ' · ' + flat.map((t) => t.replace(/^!/, '')).join(', '), body)
    }
    return `<div class="pl-over"><table class="pl-table pl-small"><tbody>${rows.map((r, j) => `<tr>${r.map((v, k) => `<td class="${mark(j, k) ? 'pl-hot' : ''}">${esc(v.replace(/^!/, ''))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
  }
  function step(i, s, finish) {
    const scenes = parse(i)
    if (i === 260) {
      const x = [-4, 0, 4],
        z = [-2, 0, 2],
        gate = x.map(plates.signedGate)
      if (!s)
        return units(
          [
            ['Раньше', 4],
            ['Слева', 7],
            ['Сейчас', 9],
          ],
          2,
        )
      if (s === 1)
        return table(
          ['Префикс', 'Пара', 'Запись'],
          [
            ['4 7 9', '7 → 9', 2],
            ['0 7 9', '7 → 9', 2],
            ['4 9 7', '9 → 7', -1],
          ],
          { marked: 0 },
        )
      if (s === 2)
        return pair(panel('Сходство', bars(['А', 'Б', 'В'], x)), panel('После корня', bars(['А', 'Б', 'В'], z)))
      if (s === 3)
        return pair(
          panel(
            'Доля от записи',
            bars(
              z.map((v) => 'z = ' + v),
              gate,
              { limit: 1 },
            ),
          ),
          panel(
            'Сигмоида',
            table(
              ['z', 'exp(−z)', 'σ(z)'],
              z.map((v, j) => [v, Math.exp(-v), gate[j]]),
            ),
          ),
        )
      return table(
        ['Сходство', 'Доля', '× 2', '× (−1)'],
        x.map((v, j) => [v, gate[j], 2 * gate[j], -gate[j]]),
        { scale: [2, 3], marked: 1 },
      )
    }
    if (i === 106) {
      const x = [1, 2, 3],
        y = [2, 4, 6],
        dx = [-1, 0, 1],
        dy = [-2, 0, 2]
      if (!s) return axes(x, [{ values: y }], { x: 'первый признак', y: 'второй признак', ticks: x })
      if (s === 1) return axes(dx, [{ values: dy }], { x: 'Δx', y: 'Δy', ticks: dx, selected: [0] })
      if (s === 2)
        return bars(
          ['пара 1', 'пара 2', 'пара 3'],
          dx.map((v, j) => v * dy[j]),
        )
    }
    const raw = inventory.course[i].walk[1].split('~')[s - 1]?.split('@')[1]
    if (!s) return picture(i, scenes[0], 0)
    if (s === finish) return picture(i, scenes[2], 2)
    if (raw) {
      const data = split('Расчёт:' + raw)
      const numeric = data.rows.map((r) => r.map(num))
      if (
        numeric.length > 1 &&
        numeric.at(-1).every(Number.isFinite) &&
        numeric.at(-1).length > 1 &&
        !numeric[0].every(Number.isFinite)
      ) {
        const names = data.rows[0].map((t) => t.replace(/^!/, ''))
        if (
          names.length === numeric.at(-1).length &&
          names.every((t) => t.length <= 12) &&
          !categorical.test(scenes[1].title)
        )
          return bars(names, numeric.at(-1))
      }
      return picture(i, data, s)
    }
    return picture(i, scenes[1], 1)
  }
  function render(i, s, finish) {
    if (i === 260 || i === 106) return layout(step(i, s, finish))
    // Preserve the purpose-built interactive diagrams when there is one.
    if (!s || s === finish || s === 1) {
      const scene = parse(i)[s === 0 ? 0 : s === finish ? 2 : 1]
      const raw = inventory.course[i].walk[1].split('~')[s - 1]?.split('@')[1]
      const numbers = scene.rows.flat()
      if (s === 1 && !raw) return ''
      if (
        s !== 1 &&
        (categorical.test(scene.title) || numbers.length < 2 || !numbers.every((v) => Number.isFinite(num(v))))
      )
        return ''
      if (s === 1 && (raw.split(/[;,]/).length < 3 || !raw.split(/[;,]/).some((v) => Number.isFinite(num(v)))))
        return ''
      return layout(step(i, s, finish))
    }
    return ''
  }
  return { render, step }
})()

// Explore dependencies between the *intermediate* values over one input range.
// For categorical inputs, show equality patterns, never Pearson r on arbitrary IDs.
const dependence = (() => {
  const {
    many,
    esc,
    fmt,
    bars,
    axes,
    table,
    panel,
    pair,
    layout,
    key,
    heat,
    units,
    eq,
    blue,
    teal,
    rust,
    gray,
    ink,
    grid,
    svg,
    box,
    line,
    label,
    circle,
  } = plates
  const cache = new Map()
  function describe(id) {
    const { domain, columns } = atlas.sampleRuns(id)
    const series = columns
      .slice()
      .reverse()
      .filter(
        (c) => !/индекс|адрес|номер|класс|метк|выбран|байт|токен ID|ID\b|маск[аи]|порядок|флаг/i.test(c.label),
      )
    const { inputs, run, labels } = labs[id]
    if (
      domain.length >= 5 &&
      series.length &&
      series.every((c) => atlas.covariance(c.items, c.items).r !== null)
    ) {
      const vars = [{ items: domain, label: 'Вход x' }, ...series]
      const matrix = vars.map((a) => vars.map((b) => atlas.covariance(a.items, b.items).r))
      const names = vars.map((_, j) => (j ? 'Y' + j : 'x'))
      const a = series.length > 1 ? 1 : 0,
        b = vars.length - 1
      return { vars, matrix, names, a, b }
    }
    const results = inputs.map((x) => run(x))
    const sets = labels.map((_, j) => results.map((r) => fmt(r[j], 6)))
    return { results, sets, inputs, labels }
  }

  function selection(id) {
    if (typeof location === 'undefined') return []
    const m = location.hash.match(/^#(\d+)\/debug\/0\/2\/pair\/(\d),(\d)$/)
    return m && Number(m[1]) === id ? [+m[2], +m[3]] : []
  }
  function correlationTable({ vars, matrix, names, a, b }) {
    const headers = ['r', ...names].map((t) => `<th scope="col">${t}</th>`).join('')
    const rows = matrix
      .map((row, i) => {
        const cells = row
          .map((v, j) => {
            const palette =
              v < 0
                ? ['#ecf1fa', '#ffdebe', '#ffb67f', '#ab400d', '#80300b']
                : ['#ecf1fa', '#d3e2ff', '#98bbff', '#325dc4', '#183786']
            const t = Math.round(4 * Math.abs(v))
            const desc = `По горизонтали ${vars[i].label}, по вертикали ${vars[j].label}, r ${fmt(v, 4)}`
            const num = String(+v.toFixed(2)).replace('-', '−')
            return `<td><button type="button" aria-label="${esc(desc)}" title="${esc(desc)}" aria-pressed="${a === i && b === j}" style="color:${t >= 3 ? 'white' : ink};background:${palette[t]}" data-point="${i},${j}">${num}</button></td>`
          })
          .join('')
        return `<tr><th scope="row">${names[i]}</th>${cells}</tr>`
      })
      .join('')
    return `<table class="pl-r" aria-label="Выбери пару величин"><thead><tr>${headers}</tr></thead><tbody>${rows}</tbody></table>`
  }
  function related(data) {
    const { vars, matrix, names, a, b } = data
    const n = vars[0].items.length

    const xs = vars[a].items,
      ys = vars[b].items
    const stat = atlas.covariance(xs, ys)
    const dots = axes(xs, [{ values: ys }], { x: names[a], y: names[b], center: [stat.u, stat.v] })
    const map = correlationTable(data)
    const r = matrix[a][b]
    const rule =
      Math.abs(r) < 0.22
        ? 'Слабая линейная связь допускает сильную криволинейную.'
        : a === b
          ? 'Обе оси показывают одну величину. Точки лежат на диагонали.'
          : r < 0
            ? 'Преобладает вклад пар с разными знаками отклонений.'
            : 'Преобладает вклад пар с одинаковыми знаками отклонений.'
    const products = stat.dx.map((v, j) => v * stat.dy[j])
    const parts = [products.filter((v) => v >= 0), products.filter((v) => v < 0)].map(sum)
    const lengths = [stat.dx, stat.dy].map((v) => Math.sqrt(dot(v, v)))
    const sample = [0, Math.floor(n / 2), n - 1].map((j) => [j, stat.dx[j], stat.dy[j], products[j]])
    return (
      pair(
        panel('Корреляции (Pearson r) · выбери ячейку', map + key([rust, '−1'], ['#e1e9fa', '0'], [blue, '+1'])),
        panel(
          `${names[a]} и ${names[b]} · r ${fmt(r, 4)}`,
          dots +
            `<div class="pl-readout" role="status">${esc(vars[a].label)} × ${esc(vars[b].label)}. ${rule}</div>`,
        ),
      ) +
      table(
        ['Ось', 'Величина', 'Среднее'],
        vars.map((item, k) => [names[k], item.label, mean(item.items)]),
        { highlight: (r, c) => !c && (r === a || r === b) },
      ) +
      pair(
        panel(
          'Отклонения от средних · 3 точки',
          table(['№', 'Δ по X', 'Δ по Y', 'ΔX × ΔY'], sample, { compact: true, scale: [3] }),
        ),
        panel('Суммы произведений · все точки', bars(['Плюсы', 'Минусы', 'Сумма'], [...parts, stat.sum])),
      ) +
      eq(`r = ${fmt(stat.sum)} / (${fmt(lengths[0])} × ${fmt(lengths[1])}) → ${fmt(r)}`) +
      `<p class="pl-note">${n} расчётов на сетке x. Пунктир — средние. В скобках длины двух векторов отклонений, каждая равна корню из суммы квадратов. Матрица округлена до сотых. Связь зависит от диапазона x и не доказывает причинность.</p>`
    )
  }
  function branches({ sets, inputs, labels, results }) {
    const order = inputs.map((_, j) => j)
    const letters = order.map((j) => String.fromCharCode(65 + j))

    const rowHeight = 64
    const y = (i) => 36 + i * rowHeight
    const setsWithInput = [inputs, ...sets]
    function cluster(row, token) {
      const groups = [...new Set(row)]
      return 80 + ((groups.indexOf(token) + 0.5) * 310) / groups.length
    }
    const graph = setsWithInput
      .map((row, i) => {
        const labelX = i ? 'Шаг ' + i : 'Вход'
        let parts = label(73, y(i) + 5, labelX, ink, 'end', 67)
        const unique = [...new Set(row)]
        for (const token of unique) {
          const ids = order.filter((j) => row[j] === token)
          const cx = cluster(row, token)
          const names = ids.map((j) => letters[j]).join(' + ')
          const tone = ids.length === order.length ? '#dce4f2' : ids.length > 1 ? '#e1f3eb' : '#e7ebff'
          const w = Math.min(82, 286 / order.length)
          parts += box(cx - w / 2, y(i) - 17, w, 34, tone, 6) + label(cx, y(i) + 5, names, ink, 'middle', w - 5)
        }
        return parts
      })
      .join('')
    const center = (i, j) => {
      const values = setsWithInput[i],
        ids = order.filter((k) => values[k] === values[j])
      return cluster(values, values[j]) + (ids.indexOf(j) - (ids.length - 1) / 2) * 11
    }
    const links = sets
      .map((_, i) =>
        order
          .map((j) => {
            const a = center(i, j),
              b = center(i + 1, j),
              v = y(i) + 17,
              q = y(i + 1) - 17
            return `<path d="M${a} ${v} C${a} ${v + 15} ${b} ${q - 15} ${b} ${q}" stroke="${[blue, teal, rust][j % 3]}" stroke-width="3" fill="none"/>`
          })
          .join(''),
      )
      .join('')
    const pattern = sets.map((row) => order.map((j) => (row[j] === row[0] ? '=' : '≠')))
    return (
      pair(
        panel(
          'Когда совпадают результаты?',
          svg(
            400,
            y(labels.length) + 33,
            'Равные результаты объединены. ' + sets.map((row, j) => labels[j] + ' ' + row.join(', ')).join('. '),
            links + graph,
          ) + key(...inputs.map((t, j) => [[blue, teal, rust][j % 3], letters[j] + ' · x = ' + t])),
        ),
        panel(
          'Сравнение с запуском A',
          table(
            ['Операция', ...letters],
            labels.map((t, j) => [t, ...pattern[j]]),
            { highlight: (r, c) => c > 0 && pattern[r][c - 1] === '≠' },
          ) +
            table(
              ['Опыт', 'Конечное значение'],
              results.map((r, j) => [letters[j], r.at(-1)]),
            ),
        ),
      ) +
      '<p class="pl-note">Вместе стоят опыты с одинаковым значением на этом шаге. Следующая операция может снова использовать исходные данные.</p>'
    )
  }

  function render(i, indices = selection(i)) {
    if (!cache.has(i)) cache.set(i, describe(i))
    const data = cache.get(i)
    if (!data.vars) return layout(branches(data))
    const [a, b] = indices
    const view = data.vars[a] && data.vars[b] ? { ...data, a, b } : data
    return `<div class="pl-correlations" data-correlations="${i}" data-pair="${view.a},${view.b}">${layout(related(view))}</div>`
  }
  if (typeof document !== 'undefined') {
    document.addEventListener('click', (event) => {
      const button = event.target.closest('button[data-point]')
      if (!button) return
      const root = button.closest('[data-correlations]')
      const i = +root.dataset.correlations
      const index = button.dataset.point
      history.replaceState(null, '', `#${i}/debug/0/2/pair/${index}`)
      const next = document.createElement('div')
      next.innerHTML = render(i)
      root.replaceWith(next.firstElementChild)
      document
        .querySelector(`[data-correlations="${i}"] button[data-point="${index}"]`)
        .focus({ preventScroll: true })
    })
  }
  return { render, describe, selection }
})()
