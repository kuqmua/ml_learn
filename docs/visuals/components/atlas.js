const atlas = (() => {
  // Additional visual experiments. All geometry and table values are derived
  // from the same unrounded data, including after a direct link.
  const { min, max, abs, round, floor, sqrt, exp, cos, sin, PI } = Math
  const blue = '#284fc2',
    green = '#00776e',
    orange = '#bd4a13',
    ink = '#203052',
    dim = '#566781',
    grid = '#dce4ef'
  const list = (n, f) => Array.from({ length: n }, (_, i) => f(i))
  const matrix = (m, n, f) => list(m, (i) => list(n, (j) => f(i, j)))
  const total = (a) => a.reduce((x, y) => x + y, 0)
  const mean = (a) => total(a) / a.length
  const dot = (a, b) => total(a.map((x, j) => x * b[j]))
  const zeros = (n) => list(n, () => 0)
  const { esc, pick, svg: drawing, atlas: panels } = courseUI
  const fmt = (x, n = 3) => {
    if (typeof x !== 'number') return String(x)
    if (!Number.isFinite(x)) return x < 0 ? '−∞' : '∞'
    const z = abs(x) >= 10000 || (x !== 0 && abs(x) < 10 ** -n) ? x.toExponential(2) : String(+x.toFixed(n))
    return (abs(x - Number(z)) > 1e-10 ? '≈' : '') + z.replace('-', '−')
  }
  const print = (x) => (Array.isArray(x) ? '[' + x.map(print).join(', ') + ']' : fmt(x))
  const options = (slot, titles, k) => courseUI.choices(slot, k, titles.map((v, j) => [j, v]))
  const slide = (slot, label, k, low, high, step = 1) =>
    courseUI.range(slot, label, k, low, high, step, fmt(k))
  const { panel: caption, pair: duo, legend } = panels
  const equation = (s) => courseMath.calculation(String(s).replaceAll(' = ≈', ' ≈ '))
  function table(titles, rows, active = -1) {
    const val = (v) => (typeof v === 'object' && v?.html !== undefined ? v.html : courseMath.text(print(v)))
    return panels.table(titles, rows, { active, cell: (v) => ({ html: val(v) }) })
  }
  const svg = (w, h, desc, body) => drawing.plot(w, h, body, 'at-plot', desc)
  const line = (x, y, r, s, color = grid, w, dash) => drawing.line(x, y, r, s, color, w, dash)
  const text = (x, y, msg, c = dim, anchor = 'middle', size = 13) =>
    drawing.label(x, y, msg, c, anchor, size, anchor === 'end' && x <= 50 ? 45 : Infinity)
  const dotMark = (x, y, c = blue, r = 5) => drawing.dot(x, y, c, r)
  const box = (x, y, w, h, fill, opacity = 1) => drawing.rect(x, y, w, h, fill, 0, 'none', opacity)
  const path = (pairs, c = blue, width = 2.4, dash = '') =>
    `<polyline points="${pairs.map((p) => p.join(',')).join(' ')}" fill="none" stroke="${c}" stroke-width="${width}" stroke-dasharray="${dash}" stroke-linejoin="round"/>`
  const span = (a, b, n) => list(n + 1, (j) => a + ((b - a) * j) / n)
  function plane(xs, ys, { x = 'x', y = 'y', ticksX, ticksY, square = false } = {}) {
    const l = 56,
      t = 25,
      r = 365,
      b = square ? 334 : 223
    const [x0, x1] = xs,
      [y0, y1] = ys
    const X = (v) => l + ((v - x0) / (x1 - x0)) * (r - l),
      Y = (v) => b - ((v - y0) / (y1 - y0)) * (b - t)
    let axes = ''
    for (const a of ticksX || span(x0, x1, 4))
      axes += line(X(a), t, X(a), b, a === 0 ? dim : grid) + text(X(a), b + 19, fmt(a, 2).replace('≈', ''))
    for (const a of ticksY || span(y0, y1, 4))
      axes +=
        line(l, Y(a), r, Y(a), a === 0 ? dim : grid) +
        text(l - 8, Y(a) + 4, fmt(a, 2).replace('≈', ''), dim, 'end')
    axes +=
      line(l, b, r, b, dim) + line(l, t, l, b, dim) + text(l, 15, y, ink, 'start') + text(r, b + 39, x, ink, 'end')
    const pt = (a, c, color, radius) => dotMark(X(a), Y(c), color, radius)
    const curve = (pairs, c, w, dash) =>
      path(
        pairs.map(([a, v]) => [X(a), Y(v)]),
        c,
        w,
        dash,
      )
    const segment = (a, v, d, f, c, w, dash) => line(X(a), Y(v), X(d), Y(f), c, w, dash)
    const graph = (desc, fg, bg = '') => svg(396, b + 45, desc, bg + axes + fg)
    return { X, Y, pt, curve, segment, graph }
  }
  const heatChannels = (v, limit) => {
    const t = min(1, abs(v) / (limit || 1))
    const rgb = v < 0 ? [176, 65, 21] : [34, 71, 178]
    return rgb.map((v, i) => round([244, 247, 252][i] * (1 - t) + v * t))
  }
  const heat = (v, limit) => 'rgb(' + heatChannels(v, limit) + ')'
  function foreground(v, limit) {
    const rgb = heatChannels(v, limit)
    const luminance = dot(
      rgb.map((channel) => {
        const c = channel / 255
        return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
      }),
      [0.2126, 0.7152, 0.0722],
    )
    return luminance > 0.32 ? ink : luminance > 0.179 ? '#000' : '#fff'
  }
  function map(
    values,
    { title, limit, slot = -1, selected = -1, focus = () => false, rows, cols, show = fmt, aria = print } = {},
  ) {
    const n = values[0].length
    const high = limit || max(...values.flat().filter(Number.isFinite).map(abs), 1e-9)
    return courseMath.heatmap(
      values,
      { title: title + (slot < 0 ? '' : ', выбор стрелками'), rows, cols },
      (v, i, j) => {
        const k = i * n + j,
          active = k === selected,
          on = focus(i, j)
        const value = String(v === null ? '×' : show(v))
        const detail = v === null ? 'закрыто' : String(aria(v))
        const name = `${value}${detail === value ? '' : ` (${detail})`}, ${title}, строка ${rows?.[i] ?? i}, столбец ${cols?.[j] ?? j}`
        const attr = `class="at-cell${active ? ' at-selected' : ''}${on ? ' at-on' : ''}${v === null ? ' at-off' : ''}" aria-label="${esc(name)}" style="--at-bg:${v === null ? '#f4f6fa' : heat(v, high)};--at-ink:${foreground(v, high)}"`
        const val = esc(value)
        return slot >= 0
          ? `<button type="button" ${attr} data-at="${slot}" data-choice="${k}" tabindex="${active ? 0 : -1}" aria-pressed="${active}">${val}</button>`
          : `<span ${attr}>${val}</span>`
      },
    )
  }
  const numbers = (n) => list(n, (j) => j)
  const axis = (n) => ({ rows: numbers(n), cols: numbers(n) })
  const note = (s) => `<div class="at-note">${courseMath.text(String(s))}</div>`

  function covariance(a, b) {
    const u = mean(a),
      v = mean(b),
      dx = a.map((x) => x - u),
      dy = b.map((y) => y - v)
    const sum = dot(dx, dy),
      denom = sqrt(dot(dx, dx) * dot(dy, dy))
    return { u, v, dx, dy, sum, cov: sum / (a.length - 1), r: denom ? sum / denom : null }
  }
  const datasets = [
    [
      [1, 2, 3],
      [2, 4, 6],
    ],
    [
      [1, 2, 3],
      [-2, -4, -6],
    ],
    [
      [1, 2, 3],
      [20, 40, 60],
    ],
    [
      [-3, -2, -1, 0, 1, 2, 3],
      [9, 4, 1, 0, 1, 4, 9],
    ],
    [
      [1, 2, 3],
      [4, 4, 4],
    ],
  ]
  function scatter(a, b, { x = 'x', y = 'y', dots = true } = {}) {
    const { u, v, dx, dy } = covariance(a, b)
    function extent(row) {
      const lo = min(...row),
        hi = max(...row),
        pad = (hi - lo || 2) * 0.14
      return [lo - pad, hi + pad]
    }
    const ticks = (row) => {
      const sorted = [...new Set(row)].sort((a, b) => a - b)
      return sorted.length <= 5 ? sorted : sorted.filter((_, j) => !(j % 2))
    }
    const p = plane(extent(a), extent(b), {
      x,
      y,
      ticksX: ticks(a),
      ticksY: ticks(b).filter((v, j, arr) => !j || v - arr[j - 1] > (max(...b) - min(...b)) * 0.12),
    })
    const [x0, x1] = extent(a),
      [y0, y1] = extent(b)
    const guides = p.segment(u, y0, u, y1, dim, 1.4, '4 4') + p.segment(x0, v, x1, v, dim, 1.4, '4 4')
    const areas = a
      .map((t, j) =>
        box(
          min(p.X(t), p.X(u)),
          min(p.Y(b[j]), p.Y(v)),
          abs(p.X(t) - p.X(u)),
          abs(p.Y(b[j]) - p.Y(v)),
          dx[j] * dy[j] < 0 ? orange : blue,
          0.13,
        ),
      )
      .join('')
    return p.graph(
      'Диаграмма рассеяния. ' + x + ' ' + print(a) + ', ' + y + ' ' + print(b),
      guides +
        a
          .map(
            (t, j) =>
              p.pt(t, b[j], dx[j] * dy[j] < 0 ? orange : blue, 6) +
              (dots ? text(p.X(t) + 10, p.Y(b[j]) - 9, j + 1, ink, 'start') : ''),
          )
          .join(''),
      areas,
    )
  }
  function correlation([k]) {
    const [a, b] = datasets[k],
      { u, v, dx, dy, sum, cov, r } = covariance(a, b)
    return (
      options(0, ['Из урока', '−y', '10 × y', 'Парабола', 'Постоянный y'], k) +
      duo(
        caption(
          'Диаграмма рассеяния (scatter plot)',
          scatter(a, b) + legend([blue, 'Δx · Δy ≥ 0'], [orange, 'Δx · Δy < 0'], [dim, 'средние']),
        ),
        caption(
          `Средние x̄ = ${fmt(u)}, ȳ = ${fmt(v)}`,
          table(
            ['№', 'x', 'y', 'Δx', 'Δy', 'Δx·Δy'],
            a.map((x, j) => [j + 1, x, b[j], dx[j], dy[j], dx[j] * dy[j]]),
          ) +
            equation(`cov = ${fmt(sum)} / ${a.length - 1} = ${fmt(cov)}`) +
            equation(
              r === null
                ? 'r не определён · разброс y равен 0'
                : `r = ${fmt(sum)} / √(${fmt(dot(dx, dx))} × ${fmt(dot(dy, dy))}) = ${fmt(r)}`,
            ),
        ),
      ) +
      note(
        [
          'Прямоугольник даёт произведение отклонений от средних. Корреляция Пирсона (Pearson correlation) делит сумму произведений на длины обоих рядов отклонений.',
          'Обе ненулевые площади теперь входят со знаком минус.',
          'Ковариация выросла в десять раз. Корреляция не изменилась.',
          'Для y = x² зависимость точная, хотя линейная корреляция нулевая.',
          'Все Δy равны нулю. Деление на ноль не даёт коэффициента.',
        ][k],
      )
    )
  }
  function corrMatrix([sel], slot = 0) {
    const x = span(-4, 4, 8)
    const columns = [
      x,
      x.map((v) => 2 * v),
      x.map((v) => -v),
      x.map((v) => v * v),
      x.map((v, j) => v + [-2, 3, 1, -2, 1, -3, 3, -2, 2][j]),
    ]
    const names = ['x', '2x', '−x', 'x²', 'z']
    const cells = matrix(5, 5, (i, j) => covariance(columns[i], columns[j]).r)
    const r = floor(sel / 5),
      c = sel % 5
    return (
      duo(
        caption(
          'Выбери пару признаков',
          map(cells, {
            title: 'Коэффициент корреляции',
            rows: names,
            cols: names,
            limit: 1,
            slot,
            selected: sel,
            show: (x) => fmt(x, 2).replace('≈', ''),
          }) + legend([orange, '−1'], [grid, '0'], [blue, '+1']),
        ),
        caption(
          `r(${names[r]}, ${names[c]}) → ${fmt(cells[r][c])}`,
          scatter(columns[r], columns[c], { x: names[r], y: names[c], dots: false }),
        ),
      ) +
      note(
        'Каждая клетка сопоставляет два столбца из одних и тех же 9 наблюдений. z — вручную зашумлённый x. Цвет показывает знак и силу линейной связи.',
      )
    )
  }
  const multiply = (a, b) =>
    matrix(a.length, b[0].length, (i, j) =>
      dot(
        a[i],
        b.map((row) => row[j]),
      ),
    )
  function products([sel, mode]) {
    const n = 8,
      i = floor(sel / n),
      j = sel % n
    const a = matrix(n, n, (r, c) => ((3 * r + 2 * c + 1) % 7) - 3)
    const b = matrix(n, n, (r, c) => (mode === 2 ? +(r === c) : ((r * 5 + c * 3 + 2) % 7) - 3))
    if (mode === 1) a[2][4] += 2
    const result = multiply(a, b)
    const one = (label, m, f, k = -1) =>
      caption(label, map(m, { ...axis(n), title: label, focus: f, selected: k, slot: k < 0 ? -1 : 0 }))
    const p = a[i].map((v, k) => v * b[k][j])
    return (
      options(1, ['A × B', 'A[2, 4] + 2', 'B единичная'], mode) +
      `<div class="at-ops">${one('A · строка ' + i, a, (r) => r === i)}<b>×</b>${one('B · столбец ' + j, b, (_, c) => c === j)}<b>=</b>${one('C · выбери ячейку', result, (r, c) => mode === 1 && r === 2 && b[4][c] !== 0, sel)}</div>` +
      legend(['#1e50ae', 'строка'], ['#006458', 'столбец'], ['#d87c2a', 'результат']) +
      table(
        ['k', ...numbers(n)],
        [
          ['A[' + i + ', k]', ...a[i]],
          ['B[k, ' + j + ']', ...b.map((r) => r[j])],
          ['Вклад', ...p],
        ],
        2,
      ) +
      equation(
        `C[${i}, ${j}] = ${p.map((v) => (v < 0 ? '(' + fmt(v) + ')' : v)).join(' + ')} = ${fmt(result[i][j])}`,
      ) +
      (mode === 1
        ? table(
            ['j', ...numbers(n)],
            [
              ['До', ...result[2].map((v, c) => v - 2 * b[4][c])],
              ['Δ', ...b[4].map((v) => 2 * v)],
              ['После', ...result[2]],
            ],
            1,
          )
        : '') +
      note(
        mode === 1
          ? 'В C отмечены изменившиеся ячейки. Сдвиг C[2, j] равен 2 × B[4, j]. При j = 3 множитель равен нулю.'
          : 'Матрицы 8 × 8 заданы для опыта. Темнее — больше модуль внутри своей матрицы.',
      )
    )
  }
  function transpose([sel, mode]) {
    const n = 8,
      r = floor(sel / n),
      c = sel % n
    const a = matrix(n, n, (i, j) => i * n + j)
    const t = matrix(n, n, (i, j) => a[j][i])
    return (
      duo(
        caption(
          'A · выбери элемент',
          map(a, { ...axis(n), title: 'A', selected: sel, slot: 0, focus: (i) => i === r }),
        ),
        caption(
          mode ? 'Память · строки подряд' : 'Aᵀ · обмен осей',
          mode
            ? map(
                matrix(4, 16, (i, j) => 16 * i + j),
                { title: 'Память', selected: sel },
              )
            : map(t, { ...axis(n), title: 'Aᵀ', selected: c * n + r, focus: (_, j) => j === r }),
        ),
      ) +
      options(1, ['Транспонирование', 'Адрес в памяти'], mode) +
      equation(mode ? `A[${r}, ${c}] → ${r} × 8 + ${c} = ${sel}` : `A[${r}, ${c}] = Aᵀ[${c}, ${r}] = ${sel}`) +
      note('Каждая ячейка хранит свой исходный индекс. Нумерация с нуля.')
    )
  }
  function vectors([k]) {
    const a = [1, 2],
      b = [
        [2, 4],
        [2, 1],
        [-2, 1],
        [-3, 1],
        [-1, -2],
        [0, 0],
      ][k]
    const p = plane([-5, 5], [-5, 5], { square: true, ticksX: [-4, -2, 0, 2, 4], ticksY: [-4, -2, 0, 2, 4] })
    const arrow = ([x, y], color) => {
      if (x === 0 && y === 0) return p.pt(0, 0, color, 6)
      const u = p.X(x),
        v = p.Y(y),
        f = Math.atan2(-y, x)
      return (
        p.segment(0, 0, x, y, color, 3) +
        path(
          [-0.48, 0.48].flatMap((d) => [
            [u - 11 * cos(f + d), v - 11 * sin(f + d)],
            [u, v],
          ]),
          color,
          3,
        )
      )
    }
    const amount = dot(a, b),
      h = a.map((t) => (t * amount) / 5)
    const den = sqrt(dot(a, a) * dot(b, b))
    return duo(
      caption(
        'Две стрелки · общий ноль',
        p.graph(
          `a = ${print(a)}, b = ${print(b)}, проекция ${print(h)}`,
          p.segment(-2.5, -5, 2.5, 5, blue, 1, '4 4') +
            p.segment(...b, ...h, orange, 2, '4 4') +
            arrow(b, green) +
            arrow(a, blue) +
            p.pt(...h, orange, 5),
        ) + legend([blue, 'a'], [green, 'b'], [orange, 'проекция b на a']),
      ),
      caption(
        'Вектор b · данные из 001',
        options(
          0,
          [
            [2, 4],
            [2, 1],
            [-2, 1],
            [-3, 1],
            [-1, -2],
            [0, 0],
          ].map(print),
          k,
        ) +
          table(
            ['Ось', 'a', 'b', 'a × b'],
            a.map((v, j) => ['xy'[j], v, b[j], v * b[j]]),
          ) +
          equation(`a · b = ${amount}    cos = ${den ? fmt(amount / den) : 'не определён'}`) +
          note(
            [
              'Стрелки сонаправлены.',
              'Проекция лежит на положительном луче.',
              'Вклады −2 и +2 погасились. Угол прямой.',
              'Проекция ушла за начало координат.',
              'Направления противоположны.',
              'У нулевой стрелки нет направления.',
            ][k],
          ),
      ),
    )
  }

  function stable(scores) {
    const high = max(...scores)
    if (high === -Infinity) return zeros(scores.length)
    const e = scores.map((v) => exp(v - high))
    return e.map((v) => v / total(e))
  }
  const tokens = ['Кот', 'спит', 'тихо', 'а', 'пёс', 'смотрит', 'на', 'кота']
  const states = [
    [1, 0],
    [0, 1],
    [1, 1],
    [-1, 0],
    [1, 0.5],
    [0, 2],
    [0, -1],
    [2, 0],
  ].map((row) => [...row, 0.5])
  function attentionData(mask, temp, factor) {
    const values = states.map(([x, y, z]) => [x, y * factor, z])
    const scores = matrix(8, 8, (r, c) => dot(states[r], states[c]) / sqrt(3) / temp)
    const masked = scores.map((row, i) =>
      row.map((v, j) => (mask === 1 || (j <= i && (mask !== 2 || i - j < 3)) ? v : -Infinity)),
    )
    const weights = masked.map(stable)
    const out = multiply(weights, values)
    return { scores, masked, weights, out, values }
  }
  function bars(labels, data, highlight = -1, unit = '', limit = 0) {
    const size = max(limit, ...data.map(abs)) || 1
    const signed = min(...data) < 0
    const values = data.map((v) => (v > 0 && v < 0.01 ? '<0.01' : fmt(v, 2)) + unit)
    const { width, height, body } = drawing.bars(labels, data, {
      labels: values, low: signed ? -size : 0, high: size,
      color: (v, i) => v < 0 ? orange : i === highlight ? green : blue,
      ink, axis: dim, track: '#ecf0f7',
    })
    return svg(width, height, labels.map((l, i) => l + ' ' + fmt(data[i]) + unit).join(', '), body)
  }
  function attention([sel, mask, t, factor]) {
    const i = floor(sel / 8),
      j = sel % 8,
      { scores, masked, weights, out, values } = attentionData(mask, t, factor)
    const hidden = masked[i][j] === -Infinity
    const cells = weights.map((row, r) => row.map((v, c) => (masked[r][c] === -Infinity ? null : v)))
    const pieces = weights[i].map((w, k) => values[k].map((v) => w * v))
    return (
      options(1, ['Причинная маска', 'Без маски', 'Окно 3'], mask) +
      duo(
        caption(
          'Доля внимания, % · выбери ячейку',
          map(cells, {
            title: 'Внимание',
            ...axis(8),
            slot: 0,
            selected: sel,
            focus: (r) => r === i,
            show: (w) => round(100 * w),
            aria: (w) => fmt(w * 100) + '%',
          }) + note('Строка — кто читает, столбец — источник. × — запрет. Доли округлены до целых процентов.'),
        ),
        caption(
          `Запрос ${i} «${tokens[i]}» → ключ ${j} «${tokens[j]}»`,
          bars(
            tokens.map((v, j) => j + ' ' + v),
            weights[i].map((v) => v * 100),
            j,
            '%',
            100,
          ) +
            equation(`Q·K / (√3 × ${t}) → ${fmt(scores[i][j])} → ${hidden ? '−∞ → 0' : fmt(weights[i][j])}`),
        ),
      ) +
      duo(slide(2, 'Температура T', t, 0.5, 2, 0.25), slide(3, 'Множитель V₂', factor, 0, 3)) +
      table(
        ['Источник', 'Доля', 'Значение V', 'Доля × V'],
        tokens.map((s, k) => [k + ' ' + s, weights[i][k], values[k], pieces[k]]),
        j,
      ) +
      equation(`Сумма по столбцам → ${print(out[i])}`) +
      note(
        'Одна учебная голова. Первые три строки Q и K из 173, остальные добавлены вручную. V сначала совпадает с K. Множитель меняет только вторую координату V.' +
          (mask === 1 ? ' Для предсказания следующего token это утечка будущего.' : ''),
      )
    )
  }
  function nucleus([example, temperature, threshold, probe]) {
    const original = example ? [0.85, 0.1, 0.05] : [0.6, 0.3, 0.1]
    const scaled = stable(original.map(p => Math.log(p) / temperature))
    function count(probs) {
      let mass = 0
      for (let i = 0; i < probs.length; i++) {
        mass += probs[i]
        if (mass + 1e-12 >= threshold) return i + 1
      }
      return probs.length
    }
    function panel(title, keep) {
      const mass = total(scaled.slice(0, keep))
      const probs = scaled.map((value, i) => i < keep ? value / mass : 0)
      const labels = ['А', 'Б', 'В']
      let chosen = 0
      while (chosen + 1 < keep && total(probs.slice(0, chosen + 1)) <= probe + 1e-12) chosen++
      return caption(`${title} · осталось ${keep} · выбор ${labels[chosen]}`,
        bars(labels, probs.map(p => p * 100), chosen, '%', 100))
    }
    return (
      options(0, ['60%, 30%, 10%', '85%, 10%, 5%'], example) +
      slide(1, 'Температура T', temperature, 0.5, 2, 0.25) +
      slide(2, 'Порог top-p', threshold, 0.05, 1, 0.05) +
      slide(3, 'Одна проба для всех вариантов', probe, 0, 0.99, 0.01) +
      equation(`До отбора при T = ${fmt(temperature)}: ${print(scaled)}`) +
      duo(panel('Сначала T, затем top-p', count(scaled)), panel('Сначала top-p, затем T', count(original))) +
      panel('Для сравнения: top-k = 2', 2) +
      note('Зелёный столбец — выбранный вариант. При T = 1 оба порядка дают одинаковые доли. Поставь T = 2 и порог 0,85 для первого набора. Если сначала сгладить распределение, двух вариантов уже не хватит. Top-k при любой положительной температуре оставляет ту же пару.')
    )
  }
  function probabilities([t, bonus, k]) {
    const labels = ['спит', 'идёт', 'ест', 'сидит', 'мурчит', 'здесь', 'там', 'дома']
    const logits = [3, 2 + bonus, 1.5, 1.1, 0.5, 0.3, 0.2, 0]
    const rank = numbers(8).sort((a, b) => logits[b] - logits[a])
    const scaled = logits.map((s, j) => (rank.indexOf(j) < k ? s / t : -Infinity))
    const probs = stable(scaled)
    return (
      duo(
        caption('Оценки по словарю (logits)', bars(labels, logits, 1, '', 5)),
        caption(
          'После softmax · доли',
          bars(
            labels,
            probs.map((v) => v * 100),
            1,
            '%',
            100,
          ),
        ),
      ) +
      duo(slide(0, 'Температура', t, 0.25, 3, 0.25), slide(1, 'Добавка «идёт»', bonus, -3, 3, 0.5)) +
      slide(2, 'Оставить лучших (top-k)', k, 1, 8) +
      equation(`Сумма долей = ${fmt(total(probs))}   ·   самый вероятный token «${labels[rank[0]]}»`) +
      note(
        'Оценки выбраны вручную. Сначала оставляем k лучших, затем делим оценки на T и нормируем. При равенстве выше первый в списке.',
      )
    )
  }
  function batchNorm([sel, shift, evaluation]) {
    const row = floor(sel / 8), column = sel % 8, neighbor = (row + 1) % 6
    const input = matrix(6, 8, (i, j) => ((5 * i + 3 * j) % 9) - 4)
    function statistics(j) {
      const values = input.map(example => example[j])
      const center = mean(values), deviations = values.map(value => value - center)
      const variance = dot(deviations, deviations) / (values.length - 1)
      return { center, scale: sqrt(variance + 1e-5) }
    }
    // Freeze reference statistics before changing another example in the batch.
    const saved = input[0].map((_, j) => statistics(j))
    input[neighbor][column] += shift
    const stats = evaluation ? saved : input[0].map((_, j) => statistics(j))
    const output = matrix(6, 8, (i, j) => (input[i][j] - stats[j].center) / stats[j].scale)
    const { center, scale } = stats[column]
    const opts = { rows: numbers(6), cols: numbers(8), selected: sel, slot: 0, focus: (_, j) => j === column }
    return options(2, ['Обучение', 'Оценка'], evaluation) +
      duo(
        caption('Вход · строки — примеры', map(input, { ...opts, title: 'Вход BatchNorm' })),
        caption('Выход · γ = 1, β = 0', map(output, { ...opts, title: 'Выход BatchNorm', show: value => fmt(value, 1).replace('≈', '') })),
      ) +
      slide(1, `Изменить соседнюю ячейку [${neighbor}, ${column}]`, shift, -5, 5) +
      equation(`[${row}, ${column}]   (${fmt(input[row][column])} − ${fmt(center)}) / ${fmt(scale, 5)} → ${fmt(output[row][column])}`) +
      note(evaluation
        ? 'Для оценки зафиксировали статистики исходной таблицы до сдвига. Меняй соседнее значение: выбранный выход остаётся прежним.'
        : 'Как в Rust, считаем выборочную дисперсию по столбцу: делим сумму квадратов на 6 − 1. Измени соседний пример и проследи за выбранным выходом, затем переключись на оценку.')
  }
  function norm([sel, shift, gain, kind]) {
    const r = floor(sel / 8),
      c = sel % 8
    const x = matrix(6, 8, (i, j) => (i === 4 ? 2 : ((5 * i + 3 * j) % 9) - 4))
    x[r] = x[r].map((v) => v * gain + shift)
    const stats = x.map((row) => {
      const mu = kind ? 0 : mean(row),
        d = row.map((v) => v - mu)
      const scale = sqrt(dot(d, d) / row.length + 1e-5)
      return { mu, scale, d, y: d.map((v) => v / scale) }
    })
    const { mu, scale, d, y } = stats[r]
    const opts = { rows: numbers(6), cols: numbers(8), selected: sel, slot: 0, focus: (i) => i === r }
    return (
      options(3, ['По среднему (LayerNorm)', 'По масштабу (RMSNorm)'], kind) +
      duo(
        caption('Вход · выбери позицию и признак', map(x, { ...opts, title: 'Вход' })),
        caption(
          'Выход · округлено до десятых',
          map(
            stats.map((s) => s.y),
            { ...opts, title: 'После нормализации', show: (v) => fmt(v, 1).replace('≈', '') },
          ),
        ),
      ) +
      duo(slide(1, `Сдвиг строки ${r}`, shift, -5, 5), slide(2, 'Множитель', gain, 0, 3)) +
      equation(`[${r}, ${c}]   (${fmt(x[r][c])} − ${fmt(mu)}) / ${fmt(scale, 5)} → ${fmt(y[c])}`) +
      note(
        `Делитель √(${fmt(dot(d, d))} / 8 + 0.00001). В каждой строке своя статистика. В опыте нет обучаемой поправки.`,
      )
    )
  }
  function convolutionData(mode, stride, pad) {
    const image = matrix(8, 8, (i, j) =>
      i < 3 && j < 3 ? 3 * i + j + 1 : j === 2 || j === 5 || (i === 4 && j > 2 && j < 5) ? 4 : 0,
    )
    const filter = [
      [
        [1, 0, 0],
        [0, 0, 0],
        [0, 0, -1],
      ],
      [
        [-1, 0, 1],
        [-1, 0, 1],
        [-1, 0, 1],
      ],
      [
        [1, 1, 1],
        [0, 0, 0],
        [-1, -1, -1],
      ],
    ][mode]
    const n = 1 + floor((8 + 2 * pad - 3) / stride)
    const patch = (r, c) => matrix(3, 3, (i, j) => image[stride * r + i - pad]?.[stride * c + j - pad] ?? 0)
    const out = matrix(n, n, (i, j) =>
      mode === 3 ? max(...patch(i, j).flat()) : dot(patch(i, j).flat(), filter.flat()),
    )
    return { image, filter, patch, out, n }
  }
  function convolution([index, mode, stride, pad]) {
    const { image, filter, patch, out, n } = convolutionData(mode, stride, pad)
    const sel = min(n * n - 1, index),
      r = floor(sel / n),
      c = sel % n,
      top = r * stride - pad,
      left = c * stride - pad
    const a = patch(r, c).flat(),
      b = filter?.flat()
    const mark = (i, j) => i >= top && i < top + 3 && j >= left && j < left + 3
    return (
      options(1, ['Диагональ', 'Вертикальный край', 'Горизонтальный край', 'Максимум'], mode) +
      duo(
        caption('Вход 8 × 8 · окно 3 × 3', map(image, { title: 'Пиксель', ...axis(8), focus: mark })),
        caption(
          `Результат ${n} × ${n} · выбери ячейку`,
          map(out, { title: 'Отклик', ...axis(n), selected: sel, slot: 0 }),
        ),
      ) +
      duo(slide(2, 'Шаг (stride)', stride, 1, 2), slide(3, 'Рамка нулей', pad, 0, 1)) +
      equation(
        (b ? a.map((v, i) => `${v} × (${fmt(b[i])})`).join(' + ') : `max(${a.join(', ')})`) +
          ` = ${fmt(out[r][c])}`,
      ) +
      note(
        'Сверху слева — фрагмент из 132. Остальные пиксели образуют букву Н. Нумерация с нуля, за границами читаем 0.',
      )
    )
  }
  function lineTraining([n]) {
    const x = numbers(5),
      target = x.map((v) => 2 * v + 1)
    let w = 0,
      b = 0
    const steps = list(121, (j) => {
      const y = x.map((v) => w * v + b),
        e = y.map((v, i) => v - target[i]),
        mse = dot(e, e) / 5
      const state = { w, b, y, e, mse }
      w -= (0.02 * 2 * dot(e, x)) / 5
      b -= 0.02 * 2 * mean(e)
      return state
    })
    const s = steps[n],
      p = plane([0, 4], [-1, 11], { y: 'прогноз', ticksY: [0, 2, 4, 6, 8, 10] }),
      q = plane([0, 120], [0, 36], { x: 'шаг', y: 'средний квадрат ошибки' })
    return (
      duo(
        caption(
          'Прямая и ошибки прогноза',
          p.graph(
            'Цели ' + print(target) + ', прогнозы ' + print(s.y),
            x.map((v, i) => p.segment(v, s.y[i], v, target[i], orange, 2, '4 3')).join('') +
              p.curve(x.map((v, i) => [v, s.y[i]])) +
              x.map((v, i) => p.pt(v, target[i], green)).join(''),
          ) + legend([green, 'цель'], [blue, 'прогноз'], [orange, 'ошибка']),
        ),
        caption(
          `История обучения · шаг ${n}`,
          q.graph(
            'Потери от ' + steps[0].mse + ' до ' + fmt(s.mse),
            q.curve(
              steps.map((v, i) => [i, v.mse]),
              grid,
              3,
            ) +
              q.curve(
                steps.slice(0, n + 1).map((v, i) => [i, v.mse]),
                green,
              ) +
              q.pt(n, s.mse, orange, 6),
          ) + equation(`ŷ = ${fmt(s.w)} × x + ${fmt(s.b)}    MSE ${fmt(s.mse, 5)}`),
        ),
      ) +
      slide(0, 'Шаг обучения', n, 0, 120) +
      table(
        ['x', 'Цель', 'Прогноз', 'Ошибка', 'Квадрат'],
        x.map((v, j) => [v, target[j], s.y[j], s.e[j], s.e[j] ** 2]),
      ) +
      note('Первые 120 шагов из 3000 в уроке 055. Оба параметра начинаются с нуля. Шаг спуска 0.02.')
    )
  }

  function descent([step, rate]) {
    const f = (x, y) => (x - 2) ** 2 + 3 * (y + 1) ** 2
    const points = [[0, 0]]
    for (let i = 1; i <= step; i++) {
      const [x, y] = points.at(-1)
      points.push([x - rate * 2 * (x - 2), y - rate * 6 * (y + 1)])
    }
    const p = plane([-1, 5], [-4, 2], {
      square: true,
      ticksX: [-1, 0, 1, 2, 3, 4, 5],
      ticksY: [-4, -3, -2, -1, 0, 1, 2],
    })
    const contours = [9, 6, 4, 2, 1, 0.25]
      .map(
        (v, j) =>
          `<ellipse cx="${p.X(2)}" cy="${p.Y(-1)}" rx="${51.5 * sqrt(v)}" ry="${51.5 * sqrt(v / 3)}" fill="${blue}" fill-opacity=".08" stroke="#7999dd" stroke-width="1"/>`,
      )
      .join('')
    const data = points.map(([x, y], j) => [j, x, y, f(x, y)])
    return (
      duo(
        caption(
          'Равные потери · линии уровня',
          p.graph(
            'Траектория ' + print(points),
            p.curve(points, orange, 2.5) +
              points.map(([x, y], j) => p.pt(x, y, orange, j === step ? 6 : 4)).join('') +
              p.pt(2, -1, green, 5),
            contours,
          ) + legend([orange, 'шаги'], [green, 'минимум (2, −1)']),
        ),
        caption(
          'L = (x − 2)² + 3(y + 1)²',
          slide(0, 'Шаг', step, 1, 8) +
            slide(1, 'Скорость', rate, 0.05, 0.35, 0.05) +
            table(['Шаг', 'x', 'y', 'L'], data, step),
        ),
      ) +
      note(
        'Начало в (0, 0), как в 017. Чем теснее линии при одном и том же изменении потерь, тем круче спуск. При скорости 0.35 проверь колебания y.',
      )
    )
  }
  function metrics([cut]) {
    const truth = [1, 0, 1, 1, 0, 1, 0, 0, 1, 0, 0, 0],
      scores = [0.96, 0.89, 0.82, 0.77, 0.71, 0.65, 0.56, 0.47, 0.39, 0.33, 0.2, 0.08]
    function counts(t) {
      const a = [0, 0, 0, 0]
      truth.forEach((v, j) => a[(1 - v) * 2 + (scores[j] >= t ? 0 : 1)]++)
      return a
    }
    const [tp, fn, fp, tn] = counts(cut)
    const p = plane([0, 1], [0, 1], {
      x: 'ложные срабатывания / 7',
      y: 'найденные положительные / 5',
      square: true,
    })
    const roc = [1, ...scores].map((t) => {
      const [a, , b] = counts(t)
      return [b / 7, a / 5]
    })
    const ratio = (a, b) => (b ? fmt(a / b) : '—')
    return (
      duo(
        caption(
          'Кривая ошибок (ROC curve)',
          p.graph(
            `Доля ложных срабатываний ${fp}/7, полнота ${tp}/5`,
            p.segment(0, 0, 1, 1, dim, 1.3, '4 4') +
              p.curve(roc) +
              roc.map((pt) => p.pt(...pt, blue, 4)).join('') +
              p.pt(fp / 7, tp / 5, orange, 8),
          ),
        ),
        caption(
          'confusion matrix',
          table(
            ['Истина', 'Ответ 1', 'Ответ 0'],
            [
              ['1', `TP · ${tp}`, `FN · ${fn}`],
              ['0', `FP · ${fp}`, `TN · ${tn}`],
            ],
          ) +
            slide(0, 'Порог ≥', cut, 0, 1, 0.01) +
            table(
              ['Метрика', 'Доля', 'Итог'],
              [
                ['Доля верных', `${tp + tn}/12`, ratio(tp + tn, 12)],
                ['Точность', `${tp}/${tp + fp}`, ratio(tp, tp + fp)],
                ['Полнота', `${tp}/5`, ratio(tp, 5)],
                ['F1', `${2 * tp}/${2 * tp + fp + fn}`, ratio(2 * tp, 2 * tp + fp + fn)],
              ],
            ),
        ),
      ) +
      `<div class="at-samples">${scores.map((s, j) => `<div class="${s >= cut === !!truth[j] ? '' : 'at-fail'}"><small>${fmt(s)}</small><b>${truth[j]} → ${+(s >= cut)}</b></div>`).join('')}</div>` +
      note(
        '12 учебных наблюдений в порядке убывания оценки. Внизу истина → ответ, оранжевым выделены ошибки. Прочерк означает нулевой знаменатель.',
      )
    )
  }
  function distribution([last]) {
    const data = [2, 2, 3, 3, 3, 4, 4, 4, 4, 5, 5, 6, last]
    const counts = numbers(17).map((x) => data.filter((v) => v === x).length)
    const p = plane([0, 17], [0, 6], {
      x: 'значение',
      y: 'число наблюдений',
      ticksX: [0, 2, 4, 6, 8, 10, 12, 14, 16],
      ticksY: [0, 1, 2, 3, 4, 5, 6],
    })
    const sorted = data.slice().sort((x, y) => x - y),
      u = mean(data),
      median = sorted[6],
      s = total(data.map((x) => (x - u) ** 2)) / 12
    return (
      duo(
        caption(
          'Гистограмма (histogram)',
          p.graph(
            'Частоты ' + print(counts),
            counts.map((v, j) => box(p.X(j) - 7, p.Y(v), 14, p.Y(0) - p.Y(v), blue, 0.75)).join('') +
              p.segment(u, 0, u, 6, orange, 3) +
              p.segment(median, 0, median, 6, green, 2, '5 4'),
          ) + legend([orange, 'среднее'], [green, 'медиана']),
        ),
        caption(
          '13 измерений · меняется одно',
          slide(0, 'Последнее', last, 0, 16) +
            table(
              ['Показатель', 'Значение'],
              [
                ['Сумма', total(data)],
                ['Среднее', u],
                ['Медиана', median],
                ['Квантиль 75 %', sorted[9]],
                ['Дисперсия', s],
                ['Станд. отклонение', sqrt(s)],
              ],
            ),
        ),
      ) +
      equation(`По порядку   ${sorted.join('   ')}`) +
      note(
        'Дисперсия с делением на 12. Квантиль берём без интерполяции. Перемести одно наблюдение в правый хвост.',
      )
    )
  }
  function clusters([step]) {
    const points = [
      [0, 0],
      [0, 1],
      [10, 10],
      [10, 11],
      [1, 3],
      [2, 4],
      [4, 2],
      [5, 4],
      [6, 7],
      [7, 10],
      [8, 6],
      [9, 9],
    ]
    const d = (p, q) => (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2
    let centers = [
      [0, 0],
      [0, 1],
    ]
    const history = []
    let plot = ''
    for (let s = 0; s <= step; s++) {
      const ids = points.map((q) => +(d(q, centers[0]) > d(q, centers[1])))
      const groups = centers.map((_, j) => points.filter((p, k) => ids[k] === j))
      const sq = total(points.map((q, j) => d(q, centers[ids[j]])))
      const p = plane([-1, 12], [-1, 12], {
        square: true,
        ticksX: [0, 2, 4, 6, 8, 10, 12],
        ticksY: [0, 2, 4, 6, 8, 10, 12],
      })
      const colors = [blue, green]
      plot = p.graph(
        'Центры ' + print(centers) + ' группы ' + print(ids),
        points.map((q, j) => p.segment(...q, ...centers[ids[j]], colors[ids[j]], 1.35, '3 2')).join('') +
          points.map((q, j) => p.pt(...q, colors[ids[j]], 6)).join('') +
          centers
            .map(
              ([x, y]) =>
                line(p.X(x) - 8, p.Y(y), p.X(x) + 8, p.Y(y), orange, 4) +
                line(p.X(x), p.Y(y) - 8, p.X(x), p.Y(y) + 8, orange, 4),
            )
            .join(''),
      )
      history.push([s, groups[0].length, groups[1].length, sq])
      if (s < step) centers = groups.map((g) => [mean(g.map((v) => v[0])), mean(g.map((v) => v[1]))])
    }
    return (
      duo(
        caption('Точка → ближайший центр', plot + legend([blue, 'A'], [green, 'Б'], [orange, 'центр'])),
        caption(
          'Сумма квадратов расстояний',
          slide(0, 'Пересчёты', step, 0, 5) +
            table(['Шаг', 'A', 'Б', 'Сумма'], history, step) +
            equation(`A = ${print(centers[0])}   Б = ${print(centers[1])}`),
        ),
      ) +
      note(
        'К четырём точкам из 104 добавлены восемь учебных. На каждом шаге центр переходит в среднее своей группы.',
      )
    )
  }
  function cache([step, window]) {
    const n = 10
    const state = matrix(n, n, (r, c) => (c > r || r >= step ? null : r - c >= window ? -1 : c === r ? 1 : 0.4))
    const old = state.map((row) => row.filter((v) => v === 0.4).length)
    return (
      duo(
        caption(
          'Шаг ↓  ·  позиция в памяти →',
          map(state, {
            title: 'Ключи и значения',
            ...axis(n),
            show: (v) => (v === 1 ? '+' : v < 0 ? '−' : '↺'),
            aria: (v) => (v === 1 ? 'новая пара' : v < 0 ? 'вне окна' : 'повторное чтение'),
          }) + legend([blue, 'новая пара'], ['#b2c2e8', 'повторное чтение'], [orange, 'вне окна']),
        ),
        caption(
          'Пары ключей и значений (KV cache)',
          slide(0, 'Шагов', step, 1, n) +
            slide(1, 'Размер окна', window, 1, n) +
            bars(['Заново', 'С cache'], [total(old) + step, step], 1) +
            equation(`Сейчас в окне ${min(step, window)}   ·   повторных чтений ${total(old)}`),
        ),
      ) +
      note(
        'Считаем построения пар K/V в одной голове. Для сравнения каждый раз заново строим пары из тех же входных строк окна. Это число операций, не замер времени.',
      )
    )
  }

  function dictionaryStep([weight, rate]) {
    const predict = (w) => 2.5 * w
    const loss = (w) => (predict(w) - 1.5) ** 2 / 2
    const gradient = (predict(weight) - 1.5) * 2.5
    const next = weight - rate * gradient
    const p = plane([-0.5, 1.7], [0, 4], { x: 'первый вес', y: 'MSE', ticksX: [0, 0.6, 1, 1.5] })
    return (
      slide(0, 'Первый вес строки словаря', weight, 0.2, 1, 0.05) +
      slide(1, 'Шаг обучения', rate, 0, 0.5, 0.01) +
      duo(
        caption('Один шаг по кривой ошибки',
          p.graph('Минимум при весе 0.6', p.curve(span(-0.5, 1.7, 100).map(w => [w, loss(w)])) +
            p.segment(weight, loss(weight), next, loss(next), dim, 1.5, '4 3') +
            p.pt(weight, loss(weight), orange, 7) + p.pt(next, loss(next), green, 4)) +
          legend([orange, 'до'], [green, 'после'])),
        caption('Код 2.5 и цель [1.5, 2]',
          table(['Шаг', 'Вес', 'Выход 1', 'MSE'], [weight, next].map((w, j) => [j, w, predict(w), fmt(loss(w), 6)])) +
          equation(`Градиент = (${fmt(predict(weight))} − 1.5) × 2.5 = ${fmt(gradient)}`)),
      ) +
      note('Вторая координата уже равна 2. Меняется только первая. При начальном весе 0.4 сравни шаги 0.16, 0.32 и 0.4: попасть в минимум, перескочить на такое же расстояние и увеличить ошибку.')
    )
  }
  function superposed([first, second, third]) {
    const state = [first + 0.6 * third, second + 0.8 * third]
    const readout = dot(state, [0.6, 0.8])
    return (
      slide(0, 'Первый сигнал', first, -1, 1, 0.1) +
      slide(1, 'Второй сигнал', second, -1, 1, 0.1) +
      slide(2, 'Третий сигнал', third, 0, 1, 0.1) +
      duo(
        caption('Записано по трём направлениям', bars(['Первый', 'Второй', 'Третий'], [first, second, third], 2)),
        caption('Читаем из двух координат', bars(['Первый', 'Второй', 'Третий'], [...state, readout], 2)),
      ) +
      equation(`Состояние ${print(state)}. Третий отклик = 0.6 × (${fmt(state[0])}) + 0.8 × (${fmt(state[1])}) = ${fmt(readout)}`) +
      note(`Помеха в третьем отклике: ${fmt(readout - third)}. Сравни сигналы [0, 0, 1] и [0.6, 0.8, 0]. Из состояния [0.6, 0.8] нельзя узнать, какой набор его создал.`)
    )
  }
  function steering([shift]) {
    const offset = shift / sqrt(2)
    const states = [[1, 2], [1 + shift, 2], [1 + offset, 2 + offset]]
    const labels = ['Вход', 'Ось 1', 'Обе оси']
    return (
      slide(0, 'Сдвиг по первой оси', shift, -3, 3, 0.25) +
      duo(
        caption('Две добавки одинаковой длины',
          table(['Опыт', 'logit 1', 'logit 2', 'Разрыв'], states.map(([a, b], i) => [labels[i], a, b, a - b]))),
        caption('Вероятность первого ответа, %',
          bars(labels, states.map(row => 100 * stable(row)[0]), 1, '%', 100)),
      ) +
      note(`Контрольная добавка [${fmt(offset)}, ${fmt(offset)}] сдвигает обе оценки поровну. Их разность остаётся −1. Сдвинь только первую на 1 для ничьей или на 2 для смены лидера.`)
    )
  }
  function prefixBlocks([size, divergence]) {
    const cached = [1, 2, 3, 4, 5]
    const request = cached.map((id, i) => i === divergence ? 8 : id)
    const [, blocks, remaining] = reusedPrefix(cached, request, size)
    const reused = request.length - remaining
    return (
      slide(0, 'Позиций в блоке', size, 1, 5) +
      slide(1, 'Длина общего начала', divergence, 0, 5) +
      duo(
        caption('Сравниваем ID слева направо',
          table(['№', 'Блок', 'Было', 'Запрос', 'KV'], request.map((id, i) =>
            [i, floor(i / size), cached[i], id, i < reused ? 'готово' : 'считаем']), divergence < 5 ? divergence : -1)),
        caption('Позиции второго запроса',
          bars(['Готовы', 'Считаем'], [reused, 5 - reused], 0, '', 5) +
          equation(`Полных блоков: ${blocks}. Из кэша: ${reused}.`)),
      ) +
      note((divergence > reused ? 'Последний совпавший участок короче блока. В этой модели его считаем заново. ' : '') +
        (divergence < 4 ? 'Даже если ID после расхождения совпадают, их контекст уже другой.' :
          'Для повторного использования нужны одинаковые веса, позиции и настройки модели. Считаем только построение K/V.'))
    )
  }
  function batching([first, second, third]) {
    const lengths = [first, second, third]
    function schedule(dynamic) {
      const { start, ticks, rows, idle } = batchSchedule(lengths, dynamic)
      return caption(`${dynamic ? 'Замена между шагами' : 'Фиксированная группа'} · тактов: ${ticks}`,
        table(['Такт', 'Место 1', 'Место 2'], rows, start) +
        bars(['Занято', 'Простой'], [total(lengths), idle], 0, '', 2 * (max(first, second) + third)))
    }
    return (
      lengths.map((n, i) => slide(i, `Длина ${'АБВ'[i]}`, n, 1, 5)).join('') +
      duo(schedule(false), schedule(true)) +
      note('Буква — один выпущенный токен. Точка — свободное место. В занимает освободившееся место до конца ответа. Подготовку запроса не учитываем. ' +
        `Сэкономлено тактов: ${min(abs(first - second), third)}. Если А и Б закончат одновременно, занять место раньше не получится.`)
    )
  }
  function servingTimes([count, delay]) {
    const first = [120, 150, 200, 2000].slice(0, count)
    const second = [300, 600, 900, 1200, 1500, 2000].map((t) => delay + t)
    const [, gaps, tpot] = tokenTiming(0, first)
    const elapsed = max(first.at(-1), second.at(-1))
    const tokens = first.length + second.length
    return (
      slide(0, 'Длина ответа А', count, 1, 4) +
      slide(1, 'Приход Б, мс', delay, 0, 2000, 250) +
      duo(
        caption('Время событий от старта А, мс',
          table(['Событие', 'А', 'Б'], [['Приход', 0, delay], ...second.map((t, i) => [i + 1, first[i] ?? '—', t])]) +
          equation(`Б: TTFT = ${second[0]} − ${delay} = ${second[0] - delay} мс`)),
        caption('Ожидание пользователя А, мс',
          bars(['TTFT', ...gaps.map((_, i) => `ITL ${i + 1}`)], [first[0], ...gaps]) +
            equation(gaps.length ? `TPOT = ${total(gaps)} / ${gaps.length} = ${fmt(tpot)} мс` : 'TPOT не определено: нет интервалов.')),
      ) +
      equation(`Сервер: ${tokens} токенов за ${elapsed / 1000} с = ${fmt(1000 * tokens / elapsed)} токенов/с`) +
      note('Увеличь задержку прихода Б. Интервалы внутри каждого ответа сохраняются, но общее время от первого запроса до последней выдачи растёт. Сравни скорость сервера с ожиданием одного пользователя.')
    )
  }
  // Each lesson has a second viewing scale. Named studies use their own
  // datasets. The others derive a response curve or two aligned runs from
  // the exact domain and intermediate states of the existing experiment.
  function noiseRecovery([share, error]) {
    const signal = sqrt(share), noise = sqrt(1 - share)
    const mixture = 2 * signal - noise
    const estimate = -1 + error
    const remaining = mixture - noise * estimate
    const plot = plane([0, 1], [-1, 2], { x: 'Доля сигнала', y: 'Смесь', ticksY: [-1, 0, 1, 2] })
    return (
      slide(0, 'Доля дисперсии сигнала', share, 0, 1, 0.01) +
      plot.graph('Прямая смесь сигнала 2 и шума −1 при разных долях сигнала',
        plot.curve(span(0, 1, 100).map(a => [a, 2 * sqrt(a) - sqrt(1 - a)])) +
        plot.pt(share, mixture, orange)) +
      slide(1, 'Ошибка прогноза шума', error, -0.5, 0.5, 0.05) +
      table(['Этап', 'Значение'], [
        ['Сигнал 2 после умножения', 2 * signal],
        ['Шум −1 после умножения', -noise],
        ['Смесь', mixture],
        ['Прогноз шума до умножения', estimate],
        ['Остаток после вычитания', remaining],
        ['Оценка сигнала', share ? remaining / signal : 'не определена'],
      ]) +
      (share
        ? equation(`Ошибка сигнала = ${fmt(remaining / signal - 2)}`) +
          note('Поставь ошибку шума +0,2 и уменьши долю сигнала с 0,64 до 0,04. Остаток приходится делить на всё меньшее число. Завышенный прогноз шума занижает оценку сигнала.')
        : note('В смеси остался только шум. Даже если вычесть его точно, получим ноль для любого исходного сигнала. Делить на ноль нельзя.'))
    )
  }
  function qTrace([passes, discount]) {
    const right = zeros(4)
    const rows = [right.slice()]
    for (let pass = 1; pass <= passes; pass++) {
      for (let cell = 0; cell < 4; cell++) {
        const target = cell === 3 ? 1 : -0.01 + discount * max(0, right[cell + 1])
        right[cell] += 0.2 * (target - right[cell])
      }
      rows.push(right.slice())
    }
    return (
      slide(0, 'Проходы от клетки 0 до цели 4', passes, 1, 6) +
      slide(1, 'Вес будущих наград', discount, 0, 1, 0.05) +
      note('В каждой строке — оценки движения вправо после целого прохода. Как в Rust, шаг обучения 0,2. Влево не ходим, поэтому оценка этого действия остаётся нулевой и участвует в выборе максимума.') +
      caption('Строка — проход, столбец — клетка', map(rows, {
        title: 'Оценка движения вправо', rows: numbers(rows.length), cols: numbers(4),
        show: value => String(+value.toFixed(4)).replace('-', '−'), focus: i => i === passes,
      })) +
      note(discount === 0
        ? 'При нулевом весе будущего каждый шаг видит только собственную награду. Финальная единица влияет лишь на последний столбец.'
        : 'Читай слева направо. Когда обновляем клетку 2, клетка 3 ещё хранит оценку предыдущего прохода. Поэтому на первом проходе награда достигает только клетки 3.')
    )
  }
  function ppoClip([probability, sign]) {
    const advantage = sign ? -1 : 1
    const ratio = 2 * probability
    const raw = r => r * advantage
    const clipped = r => max(0.8, min(1.2, r)) * advantage
    const objective = r => min(raw(r), clipped(r))
    const plot = plane([0, 2], sign ? [-2, 0] : [0, 2], {
      x: 'Отношение вероятностей', y: 'Цель PPO', ticksX: [0, 0.8, 1.2, 2],
    })
    return (
      options(1, ['Преимущество +1', 'Преимущество −1'], sign) +
      slide(0, 'Новая вероятность при старой 0,5', probability, 0, 1, 0.05) +
      plot.graph('Пунктир — цель без ограничения. Сплошная линия — минимум двух ветвей.',
        plot.curve([[0, 0], [2, raw(2)]], dim, 2, '5 4') +
        plot.curve([0, 0.8, 1.2, 2].map(r => [r, objective(r)]), blue) +
        plot.pt(ratio, objective(ratio), orange)) +
      equation(`r = ${fmt(probability)} ÷ 0.5 = ${fmt(ratio)}`) +
      equation(`min(${fmt(raw(ratio))}, ${fmt(clipped(ratio))}) = ${fmt(objective(ratio))}`) +
      note('Пунктир продолжает цель без ограничения. Сплошная линия показывает минимум после умножения на преимущество. ' +
        (sign ? 'Для плохого действия перестаём поощрять снижение вероятности ниже 0,4. Рост всё ещё штрафуется.'
          : 'Для хорошего действия перестаём поощрять рост вероятности выше 0,6. Снижение всё ещё штрафуется.'))
    )
  }
  const studies = new Map()
  function study(ids, title, defaults, draw) {
    for (const id of ids) {
      if (studies.has(id)) throw Error('Повтор опыта ' + id)
      studies.set(id, { title, defaults, draw })
    }
  }
  study([1, 6, 7, 155, 164], 'dot product и направление', [2], vectors)
  study([209, 211], 'Как ошибка шума меняет восстановленный сигнал', [0.64, 0.2], noiseRecovery)
  study([220], 'Когда клетка узнаёт о награде?', [2, 0.95], qTrace)
  study([254], 'PPO-Clip: с какой стороны появляется плато?', [0.7, 0], ppoClip)
  study([8, 9], 'Где окажется число в таблице 8 × 8?', [19, 1], transpose)
  study([10, 11, 13, 121, 124, 316], 'Из 64 ячеек в одну сумму', [19, 0], products)
  study([17, 19, 20, 21, 24, 125], 'Траектория спуска по двум координатам', [3, 0.1], descent)
  study([30, 31, 32, 33, 36, 88, 221, 236], 'Одна точка в хвосте распределения', [12], distribution)
  study([50, 51, 52, 54, 55, 903], 'Как прямая приближается к точкам', [1], lineTraining)
  study([61, 62, 63, 64, 65, 66, 67, 68, 70, 902], 'Один порог меняет четыре счётчика', [0.5], metrics)
  study([100, 101, 102, 103, 104], 'Как перемещаются центры групп', [1], clusters)
  study(
    [106],
    'Ковариация и корреляция',
    [0, 4],
    ([k, sel]) =>
      correlation([k]) +
      `<div class="at-divider">Матрица корреляций · ещё 9 наблюдений</div>` +
      corrMatrix([sel], 1),
  )
  study([105], 'Карта корреляций (correlation matrix)', [4], corrMatrix)
  study([132, 136, 137, 246], 'Какой фрагмент попал в фильтр?', [0, 0, 1, 0], convolution)
  study([133, 135], 'Движение окна по изображению', [4, 3, 2, 0], convolution)
  study([134], 'Окно на границе изображения', [0, 1, 1, 1], convolution)
  study([167, 168, 169, 170, 173, 191, 253], 'attention map', [17, 0, 1, 1], attention)
  study([180, 182], 'Двустороннее чтение позиций', [17, 1, 1, 1], attention)
  study([171, 186, 192, 193, 300, 341], 'От восьми оценок к распределению', [1, 0, 8], probabilities)
  study([324], 'Отбор перед нормировкой', [1, 0, 3], probabilities)
  study([301], 'Меняет ли порядок операций выбор токена?', [0, 1, 0.8, 0.75], nucleus)
  study([176, 178, 322], 'Как меняется строка признаков', [10, 0, 1, 0], norm)
  study([249], 'BatchNorm: влияет ли соседний пример?', [10, 0, 0], batchNorm)
  study([194, 197], 'Масштаб строки до и после деления', [10, 0, 1, 1], norm)
  study([199], 'Что уже было вычислено?', [7, 10], cache)
  study([276], 'Как шаг обучения меняет реконструкцию?', [0.4, 0.08], dictionaryStep)
  study([348], 'Может ли выключенный признак дать сильный отклик?', [1, 1, 0], superposed)
  study([350], 'Что важнее: длина или направление сдвига?', [2], steering)
  study([332], 'Сколько полных блоков совпало?', [2, 3], prefixBlocks)
  study([333], 'Когда освободится место для В?', [1, 3, 2], batching)
  study([334], 'Сколько ждёт пользователь?', [3, 0], servingTimes)
  study([319], 'Как перекрытие запросов меняет скорость сервера?', [4, 0], servingTimes)
  study([255], 'Как сдвигается окно?', [8, 4], cache)

  function pca([angle, mode]) {
    const a = (angle * PI) / 180,
      unit = [cos(a), sin(a)]
    const input = mode
      ? [
          [3, 1],
          [1, 1],
          [1, 2],
          [0, 2],
          [2, 1],
          [-3, -1],
          [-1, -1],
          [-1, -2],
          [0, -2],
          [-2, -1],
        ]
      : [
          [-2, 0],
          [-1, 0],
          [1, 0],
          [2, 0],
        ]
    const projections = input.map((q) => dot(q, unit))
    const p = plane([-4, 4], [-4, 4], { square: true })
    const projected = projections.map((v) => unit.map((t) => t * v))
    const limit = 4 / max(...unit.map(abs))
    const score = (t) => total(input.map((v) => dot(v, [cos(t), sin(t)]) ** 2))
    const energy = total(input.map((v) => dot(v, v)))
    const q = plane([0, 180], [0, energy], { x: 'поворот оси, °', y: 'сумма квадратов проекций' })
    return (
      options(1, ['4 точки из 107', 'Наклонное облако'], mode) +
      duo(
        caption(
          'Проекция на повёрнутую ось',
          p.graph(
            'Точки ' + print(input) + ', проекции ' + print(projected),
            p.curve(
              [-limit, limit].map((r) => unit.map((v) => r * v)),
              green,
            ) +
              input
                .map(
                  (v, j) =>
                    p.segment(...v, ...projected[j], dim, 1.3, '4 3') +
                    p.pt(...v, blue, 6) +
                    p.pt(...projected[j], orange, 4),
                )
                .join(''),
          ) + legend([blue, 'наблюдение'], [orange, 'проекция']),
        ),
        caption(
          'Сколько разброса осталось?',
          q.graph(
            'При ' + angle + '° сумма квадратов ' + fmt(score(a)),
            q.curve(numbers(181).map((t) => [t, score((t * PI) / 180)])) + q.pt(angle, score(a), orange, 7),
          ) +
            slide(0, 'Угол, °', angle, 0, 180, 5) +
            equation(`${fmt(score(a))} из ${energy}  ·  ${fmt((100 * score(a)) / energy, 1)} %`),
        ),
      ) +
      note(
        'Начало координат совпадает со средним. Поверни ось до вершины графика. Это направление первой главной компоненты (principal component).',
      )
    )
  }
  function rotary([q, k, rate]) {
    const v = (j) => [cos(j * rate), sin(j * rate)]
    const p = plane([-1.25, 1.25], [-1.25, 1.25], { square: true, ticksX: [-1, 0, 1], ticksY: [-1, 0, 1] })
    const a = v(q),
      b = v(k),
      scores = numbers(16).map((i) => dot(a, v(i)))
    const arrows = [
      [a, blue],
      [b, orange],
    ]
      .map(([pair, c], j) => p.segment(0, 0, ...pair, c, 3) + p.pt(...pair, c, j ? 5 : 9))
      .join('')
    const t = plane([0, 15], [-1.1, 1.1], {
      x: 'позиция ключа',
      y: 'Q · K',
      ticksX: [0, 3, 6, 9, 12, 15],
      ticksY: [-1, -0.5, 0, 0.5, 1],
    })
    return (
      duo(
        caption(
          'Вращение пары координат',
          p.graph(
            'Q ' + print(a) + ' K ' + print(b),
            `<circle cx="${p.X(0)}" cy="${p.Y(0)}" r="${p.X(1) - p.X(0)}" fill="none" stroke="${dim}" stroke-dasharray="3 4"/>` +
              arrows,
          ) + legend([blue, 'запрос Q'], [orange, 'ключ K']),
        ),
        caption(
          'Совпадение на 16 позициях',
          t.graph(
            'Оценки ' + print(scores),
            t.curve(scores.map((v, j) => [j, v])) +
              scores.map((v, j) => t.pt(j, v, j === k ? orange : blue, j === k ? 7 : 4)).join(''),
          ) + equation(`cos((${q} − ${k}) × ${rate}) = ${fmt(dot(a, b))}`),
        ),
      ) +
      duo(slide(0, 'Позиция Q', q, 0, 15), slide(1, 'Позиция K', k, 0, 15)) +
      slide(2, 'Радиан за позицию', rate, 0.1, 0.6, 0.1) +
      note(
        'Обе пары начинаются с [1, 0]. В 195 угол на позицию равен 0.2 радиана. Сдвинь обе позиции одинаково и сравни оценку.',
      )
    )
  }
  function activation([w, b, x, fn]) {
    const f = (z) => [max(0, z), 1 / (1 + exp(-z)), Math.tanh(z), z / (1 + exp(-z))][fn]
    const names = ['ReLU', 'sigmoid', 'tanh', 'SiLU']
    const u = (t) => w * t + b
    const values = span(-4, 4, 120).map((t) => [t, f(u(t))])
    const level = max(1, ...values.map((v) => abs(v[1])))
    const p = plane([-4, 4], fn === 1 ? [0, 1] : fn === 2 ? [-1, 1] : [-1, level + 1], {
      x: 'вход x',
      y: names[fn] + '(w · x + b)',
    })
    return (
      options(3, names, fn) +
      duo(
        caption(
          'Отклик одного нейрона',
          p.graph(
            `${names[fn]}, вход ${x} выход ${fmt(f(u(x)))}`,
            p.curve(values) + p.segment(x, 0, x, f(u(x)), orange, 2, '4 3') + p.pt(x, f(u(x)), orange, 7),
          ) + slide(2, 'Вход x', x, -4, 4, 0.25),
        ),
        caption(
          'До и после нелинейности',
          duo(slide(0, 'Вес w', w, -2, 2, 0.5), slide(1, 'Сдвиг b', b, -2, 2, 0.5)) +
            table(
              ['Вход', 'w · x + b', 'Выход'],
              [-4, -2, 0, 2, 4].map((t) => [t, u(t), f(u(t))]),
            ) +
            equation(`x = ${x}   →   ${fmt(u(x))}   →   ${fmt(f(u(x)))}`),
        ),
      )
    )
  }
  function quantize([mode, outlier]) {
    const bits = [3, 4, 8][mode],
      lim = 2 ** (bits - 1) - 1
    const weights = [-1, -0.5, 0, 0.25, 1, outlier]
    const scale = max(...weights.map(abs)) / lim
    const code = (v) => Math.sign(v) * round(abs(v / scale))
    const restored = (v) => code(v) * scale
    const limit = max(1.2, 1.12 * abs(restored(1)))
    const p = plane([-1, 1], [-limit, limit], {
      x: 'вес до округления',
      y: 'восстановленный вес',
      ticksY: [-1, -0.5, 0, 0.5, 1],
    })
    const points = span(-1, 1, 640).map((v) => [v, restored(v)])
    return (
      options(0, ['3 бита', '4 бита', 'INT8'], mode) +
      duo(
        caption(
          'Ступени округления',
          p.graph(
            `Коды ${print(weights.map(code))}. Шаг ${fmt(scale)}`,
            p.segment(-1, -1, 1, 1, dim, 1.5, '5 4') +
              p.curve(points, blue, 2) +
              weights
                .slice(0, 5)
                .map((v) => p.pt(v, restored(v), orange))
                .join(''),
          ) + legend([dim, 'без округления'], [blue, 'сжатие'], [orange, 'веса из 203']),
        ),
        caption(
          'Один масштаб на все веса',
          slide(1, 'Шестой вес', outlier, 0, 100, 0.25) +
            table(
              ['Вес', 'Код', 'Назад', 'Ошибка'],
              weights.map((v) => [v, code(v), restored(v), restored(v) - v]),
            ) +
            equation(`Шаг = ${fmt(max(...weights.map(abs)))} / ${lim} = ${fmt(scale, 5)}`),
        ),
      ) +
      note(
        `Умножаем вес 0.25 на 4, остальные входы нулевые. Точный выход 1, после округления ${fmt(4 * restored(0.25), 5)}. Попробуй INT8 и шестой вес 100: он не участвует в сумме, но задаёт шаг для всех весов. На графике виден участок от −1 до 1.`,
      )
    )
  }
  function importanceLoss([amplitude, linked]) {
    const inputs = [[amplitude, -1], [-amplitude, linked ? 1 : -1]]
    const rows = [[0, 1], [0.5, 0]].map(([a, b], i) => {
      const error = [0.4 - a, 0.6 - b]
      const estimate = (amplitude * error[0]) ** 2 + error[1] ** 2
      const losses = inputs.map((x) => dot(x, error) ** 2)
      return [i ? 'Б' : 'А', estimate, ...losses, mean(losses)]
    })
    const winner = (j) => rows[0][j] < rows[1][j] ? 'А' : 'Б'
    return (
      slide(0, 'Модуль первой координаты', amplitude, 1, 4) +
      options(1, ['Меняем один знак', 'Меняем оба знака'], linked) +
      note(`Точные веса [0.4, 0.6]. Код А даёт [0, 1], Б — [0.5, 0]. Входы ${print(inputs[0])} и ${print(inputs[1])}.`) +
      duo(
        caption('Оценка по квадратам и фактическая ошибка',
          bars(['А: оценка', 'А: MSE', 'Б: оценка', 'Б: MSE'], rows.flatMap((r) => [r[1], r[4]]))),
        caption('Квадраты ошибок на двух входах',
          table(['Код', 'Оценка', '№1', '№2', 'MSE'], rows) +
          equation(`По важности: ${winner(1)}. По MSE: ${winner(4)}.`)),
      ) +
      note(linked
        ? 'При смене обоих знаков меняется знак всей ошибки. Её квадрат тот же. Оценка по отдельным координатам не учитывает, как ошибки усиливают друг друга или компенсируются. Попробуй модуль 1.'
        : 'При смене одного знака перекрёстные слагаемые в квадратах ошибок взаимно уничтожаются. Поэтому сумма квадратов ошибок весов с важностями совпадает со средней ошибкой выхода.')
    )
  }
  function nf4([index, hundredths]) {
    // Уровни из l347, а не равномерная сетка INT4.
    const levels = [-1, -0.696193, -0.525073, -0.394917, -0.284441, -0.184773, -0.09105, 0,
      0.07958, 0.16093, 0.246112, 0.337915, 0.44071, 0.562617, 0.722957, 1]
    const scale = hundredths / 100, code = round(hundredths / 10), restored = code / 10
    const level = levels[index]
    const p = plane([0, 15], [-1, 1], { x: 'индекс NF4', y: 'уровень', ticksX: [0, 3, 7, 11, 15] })
    return (
      slide(0, 'Индекс NF4', index, 0, 15) +
      slide(1, 'Масштаб в сотых', hundredths, 100, 210) +
      duo(
        caption('16 уровней с разными интервалами',
          p.graph(`Индекс ${index}, уровень ${level}`, levels.map((v, i) =>
            p.pt(i, v, i === index ? orange : blue, i === index ? 7 : 4)).join(''))),
        caption('Округляем только масштаб',
          equation(`${scale} → код ${code} → ${restored}`) +
          table(['Масштаб', 'Уровень', 'Вес'], [scale, restored].map((s) => [s, level, s * level])) +
          equation(`Изменение веса = ${fmt((restored - scale) * level, 6)}`)),
      ) +
      note('Сравни индексы 7 и 15. Нулевой уровень нечувствителен к ошибке масштаба, а на уровне 1 она полностью переходит в вес. Шаг 0.1 для самого масштаба — учебный пример.')
    )
  }
  function rankUpdate([r, sel]) {
    const left = matrix(8, r, (i, k) => ((i + 2 * k) % 5) - 2)
    const right = matrix(r, 8, (k, j) => ((k * 3 + 2 * j + 3) % 5) - 2)
    const prod = multiply(left, right),
      i = floor(sel / 8),
      j = sel % 8
    return (
      slide(0, 'Внутренний размер', r, 1, 4) +
      `<div class="at-ops at-lowrank">${caption(`B · 8 × ${r}`, map(left, { title: 'B', focus: (h) => h === i }))}<b>×</b>${caption(`A · ${r} × 8`, map(right, { title: 'A', focus: (_, k) => k === j }))}<b>=</b>${caption('ΔW · выбери клетку', map(prod, { title: 'Добавка к весам', selected: sel, slot: 1 }))}</div>` +
      equation(
        `ΔW[${i}, ${j}] = ${left[i].map((v, h) => `${fmt(v)} × (${fmt(right[h][j])})`).join(' + ')} = ${fmt(prod[i][j])}`,
      ) +
      bars(['B и A', 'ΔW'], [16 * r, 64], 0, '', 64) +
      note(
        'Храним два узких массива. Их произведение прибавляется к замороженным весам. Показано число параметров поправки, масштаб равен 1.',
      )
    )
  }
  function routing([count, chosen]) {
    const m = matrix(10, 6, (r, c) => ((3 * r + 5 * c + r * c + 2) % 13) - 6)
    const scores = m.map((row) => stable(row))
    const rank = scores.map((row) =>
      numbers(6)
        .sort((a, b) => row[b] - row[a])
        .slice(0, count),
    )
    const slots = numbers(6).map((j) => rank.filter((a) => a.includes(j)).length)
    const i = floor(chosen / 6),
      j = chosen % 6
    const weights = rank[i].map((h) => scores[i][h])
    return (
      duo(
        caption(
          'token ↓  ·  эксперт →',
          map(m, {
            title: 'Оценка эксперта',
            rows: numbers(10),
            cols: numbers(6),
            focus: (a, b) => rank[a].includes(b),
            selected: chosen,
            slot: 1,
          }) + legend([orange, 'отрицательная оценка'], [green, 'выбран']),
        ),
        caption(
          'Назначения по экспертам',
          slide(0, 'Экспертов на token', count, 1, 4) +
            bars(
              numbers(6).map((v) => 'E' + v),
              slots,
              j,
              '',
              10,
            ) +
            equation(`10 × ${count} = ${total(slots)} назначений`) +
            table(
              ['token ' + i, 'Оценка', 'Доля'],
              rank[i].map((h) => ['E' + h, m[i][h], scores[i][h] / total(weights)]),
            ),
        ),
      ) +
      note(
        'Учебный маршрутизатор (router). Берём лучшие оценки и применяем softmax внутри выбранного набора. Общие эксперты опущены.',
      )
    )
  }
  study([107, 108, 109], 'Как ось меняет разброс проекций', [45, 0], pca)
  study([195, 256, 298], 'Относительная позиция и поворот', [3, 8, 0.2], rotary)
  study([113], 'Кривая отклика', [1, 0, 1, 2], activation)
  study([115, 116, 117, 177, 245], 'Кривая отклика', [1, 0, 1, 0], activation)
  study([56, 58, 60, 144, 336], 'Кривая отклика', [1, 0, 1, 1], activation)
  study([198], 'Кривая отклика', [1, 0, 1, 3], activation)
  study([203], 'Как общая шкала меняет ошибку', [2, 0], quantize)
  study([279], 'Когда важность координат предсказывает ошибку выхода?', [3, 0], importanceLoss)
  study([347], 'Как сжатие масштаба меняет веса NF4?', [15, 104], nf4)
  study([202, 346], 'Низкоранговая поправка (LoRA)', [2, 19], rankUpdate)
  study([200, 261, 294, 295, 318, 323, 344], 'Нагрузка на экспертов', [2, 12], routing)

  function dependencies([layer]) {
    const { n_layers, engram_layer_ids } = inventory.architecture
    const sources = numbers(n_layers).map((i) => labs[264].run(i)[0])
    const [kv, ix, mode] = sources[layer]
    const X = (j) => 46 + 8 * j,
      Y = (i) => 26 + 8 * i
    const plot = svg(
      395,
      378,
      'Столбцы источников слоёв 0–39. ' + sources.map(([v, j], i) => `Слой ${i} KV ${v} адреса ${j}`).join('. '),
      numbers(n_layers)
        .map((r) => box(X(0), Y(r), 320, 8, r === layer ? '#ffdebc' : r % 2 ? '#f7f9fd' : '#edf1f8'))
        .join('') +
        [0, 2, 8, 14, 20, 24, 28, 32, 36]
          .map((j) => line(X(j) + 4, 22, X(j) + 4, Y(40), grid) + text(X(j) + 4, 16, j, dim, 'middle', 11))
          .join('') +
        numbers(10)
          .map((i) => text(35, Y(i * 4) + 7, i * 4, ink, 'end', 12))
          .join('') +
        sources
          .map(([v, j], r) => {
            if (typeof v !== 'number') return box(X(r), Y(r), 8, 8, dim)
            return v === j
              ? box(X(v), Y(r), 8, 7, green)
              : box(X(v), Y(r), 8, 7, blue) + box(X(j), Y(r), 8, 7, orange)
          })
          .join('') +
        `<rect x="45" y="${Y(layer) - 1}" width="322" height="10" stroke="${ink}" fill="none" stroke-width="1.5"/>` +
        text(204, 371, 'Источник памяти →', dim),
    )
    return duo(
      caption(
        'Читающий слой ↓  ·  источник →',
        plot + legend([green, 'оба'], [blue, 'KV'], [orange, 'адреса'], [dim, 'локально']),
      ),
      caption(
        `Слой ${layer} · ${mode}`,
        slide(0, 'Слой', layer, 0, 39) +
          table(
            ['Что использует', 'Откуда'],
            [
              ['Глобальные KV', kv],
              ['Индексы', ix],
              ['Сжатие', inventory.architecture.compress_ratios[layer] || '—'],
              ['Память Engram', engram_layer_ids.includes(layer) ? 'есть' : '—'],
            ],
          ) +
          `<div class="at-index">${sources.map(([v, j, m], i) => pick(0, i, i, i === layer, `Слой ${i}, ${m}`)).join('')}</div>` +
          note('Схема по architecture.json из 264. Выбери номер слоя и прочитай отмеченную строку слева.'),
      ),
    )
  }
  function embedding([sel]) {
    const names = ['∅', 'кот', 'пёс', 'тигр', 'дуб', 'сосна', 'клён', 'река', 'море', 'озеро']
    const vec = [
      [0, 0],
      [0.8, 0.2],
      [0.7, 0.3],
      [0.95, 0.05],
      [-0.7, 0.4],
      [-0.9, 0.45],
      [-0.8, 0.57],
      [0.1, -0.8],
      [0.35, -0.73],
      [0.2, -0.9],
    ].map((row, i) => [...row, [0, 0.1, 0.4, 0.2, 0.5, 0.1, 0.3, -0.2, -0.4, -0.3][i]])
    const p = plane([-1.15, 1.15], [-1.15, 1.15], {
      square: true,
      ticksX: [-1, -0.5, 0, 0.5, 1],
      ticksY: [-1, -0.5, 0, 0.5, 1],
    })
    const [x, y] = vec[sel]
    const graph = p.graph(
      `Точки по ID ${print(vec)}`,
      p.segment(0, 0, x, y, green, 2) +
        vec
          .map(
            ([a, b], i) =>
              p.pt(a, b, sel === i ? orange : blue, sel === i ? 8 : 5) + text(p.X(a), p.Y(b) - 9, i, ink),
          )
          .join(''),
    )
    return duo(
      caption(
        'Таблица векторов (embedding table)',
        table(
          ['ID', 'token', 'x', 'y', 'z'],
          vec.map((row, i) => [{ html: pick(0, i, i, sel === i, `ID ${i} · выбрать ${names[i]}`) }, names[i], ...row]),
          sel,
        ),
      ),
      caption(
        'Проекция на x и y · подписи = ID',
        graph +
          equation(`ID ${sel} → ${names[sel]} → ${print(vec[sel])}`) +
          note(
            'Первые три строки из 154. Названия и остальные векторы подобраны вручную. Номер выбирает строку, на плоскости показаны первые две координаты.',
          ),
      ),
    )
  }
  function bigram([sel, alpha]) {
    const words = ['я', 'учу', 'пишу', 'rust', 'код', 'тест']
    const transitions = [
      [0, 1, 3],
      [0, 2, 1],
      [1, 3, 2],
      [2, 4, 4],
      [2, 5, 2],
      [3, 4, 2],
      [4, 2, 1],
    ]
    const counts = matrix(6, 6, (r, c) => transitions.find(([i, j]) => i === r && j === c)?.[2] || 0)
    const r = floor(sel / 6),
      c = sel % 6
    const denom = total(counts[r]) + 6 * alpha
    const prob = counts[r].map((v) => (denom ? (v + alpha) / denom : 0))
    return (
      duo(
        caption(
          'Пары слов · выбери ячейку',
          map(counts, {
            title: 'Счётчики пар',
            rows: words,
            cols: words,
            selected: sel,
            slot: 0,
            focus: (i) => i === r,
          }),
        ),
        caption(
          'Что следует за «' + words[r] + '»?',
          bars(
            words,
            prob.map((v) => v * 100),
            c,
            '%',
            100,
          ) +
            slide(1, 'Добавка к счётчику', alpha, 0, 1) +
            equation(
              denom
                ? `«${words[c]}»   (${counts[r][c]} + ${alpha}) / ${denom} = ${fmt(prob[c])}`
                : 'Нет наблюдений · распределение не задано',
            ),
        ),
      ) +
      note(
        'К трём парам из 157 добавлены учебные переходы. По строкам текущее слово, по столбцам следующее. Добавка 1 даёт шанс и невиданным парам.',
      )
    )
  }
  function signal([t, lag]) {
    const data = [1, 2, 3, 4, 1, -1, 0, 3, -2, 2, 0, 1]
    const out = data.map((v, j) => v + 2 * (data[j - lag] ?? 0))
    const p = plane([0, 11], [-8, 12], { x: 'момент t', y: 'сигнал', ticksX: [0, 2, 4, 6, 8, 10] })
    return duo(
      caption(
        'Зависимость от прошлого',
        p.graph(
          'Вход ' + print(data) + ', выход ' + print(out),
          p.curve(data.map((v, i) => [i, v])) +
            p.curve(
              out.map((v, i) => [i, v]),
              green,
            ) +
            [t, t - lag]
              .filter((j) => j >= 0)
              .map((j) => p.segment(j, data[j], t, out[t], orange, 2, '4 3') + p.pt(j, data[j], orange, 6))
              .join('') +
            p.pt(t, out[t], green, 7),
        ) + legend([blue, 'вход'], [green, 'выход'], [orange, 'два чтения']),
      ),
      caption(
        'Два коэффициента · 1 и 2',
        slide(0, 'Момент t', t, 0, 11) +
          slide(1, 'Расстояние', lag, 1, 5) +
          equation(`y[${t}] = ${data[t]} + 2 × (${data[t - lag] ?? 0}) = ${out[t]}`) +
          note(
            'Начало сигнала из 142, затем восемь учебных чисел. За левым краем ноль. Справа от t нет ни одного чтения.',
          ),
      ),
    )
  }
  function patches([sel]) {
    const cells = matrix(9, 9, (i, j) => 9 * i + j + 1)
    const patches = matrix(9, 9, (q, n) => cells[floor(q / 3) * 3 + floor(n / 3)][3 * (q % 3) + (n % 3)])
    const id = floor(sel / 27) * 3 + floor((sel % 9) / 3)
    return (
      duo(
        caption(
          'Изображение · выбери пиксель',
          map(cells, {
            title: 'Пиксель',
            ...axis(9),
            slot: 0,
            selected: sel,
            focus: (r, c) => floor(r / 3) * 3 + floor(c / 3) === id,
          }),
        ),
        caption(
          '9 фрагментов (patches)',
          map(
            matrix(3, 3, (i, j) => 3 * i + j),
            { title: 'Номер фрагмента', selected: id },
          ) + equation(`Патч ${id} → ${print(patches[id])}`),
        ),
      ) +
      note('Увеличенный пример из 179. Читаем неперекрывающиеся квадраты 3 × 3 слева направо и сверху вниз.')
    )
  }
  study([258, 264], 'Карта памяти DeepSeek · 40 × 40', [25], dependencies)
  study([154, 156], 'Как ID выбирает вектор', [1], embedding)
  study([157, 158, 159, 161, 190], 'Какие переходы встречались чаще?', [1, 0], bigram)
  study([142, 143, 145], 'Каузальная свёртка (causal convolution)', [6, 2], signal)
  study([179, 262, 342], 'Как изображение превращается в последовательность?', [19], patches)

  // Group adjacent cells of a sampled decision field in one SVG path per colour.
  function raster(p, size, low, high, score) {
    const paths = new Map()
    const step = (high - low) / size,
      s = p.X(low + step) - p.X(low)
    for (let i = 0; i < size; i++)
      for (let j = 0; j < size; j++) {
        const x = low + j * step,
          y = low + i * step
        const color = heat(round(40 * (score(x + step / 2, y + step / 2) - 0.5)) / 20, 1)
        paths.set(color, (paths.get(color) || '') + `M${p.X(x).toFixed(2)},${p.Y(y).toFixed(2)}h${s}v-${s}h-${s}Z`)
      }
    return `<g shape-rendering="crispEdges" opacity=".58">${[...paths].map(([color, d]) => `<path fill="${color}" d="${d}"/>`).join('')}</g>`
  }
  function distance([x, y]) {
    const p = plane([0, 8], [0, 8], { square: true }),
      dx = x - 1,
      dy = y - 2,
      d = dx * dx + dy * dy
    return duo(
      caption(
        'Точки A и B',
        p.graph(
          `A = [1, 2], B = [${x}, ${y}]`,
          p.segment(1, 2, x, 2, orange, 3, '5 4') +
            p.segment(x, 2, x, y, green, 3, '5 4') +
            p.segment(1, 2, x, y, blue, 3) +
            p.pt(1, 2, ink) +
            p.pt(x, y, blue, 6),
        ) + legend([orange, 'Δx'], [green, 'Δy'], [blue, 'расстояние']),
      ),
      caption(
        `A = [1, 2] → B = [${x}, ${y}]`,
        slide(0, 'x точки B', x, 0, 8) +
          slide(1, 'y точки B', y, 0, 8) +
          table(
            ['Ось', 'B − A', 'Квадрат'],
            [
              ['x', `${x} − 1 = ${fmt(dx)}`, dx * dx],
              ['y', `${y} − 2 = ${fmt(dy)}`, dy * dy],
            ],
          ) +
          equation(`d² = ${dx * dx} + ${dy * dy} = ${d}`) +
          equation(`d = √${d} → ${fmt(sqrt(d))}`),
      ),
    )
  }
  function nearest([x, y, k]) {
    const points = [
      [0, 0, 0],
      [0, 1, 0],
      [2, 2, 1],
      [2, 3, 1],
    ]
    const rank = (a, b) =>
      points
        .map(([u, v, label], j) => ({ u, v, label, j, d: (a - u) ** 2 + (b - v) ** 2 }))
        .sort((l, r) => l.d - r.d)
    const votes = (rows) => total(rows.slice(0, k).map((t) => t.label))
    const result = rank(x, y)
    const p = plane([-1, 4], [-1, 4], { square: true, ticksX: [-1, 0, 1, 2, 3, 4], ticksY: [-1, 0, 1, 2, 3, 4] })
    const cast = votes(result)
    return (
      duo(
        caption(
          'Граница классов · 60 × 60 проб',
          p.graph(
            `Запрос [${x}, ${y}]. Голосов за 1 ${cast} из ${k}.`,
            result
              .slice(0, k)
              .map(({ u, v }) => p.segment(x, y, u, v, ink, 2, '5 3'))
              .join('') +
              points.map(([u, v, c]) => p.pt(u, v, c ? blue : orange, 8)).join('') +
              p.pt(x, y, green, 6),
            raster(p, 60, -1, 4, (a, b) => +(2 * votes(rank(a, b)) > k)),
          ) + legend([orange, 'класс 0'], [blue, 'класс 1'], [green, 'запрос']),
        ),
        caption(
          'Кто голосует?',
          pick(2, 1, '1 сосед', k === 1) +
            pick(2, 3, '3 соседа', k === 3) +
            slide(0, 'Запрос x', x, -0.5, 3.5, 0.1) +
            slide(1, 'Запрос y', y, -0.5, 3.5, 0.1) +
            table(
              ['Точка', 'd²', 'Класс', 'Голос'],
              result.map(({ u, v, d, label }, j) => [[u, v], d, label, j < k ? 'да' : '—']),
            ) +
            equation(`Единиц ${cast} из ${k} → класс ${+(2 * cast > k)}`),
        ),
      ) +
      note(
        'Четыре точки из 075. Фон показывает ответ для центра каждой клетки. При равном расстоянии первой идёт точка с меньшим индексом.',
      )
    )
  }

  const xorRows = [
    [0, 0, 0],
    [0, 1, 1],
    [1, 0, 1],
    [1, 1, 0],
  ]
  const xorEpochs = [0, 1, 10, 100, 1000, 10000, 20000]
  const xorCache = new Map()
  function xorNetwork(epoch) {
    if (xorCache.has(epoch)) return xorCache.get(epoch)
    const weights = [
      [0.8, -0.5, 0.2],
      [-0.3, 0.9, -0.1],
      [0.7, -0.8, 0.1],
    ]
    const sigmoid = (i, x, y) => 1 / (1 + exp(-(weights[i][0] * x + weights[i][1] * y + weights[i][2])))
    function forward(x, y) {
      const a = sigmoid(0, x, y),
        b = sigmoid(1, x, y)
      return [a, b, sigmoid(2, a, b)]
    }
    for (let n = 0; n < epoch; n++)
      for (const [x, y, target] of xorRows) {
        const [a, b, out] = forward(x, y)
        const grad = (out - target) * out * (1 - out)
        for (const [j, h] of [a, b].entries()) {
          const delta = grad * weights[2][j] * h * (1 - h)
          weights[j][0] -= 0.5 * delta * x
          weights[j][1] -= 0.5 * delta * y
          weights[j][2] -= 0.5 * delta
          weights[2][j] -= 0.5 * grad * h
        }
        weights[2][2] -= 0.5 * grad
      }
    const model = { forward, weights }
    xorCache.set(epoch, model)
    return model
  }
  function xorField([index, layer]) {
    const epoch = xorEpochs[index],
      { forward, weights } = xorNetwork(epoch)
    const p = plane([-0.25, 1.25], [-0.25, 1.25], { square: true, ticksX: [0, 0.5, 1], ticksY: [0, 0.5, 1] })
    const rows = xorRows.map(([x, y, z]) => [[x, y], z, ...forward(x, y)])
    return (
      options(
        0,
        xorEpochs.map((n) => 'Эпоха ' + n),
        index,
      ) +
      duo(
        caption(
          'Отклик сети · 60 × 60 проб',
          p.graph(
            'Цели XOR и отклики сети ' + print(rows),
            xorRows.map(([x, y, z]) => p.pt(x, y, z ? blue : orange, 8)).join(''),
            raster(p, 60, -0.25, 1.25, (x, y) => forward(x, y)[layer]),
          ) + legend([orange, '0'], [grid, '0.5'], [blue, '1']),
        ),
        caption(
          'Выбери нейрон',
          options(1, ['Скрытый h₁', 'Скрытый h₂', 'Выход'], layer) +
            table(['[x, y]', 'Цель', 'h₁', 'h₂', 'Выход'], rows) +
            table(
              ['Нейрон', 'Вес 1', 'Вес 2', 'Сдвиг'],
              weights.map((row, j) => [['h₁', 'h₂', 'Выход'][j], ...row]),
              layer,
            ),
        ),
      ) +
      note(
        'Точки — четыре цели XOR. Цвет фона — значение выбранного нейрона. Одна эпоха даёт четыре обновления в порядке строк. Веса и шаг 0.5 из 119, экспонента вычисляется в браузере.',
      )
    )
  }

  study([4], 'Две координаты и одна длина', [4, 6], distance)
  study([73, 75], 'Ближайшие соседи (k-nearest neighbors)', [1.8, 2.1, 1], nearest)
  study([119], 'Как два нейрона разделяют XOR', [4, 2], xorField)

  // The byte IDs, frequency tie-break and left-to-right replacement follow l148/src/lib.rs.
  const byteIDs = (s) => Array.from(new TextEncoder().encode(s))
  function mergeIDs(row, [a, b], id) {
    const out = []
    for (let i = 0; i < row.length; i++) {
      if (row[i] === a && row[i + 1] === b) {
        out.push(id)
        i++
      } else out.push(row[i])
    }
    return out
  }
  function trainPairs(texts, count) {
    const parts = list(256, (k) => [k]),
      rules = []
    let rows = texts.map(byteIDs)
    for (let step = 0; step < count; step++) {
      const pairs = new Map()
      for (const row of rows)
        for (let i = 1; i < row.length; i++) {
          const a = row[i - 1],
            b = row[i],
            key = a + ',' + b
          if (!pairs.has(key)) pairs.set(key, [a, b, 0])
          pairs.get(key)[2]++
        }
      if (!pairs.size) break
      const rule = Array.from(pairs.values()).sort(([a, b, x], [c, d, y]) => y - x || a - c || b - d)[0]
      rules.push(rule)
      rows = rows.map((row) => mergeIDs(row, rule, parts.length))
      parts.push([...parts[rule[0]], ...parts[rule[1]]])
    }
    return {
      parts,
      rules,
      encode: (s, k = rules.length) =>
        rules.slice(0, k).reduce((row, rule, j) => mergeIDs(row, rule, 256 + j), byteIDs(s)),
    }
  }
  function bpeStudy(id) {
    const texts = id === 148 ? ['мама мыла', 'мама дома', 'мама мыла'] : ['кот спит', 'кот ест', 'пёс спит']
    const examples =
      id === 148
        ? ['мама мыла', 'мама дома', 'Мама мыла', 'мама  мыла']
        : ['кот спит', 'кот 🐈 спит', 'кот играет', '🐈 спит', 'кот  спит']
    const { parts, rules, encode } = trainPairs(texts, id === 148 ? 16 : id === 149 ? 24 : 30)
    const decoder = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true })
    const part = (i) => {
      try {
        return decoder.decode(new Uint8Array(parts[i])).replaceAll(' ', '␣')
      } catch {
        return parts[i].map((v) => v.toString(16).toUpperCase()).join(' ')
      }
    }
    const draw = ([k, j]) => {
      const s = examples[j],
        bytes = byteIDs(s)
      const strip = (n) =>
        `<div class="at-segments">${encode(s, n)
          .map(
            (i) =>
              `<span class="${i === 255 + k && k > 0 ? 'at-merge' : i >= 256 ? 'at-joined' : ''}"><b>${esc(part(i))}</b><small>${i}</small></span>`,
          )
          .join('')}</div>`
      const r = rules[k - 1],
        ids = encode(s, k)
      const counts = list(rules.length + 1, (i) => encode(s, i).length)
      const p = plane([0, rules.length], [0, bytes.length + 1], {
        x: 'число правил',
        y: 'длина в tokens',
        ticksY: [0, Math.ceil(bytes.length / 2), bytes.length],
        ticksX: [0, floor(rules.length / 2), rules.length],
      })
      const start = min(max(0, k - 3), rules.length - 5)
      return (
        options(
          1,
          examples.map((t) => t.replaceAll(' ', '␣')),
          j,
        ) +
        slide(0, 'Слияний', k, 0, rules.length) +
        caption(`До · длина ${encode(s, max(0, k - 1)).length}`, strip(max(0, k - 1))) +
        caption(
          (k ? `Правило ${k} · ${r[0]} + ${r[1]} → ${255 + k}` : 'Только байты') + ` · длина ${ids.length}`,
          strip(k),
        ) +
        duo(
          caption(
            'Длина этой строки',
            p.graph(
              'Число tokens ' + print(counts),
              p.curve(counts.map((v, i) => [i, v])) +
                counts.map((v, i) => p.pt(i, v, i === k ? orange : blue, i === k ? 7 : 4)).join(''),
            ),
          ),
          caption(
            'Самая частая пара в корпусе',
            table(
              ['Шаг', 'Пара ID', 'Част.', 'token'],
              rules
                .slice(start, start + 5)
                .map(([a, b, n], t) => [start + t + 1, [a, b], n, part(256 + start + t)]),
              k - 1 - start,
            ) + equation(`Байты → «${decoder.decode(new Uint8Array(ids.flatMap((i) => parts[i])))}»`),
          ),
        ) +
        note(
          `Корпус · ${texts.join(' / ')}. При равной частоте берём меньшую пару ID. Снизу у каждого token его ID. ␣ обозначает пробел, неполные символы показаны в шестнадцатеричной записи.`,
        )
      )
    }
    study(
      [id],
      'Границы байтовых tokens (byte-level BPE)',
      [id === 148 ? 1 : id === 149 ? 12 : 19, id === 148 ? 0 : id === 149 ? 1 : 2],
      draw,
    )
  }
  for (const id of [148, 149, 151]) bpeStudy(id)

  function searchDocuments(query) {
    const docs = ['rust cargo память', 'модель данные обучение', 'матрица числа строки']
    const dictionary = [...new Set(docs.flatMap((s) => s.split(' ')))].sort()
    const rows = [...docs, query].map(s => s.split(/\s+/).filter(Boolean))
    const features = rows.map((words) =>
      dictionary.map((word) => {
        const tf = words.filter((w) => w === word).length / Math.max(1, words.length)
        const df = rows.slice(0, docs.length).filter((ws) => ws.includes(word)).length
        return tf * (1 + Math.log((docs.length + 1) / (1 + df)))
      }),
    )
    const q = features[3],
      products = features.slice(0, 3).map((v) => dot(v, q))
    const norms = features.map((v) => sqrt(dot(v, v)))
    const score = products.map((v, i) => norms[3] && norms[i] ? v / (norms[i] * norms[3]) : null)
    const names = ['rust', 'ml', 'math']
    const results = names
      .map((v, j) => j)
      .filter((j) => score[j] !== null && score[j] > 0)
      .sort((a, b) => score[b] - score[a])
    return { docs, dictionary, features, products, norms, score, names, results, words: rows[3] }
  }
  function docSearch([selected]) {
    const queries = ['модель данные', 'cargo', 'пирог', 'матрица модель', 'cargo cargo память', 'модель данные cargo матрица числа строки']
    const { docs, dictionary, features, products, norms, score, names, results } = searchDocuments(queries[selected])
    return (
      options(0, queries, selected) +
      duo(
        caption(
          'Признаки слов · TF-IDF',
          map(
            dictionary.map((v, j) => features.map((row) => row[j])),
            {
              title: 'Вес слова',
              rows: dictionary,
              cols: [...names, 'запрос'],
              focus: (i, j) => j === 3 || (features[3][i] > 0 && features[j][i] > 0),
              show: (v) => fmt(v, 2).replace('≈', ''),
            },
          ),
        ),
        caption(
          'cosine similarity',
          (norms[3] ? bars(names, score, results[0], '', 1) : note('Косинус не определён: длина запроса равна нулю.')) +
            table(
              ['Документ', 'D · Q', '|D|', '|Q|'],
              names.map((n, j) => [n, products[j], norms[j], norms[3]]),
              results[0],
            ) +
            equation(results.length ? results.slice(0, 2).map((i) => names[i]).join(' → ') : 'Нет совпадений') +
            (results.length > 2 ? note(`До ограничения: ${results.map(i => names[i]).join(' → ')}. В выдаче два места, поэтому ${names[results[2]]} не попадает в ответ.`) : '') +
            note(
              norms[3]
                ? 'В словаре каждый термин встретился в одном из трёх документов. Частоту умножаем на 1 + ln(4/2). Делим D · Q на обе длины.'
                : 'В словаре нет слов запроса. В Rust пропускаем деление и оставляем выдачу пустой.',
            ),
        ),
      ) +
      note(
        'Данные из 166 · ' +
          docs.join(' / ') +
          '. В таблице два знака после точки. При равных баллах сохраняется порядок документов.',
      )
    )
  }
  study([162, 163, 165, 166], 'Какие слова привели к документу?', [0], docSearch)

  function schedule([i, w]) {
    const rates = numbers(10).map((j) =>
      j <= w ? (0.1 * j) / w : 0.02 + 0.04 * (1 + cos((PI * min(4, j - w)) / 4)),
    )
    const p = plane([0, 9], [0, 0.12], {
      x: 'шаг',
      y: 'learning rate',
      ticksX: numbers(10),
      ticksY: [0, 0.02, 0.05, 0.1],
    })
    return (
      duo(
        caption(
          'Разгон и косинусный спад',
          p.graph(
            'Скорости ' + print(rates),
            p.curve(rates.map((y, x) => [x, y])) +
              rates.map((y, x) => p.pt(x, y, x === i ? orange : x <= w ? green : blue, x === i ? 7 : 4)).join(''),
          ) + legend([green, 'разгон'], [blue, 'спад'], [orange, 'текущий шаг']),
        ),
        caption(
          'Расписание (learning rate schedule)',
          slide(1, 'Разгон', w, 1, 4) +
            slide(0, 'Шаг', i, 0, 9) +
            table(
              ['Шаг', 'Фаза', 'Скорость'],
              rates.map((v, j) => [
                j,
                j < w ? 'Разгон' : j === w ? 'Пик' : j < w + 4 ? 'Спад' : 'Минимум',
                fmt(v, 5),
              ]),
              i,
            ),
        ),
      ) +
      note('Сначала линейный разгон из 330 до 0.1. От пика считаем четыре интервала из 293, затем держим 0.02.')
    )
  }
  study([293, 330], 'Как меняется размер шага', [2, 2], schedule)

  function lattice([row, mask, period, temp]) {
    const n = 32
    const keys = numbers(n).map((j) => [2 * cos((2 * PI * j) / period), 2 * sin((2 * PI * j) / period)])
    const rows = matrix(n, n, (i, j) =>
      mask === 1 || (j <= i && (mask === 0 || i - j < 5)) ? dot(keys[i], keys[j]) / sqrt(2) / temp : -Infinity,
    )
    const weights = rows.map(stable)
    const steps = [0, 4, 8, 12, 16, 20, 24, 28, 31]
    const img = svg(
      396,
      386,
      'Карта 32 на 32. В строке ' + row + ' доли ' + print(weights[row]),
      steps.map((j) => text(47 + j * 10.4, 18, j) + text(34, 36 + j * 10.4, j, ink, 'end')).join('') +
        weights
          .map((r, i) =>
            r
              .map((v, j) =>
                box(
                  42 + j * 10.4,
                  26 + i * 10.4,
                  10,
                  10,
                  rows[i][j] === -Infinity ? '#ebedf2' : heat(sqrt(v), 0.7),
                ),
              )
              .join(''),
          )
          .join('') +
        `<rect x="41" y="${25 + row * 10.4}" width="335" height="12" stroke="${orange}" fill="none" stroke-width="2"/>` +
        text(210, 379, 'Источник (ключ) →'),
    )
    const w = weights[row],
      high = max(...w) * 100
    const p = plane([-1, 32], [0, high * 1.1], {
      x: 'позиция',
      y: 'доля, %',
      ticksX: steps,
      ticksY: [0, high / 2, high],
    })
    const parts = matrix(4, 8, (i, j) => (rows[row][8 * i + j] === -Infinity ? null : w[8 * i + j] * 100))
    return (
      options(1, ['Причинная маска', 'Без маски', 'Окно 5'], mask) +
      duo(
        caption(
          '32 запроса ↓ · 32 ключа →',
          img + legend([orange, 'строка запроса'], [blue, 'большая доля'], ['#ebedf2', 'закрыто']),
        ),
        caption(
          'Профиль строки ' + row,
          p.graph(
            'Доли в процентах ' + print(w.map((v) => v * 100)),
            w.map((v, j) => box(p.X(j) - 3.7, p.Y(v * 100), 7.4, p.Y(0) - p.Y(v * 100), blue)).join(''),
          ) +
            slide(0, 'Запрос', row, 0, n - 1) +
            slide(2, 'Период', period, 3, 16) +
            slide(3, 'Температура', temp, 0.5, 2, 0.25),
        ),
      ) +
      duo(
        caption(
          'Та же строка в процентах',
          map(parts, {
            rows: ['0+', '8+', '16+', '24+'],
            cols: numbers(8),
            title: 'Строка ' + row,
            limit: high,
            show: (v) => (v < 0.05 ? '<0.1' : String(+v.toFixed(1))),
          }),
        ),
        caption(
          'Наибольшие доли',
          table(
            ['Ключ', 'Оценка', 'Доля, %'],
            numbers(n)
              .filter((j) => w[j])
              .sort((a, b) => w[b] - w[a])
              .slice(0, 5)
              .map((j) => [j, rows[row][j], 100 * w[j]]),
          ),
        ),
      ) +
      note(
        'Учебный ритм. Q и K — стрелки длины 2, за один период делают оборот. Оценка равна Q · K / (√2 × T). На карте темнее там, где больше доля, цвет насыщается с 49 %. В таблице × означает запрет, номер ключа равен началу строки плюс номер столбца.',
      )
    )
  }
  study([172, 174, 187], 'Поле внимания (attention map) · 32 × 32', [22, 0, 8, 1], lattice)

  function onlineSoftmax([tile, index]) {
    const scores = index ? [-1000, 1000, 999] : [0, 0, Math.log(2)],
      values = [2, 4, 6]
    const rows = []
    let top = -Infinity,
      d = 0,
      num = 0
    for (let i = 0; i < 3; i += tile) {
      const block = scores.slice(i, i + tile),
        m = max(top, ...block),
        factor = exp(top - m)
      const ex = block.map((v) => exp(v - m))
      d = d * factor + total(ex)
      num = num * factor + dot(ex, values.slice(i, i + tile))
      top = m
      rows.push([i + '…' + (i + block.length - 1), m, factor, ex, d, num, num / d])
    }
    const weights = stable(scores)
    return (
      options(1, ['Оценки из 277', 'Проверка ±1000'], index) +
      duo(
        caption(
          'Вся строка сразу',
          bars(['V₀ = 2', 'V₁ = 4', 'V₂ = 6'], weights, 2, '', 1) +
            equation(`Доли × V → ${fmt(dot(weights, values))}`),
        ),
        caption(
          'Чтение блоками',
          slide(0, 'Длина блока', tile, 1, 3) +
            map([scores], {
              title: 'Оценки',
              cols: ['0', '1', '2'],
              show: (v) => fmt(v, 2).replace('≈', ''),
              focus: (_, j) => j < tile,
            }) +
            equation(`Числитель / сумма → ${fmt(num / d)}`),
        ),
      ) +
      table(
        ['Блок', ...rows.map((r) => r[0])],
        ['max', 'Поправка', 'exp', 'Сумма', 'Числитель', 'Выход'].map((label, i) => [
          label,
          ...rows.map((r) => r[i + 1]),
        ]),
        5,
      ) +
      note(
        'В рамке первый блок. Прежнюю сумму и числитель умножаем на exp(старый max − новый max), затем добавляем новые exp и exp × V. Новый блок может сдвинуть максимум.',
      )
    )
  }
  study([277], 'Потоковая нормировка (online softmax)', [2, 0], onlineSoftmax)

  function hybrid([n]) {
    const values = [4, 6, 8]
    const p = plane([0, 24], [0, 60], { x: 'tokens', y: 'храним чисел', ticksY: [0, 9, 18, 32, 44, 57] })
    const size = (j) => 9 + 2 * j
    return (
      duo(
        caption(
          'Память на 24 шагах',
          p.graph(
            'Три состояния по 3 числа и по два числа на token, всего ' + size(n),
            p.segment(0, 9, 24, 9, green, 3) +
              p.segment(0, 0, 24, 48, orange, 3) +
              p.segment(0, 9, 24, 57, blue, 3) +
              p.pt(n, size(n), blue, 6),
          ) + legend([green, 'состояния'], [orange, 'история'], [blue, 'всего']),
        ),
        caption(
          'Три строки фиксированы',
          slide(0, 'tokens', n, 1, 24) +
            table(
              ['Шаг', 'Вход', 'Состояния', 'История', 'Всего'],
              [...new Set([1, 2, 3, n])].map((j) => [j, values[j - 1] ?? '—', 9, 2 * j, size(j)]),
              min(n - 1, 3),
            ) +
            equation(`3 × 3 + ${n} × 2 = ${size(n)}`),
        ),
      ) +
      note(
        'Первые три входа из 339. Дальше продолжаем только подсчёт размера. Величина входа не влияет на выделенное место.',
      )
    )
  }
  study([339], 'Постоянная часть и растущая история', [3], hybrid)

  function lengths([choice]) {
    const vectors = [
      [3, 4],
      [3, -4],
      [-3, 4],
      [-3, -4],
      [6, 8],
      [0, 0],
    ]
    const [x, y] = vectors[choice],
      l = abs(x) + abs(y),
      d = sqrt(x * x + y * y)
    const extent = max(5, l + 1)
    const p = plane([-extent, extent], [-extent, extent], { square: true })
    const diamond = [
      [0, l],
      [l, 0],
      [0, -l],
      [-l, 0],
      [0, l],
    ]
    const circle = span(0, 2 * PI, 96).map((a) => [d * cos(a), d * sin(a)])
    return (
      options(0, vectors.map(print), choice) +
      duo(
        caption(
          'Две меры длины от начала координат',
          p.graph(
            `Точка [${x}, ${y}]. L1 ${l}, L2 ${d}`,
            p.curve(diamond, orange, 1.8, '5 4') +
              p.curve(circle, blue, 1.8, '4 3') +
              p.curve(
                [
                  [0, 0],
                  [x, 0],
                  [x, y],
                ],
                orange,
                3,
              ) +
              p.segment(0, 0, x, y, blue, 3) +
              p.pt(0, 0, ink) +
              p.pt(x, y, green, 7),
          ) + legend([orange, 'по осям'], [blue, 'напрямую']),
        ),
        caption(
          'Одинаковые координаты',
          table(
            ['Ось', 'Значение', 'Модуль', 'Квадрат'],
            [
              ['x', x, abs(x), x * x],
              ['y', y, abs(y), y * y],
            ],
          ) +
            equation(`L₁ = ${abs(x)} + ${abs(y)} = ${l}`) +
            equation(`L₂ = √(${x * x} + ${y * y}) = ${d}`) +
            bars(['L₁', 'L₂'], [l, d], -1, '', 14),
        ),
      ) +
      note(
        'Ромб соединяет точки с одинаковой суммой модулей (L₁). Окружность соединяет точки на одном евклидовом расстоянии (L₂). Сравни смену знака и удвоение обеих координат.',
      )
    )
  }
  function system([k]) {
    const p = plane([-1, 4], [-1, 4], { square: true, ticksX: [-1, 0, 1, 2, 3, 4], ticksY: [-1, 0, 1, 2, 3, 4] })
    const expressions = k ? ['x + y = 3', '2x + 2y = ' + (k === 1 ? 6 : 7)] : ['2x + y = 5', 'x − y = 1']
    const a = k ? [-1, 4, 4, -1] : [0.5, 4, 3, -1],
      b = k === 2 ? [-0.5, 4, 4, -0.5] : k ? a : [0, -1, 4, 3]
    const solution = ['(2, 1) · одна точка', 'Любая точка на прямой', 'Общих точек нет'][k]
    return (
      options(0, ['Пересечение', 'Совпадение', 'Параллельные'], k) +
      duo(
        caption(
          'Каждая прямая — одно условие',
          p.graph(
            expressions.join(', ') + '. ' + solution,
            p.segment(...a, blue, 3) + p.segment(...b, orange, 3, '7 5') + (k ? '' : p.pt(2, 1, green, 7)),
          ) + legend([blue, expressions[0]], [orange, expressions[1]]),
        ),
        caption(
          'Если выразить y',
          table(
            ['x', 'Первая y', 'Вторая y'],
            numbers(5).map((x) => [x, k ? 3 - x : 5 - 2 * x, k ? (k === 1 ? 3 : 3.5) - x : x - 1]),
            !k ? 2 : -1,
          ) +
            equation(solution) +
            note(
              [
                'Подставь x = 2 в обе строки. Значения y совпадают.',
                'Второе уравнение получается удвоением первого.',
                'При каждом x вторая прямая на 0.5 выше первой.',
              ][k],
            ),
        ),
      )
    )
  }

  function slope([x, index, kind]) {
    const h = [1, 0.1, 0.001, 0.0001][index],
      offset = kind === 2 ? 3 : 0
    const f = (t) => (t - offset) ** 2,
      d = 2 * (x - offset)
    const left = kind === 0 ? x : x - h,
      right = x + h
    const a = (f(right) - f(left)) / (right - left)
    const lo = x - 1.6,
      hi = x + 1.6,
      v = f(x)
    const lower = min(v - abs(d) * 1.5, 0) - 0.5
    const upper = max(f(lo), f(hi)) + 0.5
    const p = plane([lo, hi], [lower, upper], { x: 'вход', y: offset ? '(x − 3)²' : 'x²' })
    const rows = [left, x, right].filter((v, j, arr) => j === arr.indexOf(v)).map((z) => [fmt(z, 4), fmt(f(z), 8)])
    return (
      options(2, ['Справа', 'С двух сторон', 'Минимум при 3'], kind) +
      duo(
        caption(
          'Наклон кривой в точке',
          p.graph(
            `При x=${x} точный наклон ${d}, оценка ${fmt(a)}`,
            p.curve(span(lo, hi, 80).map((t) => [t, f(t)])) +
              p.segment(x - 1.5, v - 1.5 * d, x + 1.5, v + 1.5 * d, green, 2, '6 4') +
              p.segment(left, f(left), right, f(left), orange, 1.5, '3 2') +
              p.segment(right, f(left), right, f(right), orange, 1.5, '3 2') +
              p.segment(left, f(left), right, f(right), orange, 3) +
              p.pt(left, f(left), orange) +
              p.pt(right, f(right), orange) +
              p.pt(x, v, green, 4),
          ) + legend([blue, 'функция'], [orange, 'секущая'], [green, 'касательная']),
        ),
        caption(
          'Сдвиг по x',
          slide(0, 'Вход x', x, -3, 6) +
            options(1, ['1', '0.1', '0.001', '0.0001'], index) +
            table(['x', 'Значение'], rows) +
            equation(`Δy / Δx = ${fmt(f(right) - f(left), 8)} / ${fmt(right - left, 4)} → ${fmt(a, 4)}`) +
            equation(`Точный наклон 2 × (${fmt(x - offset)}) = ${fmt(d)}`),
        ),
      ) +
      note(
        kind
          ? 'Точки слева и справа равноудалены от x. У квадратичной функции добавки h² сокращаются при вычитании.'
          : 'Секущая соединяет две точки. Уменьшай шаг h. Её наклон 2x + h приближается к наклону касательной 2x.',
      )
    )
  }
  function basins([steps]) {
    const loss = (x) => x ** 4 - 2 * x * x
    const history = (initial) => {
      const row = [initial]
      for (let j = 0; j < steps; j++) {
        const x = row[j]
        row.push(x - 0.1 * (4 * x ** 3 - 4 * x))
      }
      return row
    }
    const a = history(-0.5),
      b = history(0.5)
    const p = plane([-1.5, 1.5], [-1.2, 0.7], {
      y: 'потери',
      ticksX: [-1.5, -1, -0.5, 0, 0.5, 1, 1.5],
      ticksY: [-1, -0.5, 0, 0.5],
    })
    const trail = (arr, c) => arr.map((x, j) => p.pt(x, loss(x), c, j === steps ? 7 : 4)).join('')
    const index = numbers(steps + 1).filter((j) => j <= 3 || j === steps || j === 10 || j === 50)
    return (
      duo(
        caption(
          'L = x⁴ − 2x²',
          p.graph(
            'Параметры ' + print([a.at(-1), b.at(-1)]),
            p.curve(span(-1.5, 1.5, 160).map((x) => [x, loss(x)])) + trail(a, green) + trail(b, orange),
          ) + legend([green, 'из −0.5'], [orange, 'из +0.5']),
        ),
        caption(
          'Два запуска с шагом 0.1',
          slide(0, 'Итерация', steps, 0, 100) +
            table(
              ['Шаг', 'Слева', 'Справа', 'Общие L'],
              index.map((j) => [j, a[j], b[j], loss(a[j])]),
              index.length - 1,
            ) +
            equation('x ← x − 0.1 × (4x³ − 4x)'),
        ),
      ) + note('Впадины симметричны. По одному значению потерь нельзя узнать, с какой стороны запустили спуск.')
    )
  }
  study([2, 3, 5], 'Длина вектора (vector norm)', [0], lengths)
  study([12], 'Сколько общих точек у двух прямых?', [0], system)
  study([14], 'От секущей к касательной', [3, 0, 0], slope)
  study([18], 'Производная по двум соседним точкам', [3, 0, 2], slope)
  study([123], 'Проверка наклона (gradient check)', [3, 3, 1], slope)
  study([22], 'К какому минимуму придём?', [3], basins)

  const rowsCache = new Map()
  function sampleRuns(id) {
    if (rowsCache.has(id)) return rowsCache.get(id)
    const { inputs, run, labels } = labs[id]
    const [lo, hi, step] = ranges[id] || []
    const n = round((hi - lo) / step)
    const domain =
      ranges[id] && n >= 4
        ? [...new Set(list(min(40, n) + 1, (j) => +(lo + round((j * n) / min(40, n)) * step).toFixed(6)))]
        : []
    const rows = domain.map((x) => run(x))
    const columns = []
    function inspect(items, label) {
      if (items.every(Array.isArray)) {
        const len = items[0].length
        if (items.every((row) => row.length === len) && len <= 12)
          for (let k = 0; k < len; k++)
            inspect(
              items.map((row) => row[k]),
              label + ` [${k}]`,
            )
      } else if (items.every(Number.isFinite) && min(...items) !== max(...items) && max(...items.map(abs)) < 1e6) {
        columns.push({ label, items })
      }
    }
    if (domain.length)
      labels.forEach((v, j) =>
        inspect(
          rows.map((row) => row[j]),
          v,
        ),
      )
    const result = {
      domain,
      columns: columns.slice(-5).reverse(),
      baseline: run(inputs[0]),
      contrast: run(inputs[1]),
    }
    rowsCache.set(id, result)
    return result
  }
  function sweep(id, [col, index]) {
    const { columns, domain } = sampleRuns(id),
      { label, items } = columns[col]
    const lo = min(...items),
      hi = max(...items)
    const lower = lo - (hi - lo) * 0.08,
      upper = hi + (hi - lo) * 0.08
    const ticks = list(3, (j) => domain[round((j * (domain.length - 1)) / 2)])
    const p = plane([domain[0], domain.at(-1)], [lower, upper], {
      ticksX: ticks,
      ticksY: span(lo, hi, 2),
      y: 'значение',
      x: 'вход x',
    })
    const x = domain[index],
      r = labs[id].run(x)
    const c =
      p.segment(x, lower, x, items[index], orange, 1.5, '3 2') +
      p.segment(domain[0], items[index], x, items[index], orange, 1.5, '3 2') +
      items.map((v, j) => p.pt(domain[j], v, blue, 4)).join('') +
      p.pt(x, items[index], orange, 7)
    return (
      `<div class="at-given">${courseMath.inputs(id, labs[id].given)}</div>` +
      duo(
        caption(
          label,
          p.graph('Входы ' + print(domain) + '. ' + label + ' ' + print(items), c) +
            equation(`x = ${fmt(x)}   →   ${fmt(items[index], 5)}`),
        ),
        caption(
          'Выбери точку',
          slide(1, '№', index, 0, domain.length - 1) +
            (columns.length > 1
              ? `<label class="at-field">Ось Y<select data-at="0" aria-label="Величина по вертикали">${columns.map((v, k) => `<option value="${k}" ${col === k ? 'selected' : ''}>${esc(v.label)}</option>`).join('')}</select></label>`
              : '') +
            table(
              ['Действие', 'При x = ' + fmt(x)],
              labs[id].labels.map((v, j) => [v, r[j]]),
            ),
        ),
      ) +
      note(`Точки — ${items.length} отдельных расчётов. Индексы в скобках считаются с нуля.`)
    )
  }
  function snapshots(id) {
    const { baseline, contrast } = sampleRuns(id)
    const { labels, inputs, given, run } = labs[id]
    const panel = (k, r) =>
      caption(
        `${k ? 'Изменённый' : 'Исходный'} · x = ${inputs[k]}`,
        `<div class="at-shape" role="img" aria-label="${esc(labels.map((label, j) => label + ' ' + print(r[j])).join('. '))}">${figures.specs.get(id).draw(inputs[k], r, id, run)}</div>`,
      )
    const compact = (v, changed) => ({
      html: `<span ${changed ? 'class="at-changed"' : ''}>${courseMath.text(print(v))}</span>`,
    })
    return (
      `<div class="at-given">${courseMath.inputs(id, given)}</div>` +
      duo(panel(0, baseline), panel(1, contrast)) +
      table(
        ['Шаг', 'Исходный', 'Изменённый'],
        labels.map((s, k) => [
          s,
          compact(baseline[k], false),
          compact(contrast[k], print(baseline[k]) !== print(contrast[k])),
        ]),
      )
    )
  }
  function spec(id) {
    if (studies.has(id)) return studies.get(id)
    const { columns, domain } = sampleRuns(id)
    if (!columns.length) return { title: figures.specs.get(id).title, defaults: [], draw: () => snapshots(id) }
    const base = labs[id].inputs[0],
      closest = domain.reduce((at, x, j) => (abs(x - base) < abs(domain[at] - base) ? j : at), 0)
    return { title: 'Что меняется вместе с x?', defaults: [0, closest], draw: (s) => sweep(id, s) }
  }
  function read(id) {
    if (typeof location === 'undefined') return []
    const match = location.hash.match(/^#(\d+)\/guide\/0\/0\/plot\/([0-9.,-]{1,48})$/)
    return match && +match[1] === id ? match[2].split(',').map(Number) : []
  }
  function render(id, asked = read(id)) {
    const { title, defaults, draw } = spec(id)
    if (id === 142 && defaults.length === 4 && asked.length === 2) asked = [4, 0, ...asked]
    const raw = draw(defaults)
    const state = defaults.slice()
    if (asked.length === defaults.length && asked.every(Number.isFinite)) {
      // Validate against the same discrete controls that are offered on screen.
      for (let j = 0; j < state.length; j++) {
        if (draw === convolution && j === 0 && Number.isInteger(asked[0]) && asked[0] >= 0 && asked[0] < 81) {
          state[0] = asked[0]
          continue
        }
        const input = raw.match(new RegExp(`<input [^>]+data-at="${j}"[^>]*>`))?.[0]
        if (input) {
          const [a, b, d] = [...input.matchAll(/(?:min|max|step)="([^"]+)"/g)].map((t) => +t[1])
          const x = asked[j]
          if (x >= a && x <= b && abs((x - a) / d - round((x - a) / d)) < 1e-6) state[j] = x
        } else if (
          raw.includes(`data-at="${j}" data-choice="${asked[j]}"`) ||
          (j === 0 && raw.includes(`<option value="${asked[j]}"`))
        )
          state[j] = asked[j]
      }
    }
    if (draw === convolution) {
      const size = 1 + floor((6 + 2 * state[3]) / state[2])
      state[0] = min(state[0], size * size - 1)
    }
    const body = state.some((v, j) => v !== defaults[j]) ? draw(state) : raw
    return `<section class="atlas" data-atlas="${id}" data-settings="${state}" aria-label="${esc(title)}"><div class="at-head"><span>Учебная модель</span>${state.length ? '<button type="button" class="at-reset" data-reset>Сначала ↺</button>' : ''}</div><h3>${esc(title)}</h3>${body}</section>`
  }
  function interact(event) {
    const control = event.target.closest('[data-at],[data-reset]')
    if (!control || (event.type === 'click') !== control.matches('button')) return
    const root = control.closest('[data-atlas]')
    if (!root) return
    const id = +root.dataset.atlas
    const state = root.dataset.settings.split(',').map(Number)
    const slot = +control.dataset.at
    if (control.hasAttribute('data-reset')) state.splice(0, state.length, ...spec(id).defaults)
    else state[slot] = +(control.dataset.choice ?? control.value)
    const scratch = document.createElement('template')
    scratch.innerHTML = render(id, state)
    const next = scratch.content.firstElementChild
    const selector = control.matches('[data-reset]')
      ? '[data-reset]'
      : `[data-at="${slot}"]` + (control.matches('button') ? `[data-choice="${state[slot]}"]` : '')
    const sourceIndex = [...root.querySelectorAll(selector)].indexOf(control)
    const replacement = next.querySelectorAll(selector)[sourceIndex] || next.querySelector(selector)
    const anchor = control.getBoundingClientRect().top
    const live = control.matches('input,select')
    if (live) {
      if (control.matches('input')) control.setAttribute('value', control.value)
      else for (const option of control.options) option.defaultSelected = option.selected
      // Keep the original range input in the document during pointer capture.
      let a = control,
        b = replacement
      while (a !== root) {
        const nodes = [...b.parentNode.childNodes],
          position = nodes.indexOf(b)
        for (const node of [...a.parentNode.childNodes]) if (node !== a) node.remove()
        a.before(...nodes.slice(0, position))
        a.after(...nodes.slice(position + 1))
        a = a.parentNode
        b = b.parentNode
      }
      root.dataset.settings = next.dataset.settings
    } else {
      root.replaceWith(next)
      replacement?.focus({ preventScroll: true })
      if (replacement?.matches('.at-cell'))
        replacement.scrollIntoView({ block: 'nearest', inline: 'nearest', container: 'nearest' })
      if (replacement) scrollBy(0, replacement.getBoundingClientRect().top - anchor)
    }
    history.replaceState(null, '', `#${id}/guide/0/0/plot/${next.dataset.settings}`)
  }
  if (typeof document !== 'undefined') {
    document.addEventListener('keydown', (event) => {
      const cell = event.target.closest('button.at-cell')
      if (!cell || event.altKey || event.metaKey || event.ctrlKey) return
      const grid = cell.closest('.at-map'),
        step = +grid.dataset.stride,
        i = +cell.dataset.choice
      const offsets = {
        ArrowDown: step,
        ArrowUp: -step,
        ArrowLeft: i % step ? -1 : 0,
        ArrowRight: i % step === step - 1 ? 0 : 1,
      }
      if (!Object.hasOwn(offsets, event.key)) return
      event.preventDefault()
      const delta = offsets[event.key]
      if (delta) grid.querySelector('[data-choice="' + (i + delta) + '"]')?.click()
    })
    document.addEventListener('click', interact)
    document.addEventListener('input', interact)
    // An in-page link to another selection can reuse the same lesson DOM.
    window.addEventListener('hashchange', () => {
      const active = document.querySelector('[data-atlas]')
      if (!active) return
      const id = +active.dataset.atlas,
        requested = read(id)
      if (requested.length && active.dataset.settings !== String(requested))
        active.outerHTML = render(id, requested)
    })
  }
  return {
    render,
    read,
    spec,
    studies,
    sampleRuns,
    covariance,
    multiply,
    attentionData,
    convolutionData,
    stable,
    corrMatrix,
    trainPairs,
    searchDocuments,
    xorNetwork,
  }
})()
