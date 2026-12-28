// SVG for a single Rust lesson. Figures consume the experiment trace at the
// selected input, including explicit branch choices and discrete outputs.
const figures = (() => {
  const specs = new Map()
  function def(ids, title, tip, draw) {
    for (const id of [ids].flat()) {
      if (specs.has(id)) throw Error('Duplicate figure ' + id)
      specs.set(id, { title, tip, draw })
    }
  }
  const esc = (v) =>
    String(v).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
  function fmt(v) {
    if (Array.isArray(v)) return '[' + v.map(fmt).join(', ') + ']'
    if (typeof v !== 'number') return String(v)
    if (!Number.isFinite(v)) return v < 0 ? '−∞' : '∞'
    if (v !== 0 && abs(v) < 0.001) return '≈' + v.toExponential(1)
    const d = +v.toFixed(3)
    return (abs(d - v) > 1e-10 ? '≈' : '') + String(d).replace('-', '−')
  }
  const I = '#192950',
    B = '#4053d5',
    T = '#00786d',
    O = '#b0410d',
    D = '#576787',
    L = '#dce2f1',
    W = '#fff'
  const all = (n, fn) => Array.from({ length: n }, (_, j) => fn(j))
  const svg = (h, body) =>
    `<svg viewBox="0 0 400 ${h}" width="400" height="${h}" aria-hidden="true" focusable="false">${body}</svg>`
  const path = (d, c = B, w = 2, dash = false) =>
    `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${dash ? 'stroke-dasharray="5 5"' : ''}/>`
  const line = (x, y, a, b, ...args) => path(`M${x} ${y}L${a} ${b}`, ...args)
  const dot = (x, y, c = T, r = 6, ring = W) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${ring}" stroke-width="2"/>`
  const rect = (x, y, w, h, c, rad = 5, stroke = 'none') =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rad}" fill="${c}" stroke="${stroke}"/>`
  function txt(x, y, v, c = I, anchor = 'middle', space = 140, size = 16) {
    const s = fmt(v),
      length = [...s].length
    return `<text x="${x}" y="${y + 5}" font-size="${size}" font-weight="600" text-anchor="${anchor}" fill="${c}" ${length * size * 0.64 > space ? `textLength="${space}" lengthAdjust="spacingAndGlyphs"` : ''}>${esc(s)}</text>`
  }
  function arrow(x, y, a, b, c = B, w = 3) {
    const f = Math.atan2(b - y, a - x),
      l = min(14, Math.hypot(a - x, b - y) * 0.65)
    const head = (r) => `${a - l * Math.cos(f + r)} ${b - l * Math.sin(f + r)}`
    return line(x, y, a, b, c, w) + path(`M${head(0.48)}L${a} ${b}L${head(-0.48)}`, c, w)
  }
  const span = (t, a, b, l, h) => l + ((h - l) * (t - a)) / (b - a)
  const band = (v, lo, hi) => max(lo, min(hi, v))
  // Data coordinates. Unit lengths coincide on the two axes in geometric drawings.
  function plane(xmin, xmax, ymin, ymax, equal = false) {
    const w = xmax - xmin,
      h = ymax - ymin
    if (equal) {
      let unit = max(w / 298, h / 184)
      xmin -= (unit * 298 - w) / 2
      xmax += (unit * 298 - w) / 2
      ymin -= (unit * 184 - h) / 2
      ymax += (unit * 184 - h) / 2
    }
    const X = (t) => span(t, xmin, xmax, 68, 366),
      Y = (t) => span(t, ymin, ymax, 200, 16)
    let content = ''
    for (let j = 0; j <= 4; j++) {
      const a = xmin + ((xmax - xmin) * j) / 4,
        b = ymin + ((ymax - ymin) * j) / 4
      if (!equal) content += line(X(a), 16, X(a), 200, L, 1) + line(68, Y(b), 366, Y(b), L, 1)
      if (!equal && j % 2 === 0)
        content += txt(X(a), 220, a, D, 'middle', 65, 14) + txt(55, Y(b), b, D, 'end', 50, 14)
    }
    if (equal) {
      const unit = 10 ** floor(Math.log10((xmax - xmin) / 3))
      const step = [1, 2, 5, 10].map((v) => v * unit).find((v) => v * 4.5 >= xmax - xmin) || 10 * unit
      for (let v = ceil(xmin / step) * step; v <= xmax; v += step)
        content += line(X(v), 16, X(v), 200, L, 1) + txt(X(v), 220, v, D, 'middle', 56, 14)
      for (let v = ceil(ymin / step) * step; v <= ymax; v += step)
        content += line(68, Y(v), 366, Y(v), L, 1) + txt(57, Y(v), v, D, 'end', 48, 14)
    }
    if (xmin <= 0 && xmax >= 0) content += line(X(0), 16, X(0), 200, D, 1.3)
    if (ymin <= 0 && ymax >= 0) content += line(68, Y(0), 366, Y(0), D, 1.3)
    const move = ([a, b]) => [X(a), Y(b)]
    return {
      X,
      Y,
      add: (s) => (content += s),
      point: (p, c = T, r = 6) => (content += dot(...move(p), c, r)),
      vec: (a, b, c = B) => (content += arrow(...move(a), ...move(b), c)),
      join: (a, b, c = B, dash = false) => (content += line(...move(a), ...move(b), c, 2.4, dash)),
      curve: (f, c = B, dash = false) =>
        (content += path(
          all(161, (j) => {
            const a = xmin + (j * (xmax - xmin)) / 160
            return (j ? 'L' : 'M') + X(a) + ' ' + Y(f(a))
          }).join(''),
          c,
          2.6,
          dash,
        )),
      end: (label) => svg(label ? 263 : 234, content + (label ? txt(200, 248, label, I, 'middle', 382) : '')),
    }
  }
  function geometry(points) {
    let xx = points.map((p) => p[0]),
      yy = points.map((p) => p[1])
    return plane(min(-1, ...xx), max(1, ...xx), min(-1, ...yy), max(1, ...yy), true)
  }
  function graph(lo, hi, fn, x, label, other, marks = []) {
    const fns = other ? [fn, other] : [fn]
    const ys = fns
      .flatMap((f) => all(161, (j) => f(lo + ((hi - lo) * j) / 160)))
      .concat([fn(x), 0, ...marks.map((p) => p[1])])
    const g = plane(lo, hi, min(...ys), max(...ys) === min(...ys) ? 1 : max(...ys))
    if (other) g.curve(other, D, true)
    g.curve(fn)
    g.join([x, 0], [x, fn(x)], T, true)
    for (const p of marks) g.point(p, O, 5)
    g.point([x, fn(x)])
    return g.end(label)
  }
  function trend(labels, series, focus, caption) {
    let values = series.flat(),
      a = min(...values, 0),
      b = max(...values, 0),
      n = labels.length
    if (a === b) b++
    const X = (j) => span(j, 0, max(n - 1, 1), 66, 369),
      Y = (y) => span(y, a, b, 185, 20)
    let body = [a, (a + b) / 2, b]
      .map((y) => line(66, Y(y), 369, Y(y), L, 1) + txt(57, Y(y), y, D, 'end', 54, 14))
      .join('')
    if (focus != null) body += rect(X(focus) - 10, 8, 20, 190, '#e1e6ff')
    body += labels.map((v, j) => txt(X(j), 209, v, I, 'middle', min(54, 300 / n))).join('')
    series.forEach((s, k) => {
      const c = [B, T, O][k]
      body += path(s.map((y, j) => (j ? 'L' : 'M') + X(j) + ' ' + Y(y)).join(''), c, 2.6, k === 1)
      body += s.map((y, j) => dot(X(j), Y(y), c, j === focus ? 8 : 5)).join('')
    })
    return svg(256, body + txt(200, 240, caption, I, 'middle', 380))
  }
  // Each row is a category. Positive and negative bars meet at the same origin.
  function bars(names, values, selected = [], domain = 0) {
    const lo = min(0, ...values),
      hi = max(domain, 0, ...values)
    const X = (t) => span(t, lo, hi === lo ? 1 : hi, 122, 308)
    let body = values
      .map((v, j) => {
        let y = 24 + 39 * j,
          c = selected.includes(j) ? T : v < 0 ? O : B
        return (
          txt(110, y, names[j], I, 'end', 105) +
          rect(122, y - 10, 186, 20, '#ebeff8') +
          rect(min(X(0), X(v)), y - 10, abs(X(v) - X(0)), 20, c, 3) +
          txt(320, y, v, c, 'start', 76)
        )
      })
      .join('')
    return svg(values.length * 39 + 12, body + line(X(0), 6, X(0), values.length * 39 + 1, I, 1.2))
  }
  function tile(x, y, w, h, v, flag = 0) {
    const bg = ['#e9edf8', B, T, '#ffe4d5', '#f7f9ff'][flag]
    return (
      rect(x, y, w, h, bg, 6, flag === 4 ? L : 'none') +
      txt(x + w / 2, y + h / 2, v, [I, W, W, O, D][flag], 'middle', w - 8)
    )
  }
  // A grid with aligned columns and explicit row labels. Flags mark actual selections.
  function rows(data, flag = () => 0) {
    let out = ''
    for (const [j, [name, ...vs]] of data.entries()) {
      const w = 275 / vs.length,
        y = j * 46 + 6
      out +=
        txt(110, y + 18, name, I, 'end', 106) +
        vs.map((v, k) => tile(120 + k * w, y, w - 5, 36, v, flag(j, k, v))).join('')
    }
    return svg(data.length * 46 + 5, out)
  }
  function tracks(data, caption) {
    const size = max(...data.map((row) => row[1].length)),
      w = 304 / size
    const cells = data
      .map(([label, seq], j) => {
        const y = 34 + j * 42
        return (
          txt(80, y + 16, label, I, 'end', 78) +
          seq
            .map((v, k) =>
              tile(
                88 + k * w,
                y,
                w - 3,
                33,
                v,
                v === '·' ? 4 : v === 'А' || v === 1 ? 1 : v === 'Б' || v === 2 ? 2 : 3,
              ),
            )
            .join('')
        )
      })
      .join('')
    return svg(
      73 + 42 * data.length,
      all(size, (k) => txt(88 + w * (k + 0.5), 15, k, D, 'middle', w - 2, 14)).join('') +
        cells +
        txt(200, 53 + 42 * data.length, caption, I, 'middle', 380),
    )
  }
  // Parallel columns of nodes with explicit edges. A solid path is active.
  function net(columns, edges, labels) {
    const n = columns.length,
      w = n === 2 ? 144 : n === 3 ? 106 : 77
    const count = max(...columns.map((c) => c.length)),
      h = max(132, count * 51)
    const X = (j) => span(j, 0, n - 1, w / 2 + 4, 396 - w / 2),
      Y = (j, k) => 30 + ((k + 0.5) * h) / columns[j].length
    let s = ''
    for (const [j, k, a, b, active = true, weight = 1] of edges) {
      const x = X(j) + w / 2,
        y = Y(j, k),
        u = X(a) - w / 2,
        v = Y(a, b),
        mid = (x + u) / 2
      s += path(
        `M${x} ${y} C${mid} ${y} ${mid} ${v} ${u} ${v}`,
        active ? B : '#aab5cd',
        active ? 2 + min(abs(weight), 1) * 4 : 1.6,
        !active,
      )
    }
    columns.forEach((col, j) => {
      s += txt(X(j), 14, labels[j], D, 'middle', w, 15)
      col.forEach((v, k) => {
        const active = edges.some(
          ([a, b, c, d, on = true]) => on && ((a === j && b === k) || (c === j && d === k)),
        )
        s += tile(X(j) - w / 2, Y(j, k) - 18, w, 36, v, !active ? 4 : j === n - 1 ? 2 : j ? 1 : 0)
      })
    })
    return svg(h + 36, s)
  }
  const merge = (a, out, left = 'Вклады', right = 'Сумма', on = a.map(() => true)) =>
    net(
      [a, [out]],
      a.map((v, j) => [0, j, 1, 0, on[j], 0.45]),
      [left, right],
    )
  const choice = (input, options, k, labels = ['Вход', 'Ветви']) =>
    net(
      [[input], options],
      options.map((v, j) => [0, 0, 1, j, j === k]),
      labels,
    )
  const pairs = (a, b, map, labels) =>
    net(
      [a, b],
      map.map((k, j) => [0, k, 1, j]),
      labels,
    )
  function numberLine(entries, limits, divider) {
    const lo = min(...entries.map((v) => v[1]), ...(limits || [0])),
      hi = max(...entries.map((v) => v[1]), ...(limits || [0]))
    const X = (v) => span(v, lo, hi === lo ? lo + 1 : hi, 112, 307)
    let s = ''
    for (const [j, [l, v]] of entries.entries()) {
      const y = 24 + j * 39,
        c = [B, T, O, D][j % 4]
      s += txt(98, y, l, I, 'end', 95) + line(112, y, 307, y, L, 2)
      if (divider != null) s += line(X(divider), y - 17, X(divider), y + 17, D, 2, true)
      s += dot(X(v), y, c, 7) + txt(320, y, v, c, 'start', 75)
    }
    return svg(
      entries.length * 39 + 43,
      s +
        txt(112, entries.length * 39 + 19, lo, D) +
        txt(307, entries.length * 39 + 19, hi === lo ? lo + 1 : hi, D) +
        line(112, entries.length * 39 + 2, 307, entries.length * 39 + 2, D, 1),
    )
  }
  function partition(parts, names, mark) {
    const total = sum(parts) || 1
    let X = 7,
      body = ''
    for (const [j, v] of parts.entries()) {
      let w = (v * 386) / total,
        c = [B, T, O, D][j]
      body += rect(X, 11, w, 48, c, 0)
      if (w > 41) body += txt(X + w / 2, 35, v, W, 'middle', w - 5)
      X += w
      body +=
        rect(15, 86 + 32 * j, 15, 15, c, 3) +
        txt(42, 93 + 32 * j, names[j], I, 'start', 240) +
        txt(380, 93 + 32 * j, v, c, 'end', 85)
    }
    if (mark != null) body += line(7 + 386 * mark, 4, 7 + 386 * mark, 69, I, 3)
    return svg(80 + parts.length * 32, body)
  }

  // Vectors, matrices, derivatives
  def(
    [1, 155, 164, 168, 170, 348],
    'Куда направлены стрелки?',
    (x, r, i) =>
      i === 1 && x === -2
        ? 'Оранжевая точка попала точно в начало. Стрелки встретились под прямым углом. Оба произведения ненулевые, но −2 и +2 погасили друг друга.'
        : 'Синяя стрелка задаёт направление отсчёта. Пунктир идёт от зелёного конца до его проекции на синюю прямую. Если проекция попала за начало, произведение отрицательно.',
    (x, r, i) => {
      let [a, b] = {
        1: [
          [1, 2],
          [x, 1],
        ],
        155: [[0.8, 0.2], r[0]],
        164: [
          [1, 0],
          [x, 1],
        ],
        348: [
          [0.6, 0.8],
          [1, x],
        ],
      }[i] || [
        [1, 2],
        [1, x / 2],
      ]
      const d = dotProduct(a, b),
        p = a.map((t) => (t * d) / dotProduct(a, a)),
        g = geometry([a, b, p])
      g.join([0, 0], p, D, true)
      g.join(b, p, O, true)
      g.vec([0, 0], b, T)
      g.vec([0, 0], a, B)
      g.point(p, O, 4)
      if (i === 1 && x === -2) {
        g.join([0.1, 0.2], [-0.1, 0.3], O)
        g.join([-0.1, 0.3], [-0.2, 0.1], O)
      }

      return g.end(`${fmt(a)} · ${fmt(b)} = ${fmt(d)}`)
    },
  )
  function dotProduct(a, b) {
    return a[0] * b[0] + a[1] * b[1]
  }
  def(
    [2, 3, 4, 5],
    'Можно ли срезать путь?',
    'Синим показаны два участка по осям. Зелёная диагональ соединяет те же концы. Её квадрат равен сумме квадратов участков. Смени знак вертикального смещения и сравни длины.',
    (x, r, i) => {
      const start = i < 4 ? [0, 0] : [1, 2],
        p = [start[0] + 3, start[1]],
        end = [p[0], x],
        g = geometry([start, p, end])
      g.join(start, p)
      g.join(p, end)
      g.join(start, end, T, true)
      g.point(start, B)
      g.point(end)
      return g.end(`По осям ${fmt(3 + abs(x - p[1]))}   ·   прямо ${fmt(Math.hypot(3, x - p[1]))}`)
    },
  )

  // All operands share a baseline. Each trace uses the same inputs as the slider.
  function bracket(cx, cy, data, role = () => 0, width = 44) {
    const n = data[0].length,
      h = data.length * 36,
      a = cx - (width * n) / 2,
      b = cx + (width * n) / 2,
      t = cy - h / 2
    let body = path(`M${a + 2} ${t}h-6v${h}h6 M${b - 2} ${t}h6v${h}h-6`, I, 1.5)
    data.forEach((row, j) =>
      row.forEach((v, k) => {
        const x = a + k * width,
          y = t + j * 36,
          type = role(j, k)
        if (type) body += rect(x, y + 2, width, 32, ['', '#dfebff', '#ccf2e7', '#ffe5c4'][type], 2)
        body += txt(x + width / 2, y + 18, v, [I, '#1e50ae', '#006458', '#8c3904'][type], 'middle', width - 5, 18)
      }),
    )
    return body
  }
  def(
    [8, 9],
    'Где окажется выбранная ячейка?',
    (x, r, i) =>
      i === 9
        ? 'Число переезжает из строки 1 в столбец 1. Его прежний номер столбца становится номером строки. Сравни адреса под матрицами.'
        : x >= 3
          ? 'У строки всего три столбца с индексами 0, 1 и 2. Запрос отклонён до чтения массива.'
          : 'Сначала пропускаем целую строку из трёх чисел. Номер столбца показывает, сколько позиций остаётся пройти от четвёрки.',
    (x, r, i) => {
      const a = [
        [1, 2, 3],
        [4, 5, 6],
      ]
      const source = bracket(i === 9 ? 98 : 200, 85, a, (j, k) => (j === 1 && k === x ? 1 : 0), 49)
      if (i === 9)
        return svg(
          227,
          source +
            txt(98, 17, 'A  ·  2 × 3') +
            txt(310, 17, 'Aᵀ  ·  3 × 2') +
            arrow(185, 85, 224, 85, D, 2) +
            bracket(
              310,
              85,
              [
                [1, 4],
                [2, 5],
                [3, 6],
              ],
              (j, k) => (j === x && k === 1 ? 2 : 0),
              49,
            ) +
            txt(98, 164, `A[1, ${x}] = ${r[0]}`, B) +
            txt(310, 164, `Aᵀ[${x}, 1] = ${r[0]}`, T) +
            txt(200, 204, `Индекс в памяти   ${x} × 2 + 1 = ${r[2]}`, I, 'middle', 370),
        )
      return svg(
        248,
        source +
          txt(200, 19, `Строка 1   ·   столбец ${x}`, I, 'middle', 320) +
          txt(
            200,
            146,
            x >= 3 ? 'Вне границ строки' : `Индекс   1 × 3 + ${x} = ${r[1]}`,
            x >= 3 ? O : I,
            'middle',
            345,
          ) +
          bracket(200, 191, [a.flat()], (_, k) => (k === r[1] ? 2 : 0), 54) +
          all(6, (k) => txt(65 + 54 * k, 226, k, D)).join(''),
      )
    },
  )
  def(
    [10, 11, 114, 167],
    'Как изменение x дойдёт до выхода?',
    (x, r, i) =>
      i === 11
        ? 'Меняем только A[0, 0]. В левом столбце B у x множитель 5, в правом — 6. Вторая строка результата не зависит от x, потому что её множители слева всегда 3 и 4.'
        : i === 167
          ? 'Первая строка обнуляет вклад второго признака. Вторая делит этот признак пополам. Меняй x и следи за второй координатой запроса.'
          : i === 114
            ? 'Первый нейрон умножает второй признак на 2, а второй нейрон берёт его без изменения. На сколько вырастет каждый ответ, если прибавить к x единицу?'
            : 'Сравни две строки. В первой x входит с множителем 1, во второй — с множителем 3. Синим отмечены слагаемые с x.',
    (x, r, i) => {
      const matrix = i === 11
      const left = matrix
        ? [
            [x, 2],
            [3, 4],
          ]
        : i === 167
          ? [
              [1, 0],
              [0, 0.5],
            ]
          : i === 114
            ? [
                [1, 2],
                [-1, 1],
              ]
            : [
                [1, 2],
                [3, 4],
              ]
      const right = matrix
        ? [
            [5, 6],
            [7, 8],
          ]
        : i === 10
          ? [[x], [6]]
          : [[1], [x]]
      const result = matrix ? r.slice(2) : r[2].map((n) => [n])
      const row = (v, j) => {
        const y = 162 + 42 * j
        return (
          txt(53, y, matrix ? `C[0, ${j}]` : `y[${j}]`, I) +
          txt(106, y, '=', D) +
          txt(147, y, v[0], matrix || i === 10 ? B : I, 'middle', 57, 18) +
          txt(194, y, '+', D) +
          txt(239, y, v[1], !matrix && i !== 10 ? B : I, 'middle', 56, 18) +
          txt(285, y, '=', D) +
          txt(335, y, r[2][j], O, 'middle', 70, 18)
        )
      }
      return svg(
        232,
        txt(60, 18, 'A') +
          txt(196, 18, matrix ? 'B' : 'Вход') +
          txt(337, 18, matrix ? 'C' : i === 167 ? 'Запрос y' : 'Выход y') +
          bracket(60, 78, left, (j, k) => (matrix && j === 0 && k === 0 ? 1 : 0), 47) +
          txt(129, 78, '×', D) +
          bracket(196, 78, right, (j) => (!matrix && j === (i === 10 ? 0 : 1) ? 1 : 0), 46) +
          txt(264, 78, '=', D) +
          bracket(337, 78, result, (j) => (!matrix || !j ? 3 : 0), 50) +
          line(20, 133, 380, 133, L, 1) +
          row(r[0], 0) +
          row(r[1], 1),
      )
    },
  )

  def(
    124,
    'Какой путь ведёт от a к сумме?',
    'В верхней ветви увеличение a на единицу прибавит x, в нижней прибавит 6. Остальные слагаемые от a не зависят. Попробуй x = −6 и проследи взаимное погашение.',
    (x, r) =>
      net(
        [['a = 1'], r[0], r[1], [r[2]]],
        [
          [0, 0, 1, 0],
          [0, 0, 1, 1],
          [1, 0, 2, 0],
          [1, 1, 2, 1],
          [2, 0, 3, 0],
          [2, 1, 3, 0],
        ],
        ['Вход', 'Выходы', 'Наклоны', 'Сумма'],
      ),
  )
  def(
    316,
    'Что посчитало каждое устройство?',
    'Устройство А берёт первый столбец и умножает его на x. Устройство Б независимо вычисляет второй вклад. Затем для каждой координаты складываются два результата.',
    (x, r) =>
      net(
        [['А · × ' + fmt(x), 'Б · × 6'], r.slice(0, 2), r[2]],
        [
          [0, 0, 1, 0],
          [0, 1, 1, 1],
          [1, 0, 2, 0],
          [1, 0, 2, 1],
          [1, 1, 2, 0],
          [1, 1, 2, 1],
        ],
        ['Устройства', 'Вклады', 'Выходы'],
      ),
  )
  def(
    12,
    'Где сходятся два условия?',
    'По горизонтали a, по вертикали b. Синяя линия даёт b = x − a, пунктирная даёт b = a − 1. Только в точке пересечения выполняются оба равенства.',
    (x, [, a, b]) => {
      const g = plane(a - 4, a + 4, b - 4, b + 4)
      g.curve((t) => x - t)
      g.curve((t) => t - 1, D, true)
      g.point([a, b])
      return g.end(`a = ${fmt(a)}    b = ${fmt(b)}`)
    },
  )
  def(
    [14, 18, 123],
    'Из двух точек в наклон',
    'На синей параболе выбраны две точки. Оранжевый отрезок соединяет их. Раздели изменение высоты на расстояние по горизонтали. Пунктир показывает наклон в самой точке.',
    (x, r, i) => {
      const q = i === 14 ? 3 : x,
        h = i === 18 ? 0.1 : i === 14 ? x : 1,
        mid = i === 18 ? 3 : 0
      const f = (t) => (t - mid) ** 2,
        a = i === 14 ? q : q - h,
        b = q + h,
        lo = q - 2 * h,
        hi = q + 2 * h
      const tangent = (t) => f(q) + 2 * (q - mid) * (t - q)
      const g = plane(lo, hi, min(tangent(lo), tangent(hi), f(q)), max(f(lo), f(hi)))
      g.curve(f)
      g.curve(tangent, D, true)
      g.join([a, f(a)], [b, f(b)], O)
      g.point([a, f(a)], O)
      g.point([b, f(b)], O)
      return g.end(`Наклон отрезка ${fmt((f(b) - f(a)) / (b - a))}`)
    },
  )
  def(
    [15, 17, 19],
    'В какую сторону убывают потери?',
    'Эллипсы соединяют точки с одинаковым значением функции. В центре минимум. Стрелка показывает один пробный шаг против градиента с коэффициентом 0.1. По вертикали функция круче.',
    (x, r, i) => {
      const p = i === 15 ? [2, x] : [x - 2, 1],
        v = [p[0] * 0.8, p[1] * 0.4],
        d = max(3, Math.hypot(p[0], sqrt(3) * p[1]))
      const g = plane(-d, d, -d * 0.62, d * 0.62, true)
      for (let t of [0.25, 0.5, 0.75, 1])
        g.add(
          `<ellipse cx="${g.X(0)}" cy="${g.Y(0)}" rx="${g.X(t * d) - g.X(0)}" ry="${g.Y(0) - g.Y((t * d) / sqrt(3))}" fill="none" stroke="#9faeeb" stroke-width="1.6"/>`,
        )
      g.vec(p, v)
      g.point(p, B, 4)
      g.point(v, T, 4)
      return g.end('Оси показывают смещения от минимума')
    },
  )
  def(
    [16, 110, 111, 112, 113, 120, 328],
    'Как расходятся и сходятся пути?',
    'Читай слева направо по линиям. Если один узел использован дважды, при движении назад в нём складываются оба вклада. Для последовательных операций наклоны перемножаются.',
    (x, r, i) => {
      if (i === 110 || i === 111 || i === 112 || i === 120) {
        const v = i === 110 ? r[1] : i === 111 ? [1, 1] : i === 112 ? r[1] : r[1]
        return net(
          [[i === 120 ? 'a = 2' : i === 110 || i === 111 ? 'a = ' + fmt(r[0]) : x], v, [sum(v)]],
          [
            [0, 0, 1, 0],
            [0, 0, 1, 1],
            [1, 0, 2, 0],
            [1, 1, 2, 0],
          ],
          ['Узел', i === 110 ? 'Копии' : 'Вклады', 'Сумма'],
        )
      }
      const a = i === 16 ? [x, r[0], r[0] ** 2] : i === 113 ? [x, r[0], r[1]] : [x, r[1], r[0]]
      return net(
        a.map((v) => [v]),
        [
          [0, 0, 1, 0],
          [1, 0, 2, 0],
        ],
        i === 16
          ? ['Вход', '×2 + 1', 'Квадрат']
          : i === 113
            ? ['Вход', '2x²', 'tanh']
            : ['Сохранён', 'Заново ×2', 'Квадрат'],
      )
    },
  )
  def(
    [20, 21, 22, 24, 47, 49, 125],
    'Где окажется вес после шага?',
    'По горизонтали вес, по вертикали потери. Кружки показывают посещённые точки. Прямая стрелка соединяет старый вес с новым. Сравни их высоты, особенно при перелёте через минимум.',
    (x, r, i) => {
      const f = i === 22 ? (t) => t ** 4 - 2 * t * t : i === 125 ? (t) => (x * t - 2) ** 2 : (t) => (t - 3) ** 2
      const pts =
        i === 21 ? [0, r[0], r[1]] : [i === 22 || i === 49 ? x : 0, i === 125 ? r[2] : i === 24 ? r[0] : r[1]]
      const lo = min(i === 22 ? -1.5 : -1, ...pts),
        hi = max(i === 22 ? 1.5 : 5, ...pts)
      const g = plane(lo, hi, i === 22 ? -1.2 : 0, max(f(lo), f(hi)))
      g.curve(f)
      pts.forEach((v, j) => {
        if (j) g.vec([pts[j - 1], f(pts[j - 1])], [v, f(v)], O)
        g.point([v, f(v)], j === pts.length - 1 ? T : O)
      })
      return g.end('Вес   ' + pts.map(fmt).join(' → '))
    },
  )
  def(
    [23, 118, 327],
    'Могут ли вклады погасить друг друга?',
    'Длина полосы показывает модуль. Влево от нуля идёт отрицательная часть. В общей группе каждый объект даёт один голос, даже когда размеры микрогрупп различаются.',
    (x, r, i) => {
      const v = i === 23 ? r[1] : i === 118 ? [2, x] : [2, 4, x]
      return bars([...v.map((_, j) => 'Объект ' + j), 'Среднее'], [...v, mean(v)], [v.length])
    },
  )

  // Counts, statistics, splits, validation
  def(
    [25, 26],
    'Каким множеством делим?',
    (x, r, i) =>
      i === 26
        ? 'Независимость здесь означала бы одинаковую долю A в обеих строках. Сравни число A среди восьми B и среди остальных двенадцати.'
        : 'Каждая клетка — один случай. В первой строке все восемь случаев B. Заливка A в этой строке показывает пересечение. Для условной доли учитываются только эти восемь мест.',
    (x, r, i) => {
      const cell = (y, j, n, isin) =>
        tile(84 + j * 26, y, 23, 32, j < n ? 'A' : isin ? 'B' : '·', j < n ? (isin ? 2 : 1) : 0)
      return svg(
        144,
        txt(73, 24, 'B', I, 'end') +
          txt(73, 67, 'Вне B', I, 'end') +
          all(8, (j) => cell(8, j, x, true)).join('') +
          all(12, (j) => cell(51, j, i === 26 ? 10 - x : 0, false)).join('') +
          txt(
            200,
            114,
            i === 25 ? 'Вне B признак A неизвестен' : `Вместе ${x} из 20, при независимости 4`,
            I,
            'middle',
            380,
          ),
      )
    },
  )
  def(
    27,
    'Какие письма попали под фильтр?',
    'Обе ветви сходятся в папке отмеченных писем. Даже при неизменной чувствительности фильтра состав этой папки зависит от доли спама.',
    (x, [a, b]) =>
      net(
        [[`Спам ${x}`, `Другие ${100 - x}`], [a, b], [a + b]],
        [
          [0, 0, 1, 0],
          [0, 1, 1, 1],
          [1, 0, 2, 0],
          [1, 1, 2, 0],
        ],
        ['Из 100', 'Отмечены', 'Вместе'],
      ),
  )
  def(
    [28, 209, 211],
    'Что вносит каждое слагаемое?',
    (x, r, i) =>
      i === 28
        ? 'У каждого выигрыша есть вес. Сложи длины с учётом знака. Среднее может оказаться между двумя возможными выплатами.'
        : i === 209
          ? 'Сигнал и шум взвешены отдельно. Отрицательный вклад шума тянет результат влево.'
          : 'Сначала убираем оценку шума. Затем делим остаток на 0.6, поэтому ошибка в остатке усиливается.',
    (x, r, i) =>
      i === 28
        ? bars(['Успех', 'Неудача', 'Среднее'], r, [2])
        : i === 209
          ? bars(['Сигнал', 'Шум', 'Смесь'], [...r[1], r[2]], [2])
          : bars(['Смесь', 'Шум × 0.8', 'Остаток', 'Сигнал'], [0.64, ...r], [3]),
  )
  def(
    [29, 59, 60, 207, 219, 239, 240, 349],
    'Кто проходит границу?',
    (x, r, i) =>
      ({
        29: 'Побеждают пробы строго левее пунктира. Между двумя пробами доля побед постоянна.',
        219: 'Исследуем только слева от порога. Равенство оставляет привычное действие.',
        349: 'Одно и то же условие может сработать в нескольких несвязанных контекстах.',
        239: 'Правее пунктира срабатывает сигнал. Равенства ещё недостаточно.',
        240: 'Лимит задержки независим от сдвига данных. Следи за расстоянием до 40 мс.',
      })[i] ||
      'Пунктир задаёт порог. Всё справа, включая саму границу, проходит проверку. Пересечение границы меняет решение скачком.',
    (x, r, i) => {
      const [v, t, names] = {
        29: [[0.1, 0.3, 0.6, 0.8], x],
        59: [[0.2, 0.55, 0.8], x],
        60: [[r[2]], x, ['Прогноз']],
        207: [[x], 0.5, ['Балл']],
        219: [[0.1, 0.3, 0.7], x],
        239: [[x], 0.2, ['Сдвиг']],
        240: [[x], 40, ['p95, мс']],
        349: [[9, 8, x], 7, ['Рим', 'Омск', 'Скобки']],
      }[i]
      return numberLine(
        v.map((a, j) => [names?.[j] || 'Проба ' + j, a]),
        [0, max(1, t)],
        t,
      )
    },
  )
  def(
    [30, 31, 32, 36, 88, 105, 221, 249],
    'Как одна точка сдвигает центр?',
    'Три наблюдения лежат на общей шкале. Пунктир отмечает среднее. Сравни, как следуют за крайней точкой среднее и середина отсортированного ряда.',
    (x, r, i) => {
      let a = i === 105 || i === 221 ? [1, 2, x] : i === 249 ? [1, 3, x] : [2, 4, x]
      const u = mean(a)
      return numberLine(
        [...a.map((v, j) => ['Точка ' + j, v]), ['Среднее', u], ['Медиана', a.sort((a, b) => a - b)[1]]],
        [],
        u,
      )
    },
  )
  def(
    33,
    'Между какими индексами попала доля?',
    'Вертикальная черта отмечает дробный индекс. По правилу урока берём ближайший индекс слева, включая совпадение. Между соседними отметками результат постоянный.',
    (x, [p, j]) =>
      svg(
        132,
        line(42, 57, 358, 57, D) +
          all(
            5,
            (k) =>
              txt(42 + 79 * k, 22, k, D) +
              dot(42 + 79 * k, 57, j === k ? T : B) +
              txt(42 + 79 * k, 98, k * 2 + 1, j === k ? T : I),
          ).join('') +
          line(42 + 79 * p, 36, 42 + 79 * p, 75, O, 3),
      ),
  )
  def(
    34,
    'Как сужается доверительный интервал?',
    'Черта тянется от нижней оценки до верхней. Пунктир отмечает одно и то же среднее. Для уменьшения ширины вдвое размер выборки приходится увеличить вчетверо.',
    (x, r, i, run) =>
      svg(
        192,
        [25, 100, 400]
          .map((n, j) => {
            const X = (v) => 110 + (v - 4) * 138,
              y = 30 + j * 53,
              [a, b] = run(n)[2],
              c = n === x ? T : B
            return (
              txt(86, y, 'n = ' + n, c, 'end') +
              line(X(a), y, X(b), y, c, n === x ? 7 : 3) +
              [a, b].map((v) => line(X(v), y - 9, X(v), y + 9, c, 2)).join('')
            )
          })
          .join('') +
          line(248, 5, 248, 153, D, 2, true) +
          [4, 5, 6].map((v, j) => txt(110 + j * 138, 175, v)).join(''),
      ),
  )
  def(
    [35, 85, 86],
    'Откуда взялась копия?',
    'У каждого места справа есть ссылка на исходную строку. Две линии из одной точки означают повторный выбор. К строке без линии не обращались.',
    (x, r, i) =>
      pairs(
        i === 35 ? [2, 4, 6] : i === 85 ? ['A', 'B', 'C'] : [0, 1, 1],
        r[0],
        [0, x, i === 86 ? 1 : 2],
        ['Источник', 'Выборка'],
      ),
  )
  def(
    [37, 38, 46, 227, 228, 229, 230, 231, 233, 235, 360],
    'До какого шага дошли данные?',
    'Следи за полями слева направо. После разделения проверяем назначение и тип. При отказе ветвь заканчивается до вычисления ответа.',
    (x, r, i) => {
      const specs = {
        37: [['feature', 'target'], r[0], ['Заголовок', 'Поля']],
        38: [['число', 'цвет'], r[0], ['Типы', 'Поля']],
        46: [['Цифры'], [x], ['Формат', 'Ввод']],
        227: [['v1'], [x], ['Поддержка', 'В файле']],
        228: [
          [x, 1],
          [r[0], 1],
          ['Поля', 'Чтение'],
        ],
        229: [String(x).split(' '), [r[0], ...[r[1]].flat(), r[2]], ['Исходное', 'После']],
        230: [['v1', 'вес', 'сдвиг'], String(x).split(' '), ['Ожидаем', 'Прочитано']],
        231: [
          ['feature', x],
          ['prediction', r[1]],
          ['CSV', 'Результат'],
        ],
        233: [
          [1, x, 3],
          ['1', r[0], 3],
          ['Строки 2–4', 'Чтение'],
        ],
        235: [[1, x], x === 'bad' ? [3, 'стоп'] : [3, 2 * Number(x) + 1], ['Вход', '2t + 1']],
        360: [['add', 'число', 'число'], r[0], ['Ожидаем', 'Команда']],
      }
      const [a, b, names] = specs[i]
      return net(
        [a, b],
        all(min(a.length, b.length), (k) => [
          0,
          k,
          1,
          k,
          i === 37 || i === 227
            ? a[k] === b[k]
            : i === 230 || i === 360
              ? k !== 0 || a[k] === b[k]
              : i === 228
                ? k !== 0 || x !== 'NaN'
                : i === 38 || i === 46
                  ? k !== 0 || r[i === 38 ? 1 : 0] === 'да'
                  : i === 233
                    ? k !== 1 || x !== 'oops'
                    : i === 235
                      ? k !== 1 || x !== 'bad'
                      : true,
        ]),
        names,
      )
    },
  )
  def(
    [39, 95, 96],
    'Какие строки оставили для проверки?',
    (x, r, i) =>
      i === 39
        ? 'Первые шесть строк задают параметры. Две следующие помогают выбрать вариант, последние две оценивают его один раз.'
        : i === 95
          ? 'Каждая колонка — исходная строка. В каждом проходе одна пара уходит на проверку, в остальных она доступна для обучения.'
          : 'Сравни долю плюсов в каждой группе. Одинаковый размер групп сам по себе не сохраняет долю.',
    (x, r, i) => {
      if (i === 39)
        return tracks(
          [
            ['Строки', Array.from('ААААААББВВ')],
            ['Выбор', all(10, (j) => (j === x ? '↑' : '·'))],
          ],
          'А учит  ·  Б выбирает  ·  В проверяет',
        )
      if (i === 96)
        return rows(
          [
            ['Группа 1', ...all(4, (j) => (j < x ? '+' : '−'))],
            ['Группа 2', ...all(4, (j) => (j < 4 - x ? '+' : '−'))],
          ],
          (j, k, v) => (v === '+' ? 1 : 0),
        )
      return tracks(
        all(3, (k) => [(k === x ? '→ ' : '') + 'Шаг ' + k, all(6, (j) => (j % 3 === k ? 'Б' : 'А'))]),
        'А обучение   ·   Б проверка',
      )
    },
  )
  def(
    40,
    'Какое число заполнит пропуск?',
    'В отсортированной четвёрке две центральные позиции. Здесь договорились выбирать правую из них, поэтому в ответе всегда одна из обучающих величин.',
    (x, r) =>
      rows(
        [
          ['Индекс', 0, 1, 2, 3],
          ['По порядку', ...r[0]],
          ['Пропуск', r[2]],
        ],
        (j, k) => (j === 2 ? 2 : k === 2 ? 1 : 0),
      ),
  )
  def(
    [41, 152, 153, 154],
    'Что выбирает номер в словаре?',
    'Сплошная линия ведёт к выбранной записи. Одинаковые слова попадают в одну строку. Резервный номер для неизвестного слова имеет смысл только там, где он предусмотрен.',
    (x, r, i) => {
      const choices =
        i === 41
          ? ['другое', 'А', 'Б']
          : i === 152
            ? r[0]
            : i === 153
              ? ['другое', 'кот']
              : ['[0, 0]', '[0.8, 0.2]', '[0.7, 0.3]']
      return choice(x, choices, i === 41 ? r[1] : i === 152 ? r[1] - 1 : i === 153 ? Number(x === 'кот') : r[0], [
        'Слово',
        i === 154 ? 'Вектор' : 'Записи',
      ])
    },
  )
  def(
    [42, 43, 98],
    'Через какую стрелку просочится проверка?',
    'Пунктиром отмечена связь, которую надо исключить. Параметр обработки вычисляется только на обучении. Затем к нему можно подставить проверочный пример.',
    (x, r, i) => {
      const a = i === 42 ? [1, 2, 3] : i === 43 ? [2, 4] : [1, 2, 9].filter((v) => v !== x)
      return merge([...a, 'Проверка ' + x], mean(a), 'Наблюдения', 'Центр', [...a.map(() => true), false])
    },
  )
  def(
    44,
    'Когда две последовательности совпадут?',
    'Каждая стрелка времени означает ещё одно применение правила. Сравни старты 1 и 8. Остаток от деления стирает разницу уже в первой точке.',
    (x, r, i, run) =>
      trend(
        [0, 1, 2, 3],
        [
          [1, ...run(1)],
          [x, ...r],
        ],
        1,
        'Сплошная от 1 · пунктир от x',
      ),
  )
  def(
    48,
    'Могут ли разные буквы дать один код?',
    'Посмотри, куда ведут две линии. Остаток хранит только последнюю цифру. Чтобы подтвердить равенство самих записей, придётся сравнить исходный текст.',
    (x, r) =>
      net(
        [
          ['A · 65', x + ' · ' + r[0]],
          [5, 6],
        ],
        [
          [0, 0, 1, 0],
          [0, 1, 1, r[1] - 5],
        ],
        ['Буква и код', 'Остаток'],
      ),
  )
  def(
    [45, 70, 77, 87, 902],
    'Кого больше в группе?',
    'Каждая часть полосы пропорциональна числу примеров или голосов. Сравни границу частей с отметкой половины. Самый частый класс не обязан подходить каждому объекту.',
    (x, r, i) => {
      const n = i === 70 || i === 77 ? 10 : 5
      return partition(
        [x, n - x],
        i === 77 ? ['Код', 'Остальные'] : i === 902 ? ['Спам', 'Обычные'] : ['За 1', 'За 0'],
        0.5,
      )
    },
  )
  // Regression and classification
  def(
    [50, 51],
    'Насколько дорог большой промах?',
    'Синяя кривая показывает квадрат ошибки, пунктирная — модуль. Точки поставлены при одной ошибке x. При |x| больше единицы квадрат растёт быстрее.',
    (x) => {
      const a = max(2, abs(x)),
        g = plane(-a, a, 0, a * a)
      g.curve(sq)
      g.curve(abs, D, true)
      g.point([x, sq(x)], B)
      g.point([x, abs(x)], T)
      return g.end('Ошибка → цена одного промаха')
    },
  )
  def(
    [52, 54, 55, 115, 903],
    'Как вход попадает на прямую?',
    (x, r, i) =>
      i === 55
        ? 'Пунктир ведёт от прогноза к цели. Попробуй x = 0. На вертикальной оси высоту задаёт только смещение.'
        : i === 903
          ? 'Синяя прямая проходит через обе обучающие точки. Горизонтальный пунктир даёт постоянный прогноз 5. Сравни высоты с целью 6.'
          : 'По горизонтали вход, по вертикали прогноз. При нулевом входе виден сдвиг. Прибавь к входу единицу и измерь изменение высоты.',
    (x, r, i) => {
      let f = i === 903 ? (t) => t - 6 : i === 55 || i === 115 ? (t) => 3 * t + 1 : (t) => 2 * t + 1
      const a = i === 903 ? 9 : min(-1, x),
        b = i === 903 ? 13 : max(3, x),
        g = plane(a, b, i === 903 ? 2 : f(a), f(b))
      g.curve(f)
      if (i === 903) g.curve(() => 5, D, true)
      for (let v of i === 54 ? [1, 2] : i === 903 ? [10, 12] : []) g.point([v, f(v)], B)
      const y = i === 55 ? 5 : i === 903 ? 6 : 0
      g.join([x, y], [x, f(x)], O, true)
      if (y) g.point([x, y], O)
      g.point([x, f(x)])
      return g.end('x = ' + fmt(x) + ' → ' + fmt(f(x)))
    },
  )
  def(
    53,
    'Когда выгоднее маленький вес?',
    'При движении вправо растёт цена квадрата веса. Синяя линия для веса 1 поднимается положе пунктирной для веса 3. Сравни нижнюю из двух точек.',
    (x) => {
      const g = plane(0, max(0.25, x), 0, 1 + 9 * max(0.25, x))
      g.curve((t) => 1.5 + t)
      g.curve((t) => 1 + 9 * t, D, true)
      g.point([x, 1.5 + x], B)
      g.point([x, 1 + 9 * x], T)
      return g.end('Цена квадрата → ошибка со штрафом')
    },
  )
  def(
    [56, 58, 144, 146, 260, 283],
    'Где меняется пропускаемая доля?',
    'Горизонталь показывает оценку до сигмоиды (sigmoid). При нуле проходит половина. Далеко от нуля даже заметный сдвиг оценки мало меняет долю.',
    (x, r, i) => {
      const v = i === 58 ? r[0] : i === 260 ? r[0] : i === 283 ? r[1] : x
      return graph(min(-6, v), max(6, v), sig, v, 'Оценка ' + fmt(v) + ' → доля ' + fmt(sig(v)))
    },
  )
  def(
    [57, 158, 159],
    'Какой штраф даст малая вероятность?',
    'По горизонтали вероятность правильного ответа. Кривая показывает −ln(p) для одного ответа. При p = 1 штраф равен нулю, вблизи нуля он быстро растёт.',
    (x, r, i) => {
      const p = i === 57 ? 1 - x : x
      return graph(
        0.001,
        1,
        (t) => -log(t),
        p,
        'p = ' + fmt(p) + ' → ' + fmt(-log(p)),
        null,
        i === 57 ? [] : [[0.5, -log(0.5)]],
      )
    },
  )
  def(
    [61, 62, 63, 64, 65, 66, 67],
    'Какие клетки вошли в оценку?',
    (x, r, i) =>
      'Строка — реальный класс, столбец — прогноз. ' +
      ({
        61: 'Ложная тревога FP находится в нижней левой клетке.',
        62: 'Сдвиг порога перемещает наблюдения между столбцами, сохраняя суммы строк.',
        63: 'Сложи диагональ и раздели на все четыре наблюдения.',
        64: 'Выбран первый столбец. Какая доля его случаев попала в верхнюю клетку?',
        65: 'Выбрана первая строка. Какая доля её случаев осталась в левом столбце?',
      }[i] || 'Для F1 клетка TN не нужна. Верный плюс TP в числителе и знаменателе учитывается дважды.'),
    (x, r, i) => {
      const keep = { 61: [2], 62: [0, 1, 2, 3], 63: [0, 3], 64: [0, 2], 65: [0, 1] }[i] || [0, 1, 2]
      const ns = ['TP', 'FN', 'FP', 'TN']
      let s =
        txt(167, 20, 'Прогноз 1') +
        txt(312, 20, 'Прогноз 0') +
        txt(89, 80, 'Факт 1', I, 'end') +
        txt(89, 164, 'Факт 0', I, 'end')
      ns.forEach((v, j) => {
        const m = r[1].filter((t) => t === v).length,
          a = (j % 2) * 145 + 100,
          b = floor(j / 2) * 84 + 40,
          ok = keep.includes(j)
        s +=
          rect(a, b, 135, 78, ok ? (m ? '#dae2ff' : '#eef1ff') : W, 9, ok ? B : L) +
          txt(a + 67, b + 20, v, ok ? B : D) +
          txt(a + 67, b + 51, m, I, 'middle', 90, 25)
      })
      return svg(226, s)
    },
  )
  def(
    68,
    'Как меняется площадь ROC?',
    'По горизонтали доля минусов, принятых за плюсы, по вертикали доля найденных плюсов. Снижай порог от самой большой оценки. При ничьей обе координаты меняются одновременно.',
    (x, r) => {
      const g = plane(0, 1, 0, 1),
        scores = [x, 0.2, 0.6]
      let a = [0, 0]
      for (const z of [...new Set(scores)].sort((a, b) => b - a)) {
        const b = [a[0] + [0.2, 0.6].filter((v) => v === z).length / 2, a[1] + Number(z === x)]
        g.add(
          `<polygon points="${g.X(a[0])},200 ${g.X(a[0])},${g.Y(a[1])} ${g.X(b[0])},${g.Y(b[1])} ${g.X(b[0])},200" fill="#cfdafa"/>`,
        )
        g.join(a, b)
        g.point(b)
        a = b
      }
      return g.end('Площадь под линией = ' + fmt(r[1]))
    },
  )
  def(
    69,
    'Где растёт полнота?',
    'По горизонтали полнота, по вертикали точность. Каждый найденный плюс добавляет ширину ½. Высота равна точности именно на месте находки, так что площади складываются в среднюю точность.',
    (x, r) => {
      const g = plane(0, 1, 0, 1)
      r.slice(0, 2).forEach((v, j) =>
        g.add(
          rect(g.X(j * 0.5), g.Y(v), 149, 184 * v, j ? T : B, 0) + txt(g.X(0.25 + j * 0.5), g.Y(v) + 20, v, W),
        ),
      )
      return g.end('Слева находка 1   ·   справа находка ' + x)
    },
  )
  def(
    [71, 72, 75, 901, 243, 271],
    'Кто ближе к запросу?',
    'Все метки на общей шкале расстояний от запроса. Чем левее, тем ближе. Поменяй вход и проверь, сохраняется ли лидер.',
    (x, r, i) => {
      const [a, b] =
        i === 71
          ? r[0].map(abs)
          : i === 72 || i === 75
            ? r[1].map(sqrt)
            : i === 901 || i === 243
              ? r[0].map(abs)
              : r[0]
      return numberLine([
        ['Запрос', 0],
        [i === 271 ? 'Центр 0' : i === 243 ? 'Цифра 0' : 'А', a],
        [i === 271 ? 'Центр 10' : i === 243 ? 'Цифра 1' : 'Б', b],
      ])
    },
  )
  def(
    73,
    'Где кончается круг соседей?',
    'Для рисунка расстояния заменены номерами мест. Круг берёт первые x по близости. Сосчитай единицы только внутри круга.',
    (x) =>
      svg(
        246,
        all(5, (j) => dot(200, 122, 'none', (j + 1) * 20, j + 1 === x ? B : L)).join('') +
          dot(200, 122, I) +
          [1, 0, 0, 1, 1]
            .map((v, j) => {
              const a = 200 + Math.cos(j * 2.35) * (20 * j + 12),
                b = 122 + Math.sin(j * 2.35) * (20 * j + 12)
              return dot(a, b, j < x ? T : D, 12) + txt(a, b, v, W)
            })
            .join(''),
      ),
  )
  def(
    [74, 248, 268],
    'Сколько работы приходится на данные?',
    (x, r, i) =>
      i === 74
        ? 'Каждая точка требует просмотра всех её координат. Второй запрос повторяет столько же работы.'
        : i === 248
          ? 'Последние входы заняты нулями для выравнивания ширины. Умножения этих позиций всё равно попадают в стоимость слоя.'
          : 'При объединении операций промежуточный массив не нужно записывать и читать ещё раз. Сравни число обращений.',
    (x, r, i) =>
      i === 74
        ? bars(['Одна точка', 'Запрос', 'Два запроса'], [x, ...r], [2])
        : i === 248
          ? partition([x, r[0]], ['Активные входы', 'Дополнение'])
          : bars(['Два ядра', 'Одно ядро'], r.slice(0, 2), [1]),
  )
  def(
    [76, 79, 165, 184, 192, 244, 242],
    'Кто впереди по оценке?',
    'Шкала общая для всех кандидатов. Важен порядок оценок. Если лучшие значения равны, выбор зависит от правила разрешения ничьей.',
    (x, r, i) => {
      const v =
        i === 76
          ? r.slice(0, 2)
          : i === 165
            ? [0.8, x, 0.9]
            : i === 184 || i === 79
              ? r[1]
              : i === 192
                ? [1, x, 0]
                : r[0]
      return bars(
        i === 242 ? ['code', 'ml'] : i === 192 || i === 244 ? all(v.length, (j) => 'ID ' + j) : ['А', 'Б', 'В'],
        v,
        [v.indexOf(max(...v))],
      )
    },
  )
  def(
    [78, 161],
    'Что изменилось в знаменателе?',
    'Добавляем по одной условной встрече каждому кандидату. Выбранному достаётся одна из добавок, а в общую сумму попадают все добавки.',
    (x, r, i) => {
      const n = i === 78 ? x : r[1],
        t = i === 78 ? 8 : 1,
        m = i === 78 ? 4 : 5
      return partition(
        [n, 1, t - n, m - 1],
        ['Настоящие встречи', 'Одна добавка к слову', 'Остальные встречи', 'Добавки к другим словам'],
      )
    },
  )
  // Trees and groups
  def(
    [80, 81],
    'Насколько перемешаны классы?',
    'На горизонтали доля плюсов. Оба края соответствуют чистой группе. На вершине поровну плюсов и минусов. Проверь симметрию, заменив x на 1 − x.',
    (x, r, i, run) =>
      graph(
        0,
        1,
        (t) => run(t).at(-1),
        x,
        i === 80 ? 'Доля плюсов → энтропия, бит' : 'Доля плюсов → индекс Джини',
      ),
  )
  def(
    [82, 84, 94],
    'Как срабатывает развилка?',
    (x, r, i) =>
      i === 82
        ? 'Порог разрезает четыре метки. Чем однороднее каждая половина, тем меньше взвешенная примесь.'
        : i === 84
          ? 'Равенство порогу уходит вправо. Внутри листа посчитай, какая метка встречается чаще.'
          : 'Сначала вычисляем код по прежним ответам. Порог применяется к коду и выбирает знак поправки.',
    (x, r, i) =>
      i === 82
        ? net(
            [['0 0 1 1'], r[0], r[1]],
            [
              [0, 0, 1, 0],
              [0, 0, 1, 1],
              [1, 0, 2, 0],
              [1, 1, 2, 1],
            ],
            ['Метки', 'Группы', 'Доля +'],
          )
        : i === 84
          ? choice(x, ['0  0  1', '1  1'], +(x >= 3), ['Порог 3', 'Метки листа'])
          : choice(r[0], ['−0.2', '+0.2'], +(r[0] >= 0.6), ['Код', 'Поправка']),
  )
  def(
    [83, 130],
    'Какой шаг стоит сохранить?',
    (x, r, i) =>
      i === 83
        ? 'По горизонтали глубина дерева. Обучение идёт сплошной линией, проверка пунктиром. Уменьшение ошибки на обучении может сопровождаться ростом ошибки проверки.'
        : 'Высота показывает потери проверки. Если последняя точка не ниже предыдущего минимума, терпение в один шаг исчерпано.',
    (x, r, i) =>
      i === 83
        ? trend(
            [1, 2, 3],
            [
              [0.3, 0.1, 0],
              [0.3, 0.2, 0.4],
            ],
            x - 1,
            'Глубина → доля ошибок',
          )
        : trend([1, 2, 3], [[5, 3, x]], 2, 'Шаг → потери на проверке'),
  )
  def(
    89,
    'Как пороги превращаются в голоса?',
    'Сравни x с каждым порогом отдельно. Три голоса сходятся в один ответ. Изменение одного голоса меняет итог только при смене большинства.',
    (x, [v, n, y]) =>
      net(
        [[x], v.map((t, j) => '≥ ' + [1, 2, 4][j] + ' → ' + t), [y]],
        all(3, (j) => [
          [0, 0, 1, j],
          [1, j, 2, 0, !!v[j]],
        ]).flat(),
        ['Вход', 'Голоса', 'Класс'],
      ),
  )
  def(
    90,
    'Куда тянут две цели?',
    'Сравни старый и новый прогноз с обеими целями. Когда одна требует прибавить столько же, сколько вторая вычесть, поправка общего листа исчезает.',
    (x, r) =>
      numberLine(
        [
          ['Цель A', 4],
          ['Цель Б', 6],
          ['Было', x],
          ['Стало', r[2]],
        ],
        [],
        5,
      ),
  )
  def(
    91,
    'Как два сравнения выбирают лист?',
    'В каждом узле одного уровня проверяется одно условие. Старший бит задаёт половину, младший выбирает один из двух листьев. Лист 01 здесь недостижим.',
    (x, [v, n]) =>
      net(
        [[x], ['0', '1'], ['00', '01', '10', '11']],
        [[0, 0, 1, 0, !v[0]], [0, 0, 1, 1, !!v[0]], ...all(4, (j) => [1, floor(j / 2), 2, j, n === j])],
        ['Вход', '≥ 2', 'Затем ≥ 4'],
      ),
  )
  def(
    [92, 93],
    'Где проходит граница прошлого?',
    'Для прогноза в правой ячейке доступны только предыдущие наблюдения. При обучении собственную цель можно использовать позже, когда измеряем ошибку.',
    (x, r, i) =>
      i === 92
        ? rows(
            [
              ['Прошлое', x, 'из 2'],
              ['Добавка', 0.5, 'из 1'],
              ['Код', r[2]],
            ],
            (j) => (j === 2 ? 2 : 0),
          )
        : rows(
            [
              ['Ответы', 1, 0, x],
              ['Для прогноза', 1, 0, '×'],
              ['Остаток', x, '− 0.5', r[2]],
            ],
            (j, k) => (j === 1 ? (k === 2 ? 3 : 1) : j === 2 && k === 2 ? 2 : 0),
          ),
  )
  def(
    [97, 99, 241],
    'Когда можно открыть тестовые ошибки?',
    'Выбор делаем по ошибке на проверке. Только одна сплошная линия ведёт к итоговой оценке. Менять победителя после просмотра теста уже нельзя.',
    (x, r, i) => {
      const a = i === 97 ? [2, x] : r[0],
        names = i === 99 ? ['k = 1', 'k = 3'] : i === 241 ? ['Среднее', 'Прямая'] : ['А', 'Б']
      const first = i === 97 ? r[1] === 'А' : i === 99 ? r[1] === 1 : r[1] === 'среднее'
      return net(
        [names, a, [r[2]]],
        [
          [0, 0, 1, 0],
          [0, 1, 1, 1],
          [1, 0, 2, 0, first],
          [1, 1, 2, 0, !first],
        ],
        ['Модель', 'Проверка', 'Итог'],
      )
    },
  )
  def(
    [100, 106, 107, 109],
    'Как расположение точек меняет ответ?',
    (x, r, i) =>
      ({
        100: 'Соедини точки. Зелёная середина делит отрезок пополам сразу по двум координатам.',
        106: 'Если обе координаты вместе растут, произведения отклонений положительны. Сравни с наклоном в обратную сторону.',
        107: 'Посмотри, по какой оси точки разошлись дальше от центра. Именно там больше сумма квадратов.',
        109: 'От оранжевой точки опусти перпендикуляр на горизонтальную ось через среднее. По ней измеряется смещение от центра.',
      })[i],
    (x, r, i) => {
      const ps =
        i === 100
          ? [
              [1, 2],
              [3, x],
            ]
          : i === 106
            ? [
                [-1, -x],
                [0, 0],
                [1, x],
              ]
            : i === 107
              ? [
                  [-2, 0],
                  [2, 0],
                  [0, x],
                  [0, -x],
                ]
              : [
                  [2, 1],
                  [x, 1],
                  [x, 3],
                ]
      const g = geometry(ps)
      if (i === 109) {
        g.vec(ps[0], ps[1])
        g.join(ps[1], ps[2], O, true)
      } else if (i !== 107) g.join(ps[0], ps.at(-1))
      ps.forEach((v, j) => g.point(v, i === 109 ? [B, T, O][j] : B))
      if (i === 100) g.point(r[1])
      return g.end('Горизонталь и вертикаль в одном масштабе')
    },
  )
  def(
    [101, 102, 103, 104],
    'Куда смещается центр группы?',
    'На общей прямой сравни расстояния до центра. Квадрат расстояния быстрее растёт для далёких точек. Центр одной группы лежит на её среднем.',
    (x, r, i) =>
      numberLine(
        {
          101: [
            ['Центр', 0],
            ['А', 1],
            ['Б', x],
          ],
          102: [
            ['А', 0],
            ['Б', 2],
            ['Центр', x],
          ],
          103: [
            ['А', 0],
            ['Б', x],
            ['Центр', r[0]],
          ],
        }[i] || [
          ['Слева', 0],
          ['Точка', x],
          ['Справа', 10],
          ['Центр А', r[2][0]],
          ['Центр Б', r[2][1]],
        ],
        [],
        i === 104 ? 5 : undefined,
      ),
  )
  def(
    108,
    'Сколько разброса останется?',
    'Вся полоса — исходный разброс. Оставив только первую ось, теряем вторую часть полосы. Сравни равные оси с нулевым разбросом по второй.',
    (x) => partition([4, x], ['Ось 1', 'Ось 2']),
  )
  // Networks and optimization
  def(
    [116, 177, 245, 352],
    'Где нейрон начинает пропускать сигнал?',
    (x, r, i) =>
      i === 116
        ? 'На горизонтали измерение. Наклон правой ветви равен весу x. Точки показывают входы 3, 5 и 8. Сдвиг −5 остаётся тем же, а граница меняется.'
        : i === 245
          ? 'Две линии включаются с разницей 0.3. Между изломами сигнал идёт только по первому пути.'
          : 'По горизонтали вход до обнуления. Слева от излома разные отрицательные числа дают один выход. Справа сигнал передаётся целиком.',
    (x, r, i) => {
      if (i === 116) {
        const f = (t) => max(0, t * x - 5)
        return graph(
          0,
          max(9, 6 / x),
          f,
          5 / x,
          'Граница при входе ' + fmt(5 / x),
          null,
          [3, 5, 8].map((t) => [t, f(t)]),
        )
      }
      if (i === 245)
        return graph(
          0,
          1,
          (t) => max(0, t - 0.3),
          x,
          'Вход → отклик каждого нейрона',
          (t) => max(0, t - 0.6),
          [[x, max(0, x - 0.6)]],
        )
      const z = i === 177 ? r[1] : x
      return graph(min(-3, z), max(3, z), (t) => max(t, 0), z, 'До ReLU → после ReLU')
    },
  )
  def(
    117,
    'Смогут ли нейроны отличиться?',
    'Общий вход разветвляется. Две одинаковые ветви дают дубликаты. Поменяй один вес и сравни выходы.',
    (x, r) =>
      net(
        [[2], ['× 1', '× ' + x], r[0]],
        [
          [0, 0, 1, 0],
          [0, 0, 1, 1],
          [1, 0, 2, 0],
          [1, 1, 2, 1],
        ],
        ['Вход', 'Вес', 'Выход'],
      ),
  )
  def(
    119,
    'Как собрать исключающее ИЛИ (XOR)?',
    'Один узел обнаруживает избыток первого бита, другой — второго. Отрицательный избыток обнуляется. В результате остаётся только различие.',
    (x, r) =>
      net(
        [[...x], r[1], [r[2]]],
        [
          [0, 0, 1, 0],
          [0, 0, 1, 1],
          [0, 1, 1, 0],
          [0, 1, 1, 1],
          [1, 0, 2, 0, !!r[1][0]],
          [1, 1, 2, 0, !!r[1][1]],
        ],
        ['Биты', 'Разности', 'XOR'],
      ),
  )
  def(
    121,
    'Могут ли оси встретиться?',
    'Сравни ширину левой матрицы с высотой правой. Для каждого произведения нужна пара. Внешние размеры задают форму выхода.',
    (x, r) =>
      rows(
        [
          ['Слева', 2, 3],
          ['Справа', x, 4],
          ['Выход', x === 3 ? '2 × 4' : 'стоп'],
        ],
        (j, k) => (j === 2 ? (x === 3 ? 2 : 3) : j !== k ? (x === 3 ? 1 : 3) : 0),
      ),
  )
  def(
    122,
    'Куда копируется добавка?',
    'Один вектор используется дважды. При движении назад в нём суммируются отклики обеих строк. Так обе координаты получают по два вклада.',
    (x, r) =>
      net(
        [
          [[x, -1]],
          [
            [1, 2],
            [3, 4],
          ],
          r.slice(0, 2),
        ],
        [
          [0, 0, 1, 0],
          [0, 0, 1, 1],
          [1, 0, 2, 0],
          [1, 1, 2, 1],
        ],
        ['Добавка', 'Строки', 'Суммы'],
      ),
  )
  def(
    [126, 128, 266],
    'Что задаёт направление изменения?',
    (x, r, i) =>
      i === 126
        ? 'Оставшаяся скорость и новый наклон могут иметь противоположные знаки. Если память перевешивает, разворота пока не будет.'
        : i === 128
          ? 'При той же ошибке уменьшается или меняет знак множитель входа. На среднем второй наклон нулевой.'
          : 'Из веса вычитаются две величины. Изменение затухания действует только на вторую.',
    (x, r, i) =>
      i === 126
        ? bars(['Память', 'Наклон', 'Движение'], [r[0], x, r[1]], [2])
        : i === 128
          ? bars(['Без сдвига', 'После'], [r[0], r[2]], [1])
          : bars(['По Adam', 'Затухание', 'Вычтено'], [r[0], r[1], r[0] + r[1]], [2]),
  )
  def(
    127,
    'Почему первый шаг почти не зависит от масштаба?',
    'Первое среднее хранит знак. Корень второго даёт модуль наклона после поправки начального смещения. При делении без ε остаётся знак.',
    (x, r) =>
      rows(
        [
          ['Момент', 'Первый', 'Второй'],
          ['Накоплено', ...r[0]],
          ['Поправка', ...r[1]],
          ['Отношение', x, '÷ ' + abs(x), Math.sign(x)],
        ],
        (j) => (j === 2 ? 1 : j === 3 ? 2 : 0),
      ),
  )
  def(
    [129, 131, 341],
    'Что происходит за пределом?',
    'Пунктир передаёт вход как есть. Синяя линия показывает ограничение. Для жёсткой границы дальнейший рост исчезает сразу, для tanh изгиб плавный.',
    (x, r, i) => {
      const a = max(i === 341 ? 25 : 4, abs(x))
      return graph(
        -a,
        a,
        i === 341 ? (t) => 10 * tanh(t / 10) : (t) => band(t, i === 129 ? -1 : -2, i === 129 ? 1 : 2),
        x,
        'Исходное значение → ограниченное',
        (t) => t,
      )
    },
  )
  def(
    265,
    'Как укоротить стрелку, не меняя направление?',
    'Окружность задаёт максимальную длину. Синяя стрелка исходная, зелёная — после ограничения. Если конец уже внутри, обе стрелки совпадут.',
    (x, r) => {
      const g = geometry([
        [-x, -x],
        [x, x],
        [3, 4],
      ])
      g.add(dot(g.X(0), g.Y(0), 'none', g.X(x) - g.X(0), D))
      g.vec([0, 0], [3, 4])
      g.vec([0, 0], r[2], T)
      return g.end('Обе координаты × ' + fmt(r[1]))
    },
  )
  def(
    [293, 330],
    'На каком участке расписания мы сейчас?',
    'Одна отметка по горизонтали соответствует шагу обучения. Высота задаёт множитель градиента. Меняется размер будущего обновления даже при неизменном наклоне.',
    (x, r, i, run) => {
      const t = all(i === 330 ? 7 : 5, (j) => j)
      return trend(t, [t.map((j) => run(j).at(-1))], x, 'Шаг обучения → размер шага')
    },
  )
  // Sliding windows and vision
  def(
    [132, 135],
    'Кто из четырёх соседей определяет ответ?',
    (x, r, i) =>
      i === 132
        ? 'Слева окно изображения. Справа произведения с коэффициентами фильтра. Сложи верхнюю пару, потом нижнюю. Во втором столбце знак меняется.'
        : 'Сначала сравни два числа в каждой строке. Затем сравни победителей. При равенстве наибольшее значение одно, хотя оно встречается несколько раз.',
    (x, r, i) => {
      const a = i === 132 ? [1, 2, 3, x] : [1, x, 3, 2]
      const board = (X, label, v, w) =>
        txt(X + 78, 18, label) +
        v.map((t, j) => tile(X + (j % 2) * 81, 38 + floor(j / 2) * 67, 75, 60, t, w(t, j))).join('')
      let s = board(12, 'Окно', a, (v, j) => (i === 132 ? (j === 3 ? 1 : 0) : +(v === r[1])))
      if (i === 132) s += board(230, 'Произведения', r[0], (v, j) => (j % 2 ? 3 : 2))
      else
        s +=
          r[0].map((t, j) => tile(230, 38 + j * 67, 150, 60, t, t === r[1] ? 2 : 0)).join('') +
          txt(305, 18, 'Максимумы')
      return svg(189, s + arrow(179, 101, 218, 101))
    },
  )
  def(
    [133, 142, 143],
    'Какие позиции читает фильтр?',
    (x, r, i) =>
      i === 133
        ? 'Каждая строка — новое положение фильтра. Сдвиг задаёт расстояние между началами окон. Строка добавляется только для целого окна.'
        : 'От правой границы отступай в прошлое. Пустые клетки между выбранными не входят в сумму, хотя попадают в общий размах.',
    (x, r, i) => {
      const n = i === 143 ? 9 : i === 133 ? 5 : 4,
        idx = all(n, (j) => j)
      const windows = i === 133 ? r[1].map((v) => [v, v + 1, v + 2]) : i === 143 ? [r[1]] : [[3, 3 - x]]
      return rows(
        [
          ['Индекс', ...idx],
          ...windows.map((w, j) => [
            'Окно ' + j,
            ...idx.map((k) => (w.includes(k) ? (i === 142 ? k + 1 : k) : '·')),
          ]),
        ],
        (j, k, v) => (j ? (v === '·' ? 4 : 1) : 0),
      )
    },
  )
  def(
    [134, 179, 262],
    'Как сетка превращается в группы?',
    (x, r, i) =>
      i === 134
        ? 'Участок 2 × 2 остаётся на месте относительно центра. Вокруг него появляются нулевые строки и столбцы. Посчитай, сколько новых ячеек добавил каждый край.'
        : 'Номер в клетке показывает порядок чтения по строкам или значение пикселя. Каждый цвет объединяет соседний квадрат. Длинная строка подряд пересекла бы его границу.',
    (x, r, i) => {
      const w = i === 134 ? r[0] : i === 179 ? 4 : x,
        h = i === 134 ? w : i === 179 ? 2 : 3,
        b = min(72, 386 / w, 238 / h),
        a = (400 - w * b) / 2
      return svg(
        20 + h * b,
        all(w * h, (j) => {
          const row = floor(j / w),
            col = j % w,
            inset = row >= x && row < x + 2 && col >= x && col < x + 2
          const v = i === 134 ? (inset ? '■' : 0) : i === 179 && j === 2 ? x : j + 1
          return tile(
            a + col * b,
            10 + row * b,
            b - 3,
            b - 3,
            v,
            i === 134 ? (inset ? 1 : 0) : 1 + (floor(col / h) % 3),
          )
        }).join(''),
      )
    },
  )
  def(
    [136, 137, 342],
    'Как связаны соседние окна?',
    (x, r, i) =>
      i === 342
        ? 'Отдельные пары сохраняют исходные отсчёты. При одном обзоре полосы теряются различия внутри области. Сравни последние клетки двух представлений.'
        : 'Ребро показывает участие в окне. У общей клетки сразу две линии. Меняя её, проверь обе суммы или обе разности.',
    (x, r, i) => {
      if (i === 342)
        return rows([['Обзор', ...r[0]], ...r[1].map((v, j) => ['Часть ' + j, ...v])], (j) =>
          j ? (j % 2) + 1 : 0,
        )
      const a = i === 136 ? [1, x, 3] : r[0],
        b = i === 136 ? r.slice(0, 2) : r[1]
      const edges = b.flatMap((v, j) => [
        [0, j, 1, j],
        [0, j + 1, 1, j],
      ])
      if (i === 137) edges.push(...b.map((v, j) => [1, j, 2, floor(j / 2), r[2][floor(j / 2)] === v]))
      return net(i === 136 ? [a, b] : [a, b, r[2]], edges, [
        'Сигнал',
        i === 136 ? 'Разности' : 'Суммы',
        'Максимумы',
      ])
    },
  )
  def(
    [246, 247],
    'Где меняется ширина?',
    (x, r, i) =>
      i === 246
        ? 'Сравни стороны после фильтра и после объединения соседей. Последнее число перед классификацией получается из площади и числа каналов.'
        : 'Длина истории определяет число входных координат. У каждого из 64 скрытых нейронов по одному весу на каждую из них.',
    (x, r, i) =>
      i === 246
        ? bars(['Вход', 'Фильтр 5', 'Пополам', 'Фильтр 3', 'Пополам'], [x, r[0], r[1], r[1] - 2, r[2]], [4])
        : bars(['Вход', 'Скрытый', 'Выход'], [r[0], 64, r[2]], [0]),
  )
  // State and gates
  def(
    [138, 139, 212, 213, 214, 340],
    'Что доживает до следующего шага?',
    (x, r, i) =>
      i === 139
        ? 'Один и тот же вес участвует в обоих переходах. К производной ведут два пути, напрямую и через первое состояние.'
        : i === 214
          ? 'Первый переход общий. Сплошная линия показывает затухание, пунктир — сброс на границе. Нулевое состояние после сброса уже не помнит величину входа.'
          : 'По горизонтали шаг, по вертикали значение памяти. Сравни соседние точки. Отрицательный множитель способен развернуть знак, а сброс отрезает путь от прошлого.',
    (x, r, i) => {
      let s = {
        138: [0, r[0], r[2]],
        139: [1, ...[r[0]].flat()],
        212: r,
        213: [4, ...r],
        214: [x, r[0], r[1]],
        340: [4, r[1], r[2]],
      }[i]
      return trend(
        all(s.length, (j) => j),
        i === 214 ? [s, [x, r[0], r[2]]] : [s],
        s.length - 1,
        'Шаг → состояние',
      )
    },
  )
  def(
    145,
    'Что именно уходит в обход?',
    'Верхняя ветвь сохраняет вход, поэтому даже при нулевой поправке путь продолжается. На отдельном выходе видна только поправка.',
    (x, r) =>
      net(
        [[1, x], ['1 + x', 'Только x'], r],
        [
          [0, 0, 1, 0],
          [0, 1, 1, 0],
          [0, 1, 1, 1],
          [1, 0, 2, 0],
          [1, 1, 2, 1],
        ],
        ['Входы', 'Пути', 'Выходы'],
      ),
  )
  // Tokenization and text
  def(
    147,
    'Сколько байтов занимает один знак?',
    'Каждая строка справа — один байт UTF-8. Сравни кириллическую и латинскую буквы, затем эмодзи. Число видимых знаков остаётся тем же.',
    (x, r) =>
      net(
        [[x], r[1].map((v) => v.toString(2).padStart(8, '0'))],
        r[1].map((_, j) => [0, 0, 1, j]),
        ['Символ', 'Байты в битах'],
      ),
  )
  def(
    [148, 149, 151, 251],
    'Куда исчезает граница?',
    (x, r, i) =>
      i === 148
        ? 'Верхний ряд допускает перекрытия при подсчёте. При записи результата один символ можно использовать только однажды. Проверь строку aaaa.'
        : i === 251
          ? 'Обе пары претендуют на b. Сначала берётся пара с меньшим рангом, поэтому вторая возможность исчезает.'
          : 'Знак ␣ показывает настоящий пробел. Слияние захватывает только соседние строчные a и b. Каждый столбец после слияния соответствует одному токену.',
    (x, r, i) => {
      const input = i === 251 ? 'abc' : x,
        pretty = (t) => (t === ' ' ? '␣' : t)
      if (i === 148)
        return rows(
          [
            ['Буквы', ...x],
            ['Все пары', ...r[0]],
            ['Победила', r[2]],
            ['Слияния', r[3]],
          ],
          (j, k, v) => (j > 1 ? 2 : v === r[2] ? 1 : 0),
        )
      const out = i === 251 ? r[2] : i === 149 ? r[0] : r[1]
      return rows(
        [
          ['Буквы', ...[...input].map(pretty)],
          ['Фрагменты', ...out.map(pretty)],
          ...(i === 149 ? [['ID', ...r[1]]] : []),
        ],
        (j, k, v) => (v === '␣' || v === 32 ? 3 : j && String(out[k]).length > 1 ? 2 : j ? 1 : 0),
      )
    },
  )
  def(
    [150, 325],
    'Что считается частью сообщения?',
    'Служебные позиции формирует шаблон. Содержимое выделено отдельно. Подстановка текста, похожего на команду, сама по себе не создаёт новой роли.',
    (x, r, i) =>
      rows(
        r[1].map((v, j) => [['Начало', 'Роль', 'Текст', 'Конец', 'Запрос'][j], v]),
        (j) => (j === 2 ? 2 : 0),
      ),
  )
  def(
    156,
    'Какая строка получает поправку?',
    'Только выбранное слово участвовало в прогнозе. Проследи его строку в таблице после вычитания градиента. Остальные пока остаются нулевыми.',
    (x, r) =>
      rows(
        ['кот', 'пёс', 'спит'].map((t) => [t, ...(t === x ? r[3] : [0, 0])]),
        (j) => (j === ['кот', 'пёс', 'спит'].indexOf(x) ? 2 : 0),
      ),
  )
  def(
    [157, 287, 289, 294],
    'Как делится общий объём?',
    (x, r, i) =>
      i === 289
        ? 'Число мест постоянно. Если под код отвели больше пяти, без повторного использования фрагментов не обойтись.'
        : i === 294
          ? 'Общая ширина показывает все параметры. Последний участок хранится в модели, но для этого токена не используется.'
          : 'Одна встреча второго продолжения остаётся фиксированной. При росте первого количества меняется и знаменатель, поэтому доля второго падает.',
    (x, r, i) =>
      i === 294
        ? partition([30, r[1], 90 - r[2]], ['Общие', 'Выбранные', 'Неактивные'])
        : i === 289
          ? partition([r[0], r[1]], ['Код', 'Прочее'])
          : partition([x, 1], i === 157 ? ['учу', 'пишу'] : ['Б', 'В']),
  )
  def(
    160,
    'В чей интервал попала проба?',
    'Длина каждого участка равна вероятности. Чёрная черта — проба x. Правая граница отрезка принадлежит следующему токену. Двигай черту, сохраняя размеры участков.',
    (x) => partition([0.5, 0.3, 0.2], ['кот', 'пёс', 'мир'], x),
  )
  def(
    252,
    'Какая дорожка выгоднее?',
    'Верхний путь расходует два фрагмента и перемножает их веса. Нижний идёт сразу от начала к концу. Сравни итоговые произведения.',
    (x, r) =>
      net(
        [['Старт'], ['a · 0.4', 'ab · ' + x], ['b · 0.4', 'Без шага'], [r[0], x]],
        all(2, (j) => [
          [0, 0, 1, j, j === +(x > r[0])],
          [1, j, 2, j, j === +(x > r[0])],
          [2, j, 3, j, j === +(x > r[0])],
        ]).flat(),
        ['Вход', 'Шаг 1', 'Шаг 2', 'Вес'],
      ),
  )
  def(
    [162, 269],
    'К каким документам ведут слова?',
    'Одна линия означает одно вхождение в список документов. При запросе с двумя обязательными словами ищи совпадающие адреса справа.',
    (x, r, i) =>
      i === 162
        ? net(
            [
              ['книги', 'редкие', 'срок'],
              ['А', 'Б'],
            ],
            [
              [0, 0, 1, 0, x === 'книги'],
              [0, 1, 1, 1, x === 'редкие'],
              [0, 2, 1, 0, x === 'срок'],
              [0, 2, 1, 1, x === 'срок'],
            ],
            ['Слова', 'Документы'],
          )
        : net(
            [
              ['книги', 'редкие'],
              [1, 2, 3, 4],
            ],
            [
              [0, 0, 1, 0],
              [0, 0, 1, 1],
              [0, 0, 1, 3],
              [0, 1, 1, 1],
              [0, 1, 1, x - 1],
            ],
            ['Слова', 'Номера'],
          ),
  )
  def(
    163,
    'Почему редкое слово весит больше?',
    'На горизонтали число документов со словом. Частота внутри одного текста постоянна. У слова во всех документах логарифм отношения равен нулю.',
    (x, r) => graph(1, 10, (t) => 3 * log(11 / (1 + t)), x, 'Документы со словом → TF-IDF'),
  )
  // Attention maps, residuals and vector geometry
  function heat(weights, focus, caption) {
    const n = weights.length,
      m = max(...weights.map((v) => v.length)),
      width = 284 / m
    let s = all(m, (k) => txt(103 + (k + 0.5) * width, 18, 'K' + k, D)).join('')
    for (const [j, row] of weights.entries()) {
      const y = 36 + j * 57
      s += txt(89, y + 23, (focus === j ? '→ ' : '') + 'Q' + j, focus === j ? B : D, 'end', 82)
      s += all(m, (k) => {
        const v = row[k],
          off = v == null
        const c = off ? '#edeff6' : 'rgb(' + [240 - 220 * v, 242 - 190 * v, 255 - 80 * v].map(round) + ')'
        return (
          rect(103 + width * k, y, width - 5, 47, c, 7, j === focus ? B : 'none') +
          txt(
            103 + (k + 0.5) * width - 2,
            y + 23,
            off ? '×' : fmt(v),
            off ? D : v >= 0.64 ? W : I,
            'middle',
            width - 12,
          )
        )
      }).join('')
    }
    return svg(75 + n * 57, s + txt(200, 52 + n * 57, caption, I, 'middle', 384))
  }
  def(
    [172, 173, 182, 187],
    'Что видит каждая позиция?',
    (x, r, i) =>
      'По строкам запросы (query), по столбцам ключи (key). Чем темнее клетка, тем больше доля. ' +
      (i === 182
        ? 'Здесь разрешён взгляд вправо. Сравни первую строку с причинным вниманием урока 173.'
        : 'Крестик запрещает чтение будущего. Проверь сумму доступных долей в обведённой строке. Она равна единице до округления.'),
    (x, r, i, run) => {
      const vs = i === 187 ? r[1] : all(3, (j) => run(j)[2].map((v, k) => (i === 172 && k > j ? null : v)))
      return heat(vs, x, 'Доли внимания · строка ' + x)
    },
  )
  def(
    [171, 300, 301, 324],
    'Какая часть вероятности останется?',
    (x, r, i) =>
      ({
        171: 'Меняй только вторую оценку. Даже при отрицательном x доля второго кандидата положительна.',
        300: 'Повысь температуру. Отношение оценок после экспоненты приближается к единице, и шансы выравниваются.',
        301: 'Добавляем кандидатов по убыванию доли до достижения порога. У оставшихся заново делим на их сумму.',
        324: 'Оставляем ровно x лучших. Исчезнувшая доля распределяется между выжившими пропорционально их старым шансам.',
      })[i],
    (x, r, i) => {
      const a = r.at(-1),
        v = i === 301 || i === 324 ? [0.6, 0.3, 0.1] : i === 300 ? [0.25, 0.75] : [0.5, 0.5]
      return svg(
        75 + a.length * 57,
        txt(133, 18, 'Исходно') +
          txt(303, 18, 'Сейчас') +
          a
            .map((p, j) => {
              const y = 38 + 57 * j
              return (
                txt(49, y + 20, 'ID ' + j, I, 'end') +
                [v[j], p]
                  .map((t, k) => {
                    const X = 61 + k * 170
                    return (
                      rect(X, y, 146, 40, '#e6eaf7') +
                      rect(X, y, 146 * t, 40, k ? '#9ae0d4' : '#acbafc') +
                      txt(X + 73, y + 20, fmt(t * 100) + ' %')
                    )
                  })
                  .join('')
              )
            })
            .join('') +
          txt(200, 52 + a.length * 57, 'Общая ширина каждого поля — 100 %', D, 'middle', 380),
      )
    },
  )
  def(
    [169, 174, 180, 188, 257, 321, 337, 343],
    'Кто передал больше в результат?',
    (x, r, i) =>
      i === 188
        ? 'У каждой головы собственные доли. Первая читает только первое значение, вторая смешивает оба. Выходы занимают разные координаты.'
        : i === 174
          ? 'Для двух запросов значения одинаковы. У второго больше доля второй строки. Сравни суммы, когда обе строки значений равны.'
          : 'Толщина линии от значения к вкладу показывает долю. Вклад учитывает ещё и содержимое. Большая доля у нулевого значения ничего не добавляет.',
    (x, r, i) => {
      if (i === 174 || i === 188)
        return net(
          [[i === 188 ? 2 : 1, x], ['Q0', 'Q1'], r[2]],
          [
            [0, 0, 1, 0, true, i === 188 ? 1 : 0.8],
            [0, 1, 1, 0, i === 174, i === 188 ? 0 : 0.2],
            [0, 0, 1, 1, true, i === 188 ? 0.5 : 0.4],
            [0, 1, 1, 1, true, i === 188 ? 0.5 : 0.6],
            [1, 0, 2, 0],
            [1, 1, 2, 1],
          ],
          ['Значения', 'Смешать', 'Выход'],
        )
      const w = i === 257 ? [1 - x, x] : i === 321 || i === 343 ? r[1] : i === 337 ? r[0] : [0.5, 0.5]
      const v =
        i === 257 || i === 321 || i === 343
          ? [2, 6]
          : i === 337
            ? [0, 10]
            : i === 169
              ? [
                  [x, 0],
                  [0, 2],
                ]
              : [
                  [1, 0],
                  [0, x],
                ]
      const p = v.map((a, j) => (Array.isArray(a) ? a.map((t) => t * w[j]) : a * w[j]))
      return net(
        [v, w, p, [i === 257 ? r[1] : r.at(-1)]],
        w.flatMap((f, j) => [
          [0, j, 1, j, f > 0, f],
          [1, j, 2, j, f > 0, f],
          [2, j, 3, 0, f > 0, 0.3],
        ]),
        ['V', 'Доля', 'Вклад', 'Сумма'],
      )
    },
  )
  def(
    [175, 178, 185, 189, 191, 201, 275, 322, 350],
    'Что изменилось на пути через блок?',
    (x, r, i) =>
      i === 322
        ? 'При нулевой ветви посмотри на порядок операций. Нормализация после сложения может изменить даже сохранённый вход.'
        : 'Читай строку по координатам. Для сложения двигайся по одному столбцу. Сохранённое значение попадает в сумму вместе с добавкой.',
    (x, r, i) => {
      let steps
      if (i === 175 || i === 185 || i === 350 || i === 191) {
        const a = i === 175 ? [0, 2] : i === 185 ? [1, 0] : i === 191 ? [x, 1] : [1, 2],
          b = i === 191 ? r[1] : i === 350 ? [x, 0] : r[0]
        steps = [
          ['Вход', ...a],
          ['Добавка', ...b],
          ['Сумма', ...(i === 350 ? r[0] : r.at(-1))],
        ]
      } else if (i === 201)
        steps = [
          ['Вход', x],
          ['Внимание', r[0]],
          ['Сумма', r[1]],
          ['Сеть', r[3]],
          ['Итог', r[4]],
        ]
      else if (i === 275)
        steps = [
          ['Вход', 0, 2],
          ['Внимание', x / 2, 1],
          ['Сумма', ...r[0]],
          ['Сеть', ...r[1]],
          ['Итог', ...r[2]],
        ]
      else if (i === 322)
        steps = [
          ['Вход', 1, x],
          ['До ветви', ...r[1]],
          ['После', ...r[2]],
        ]
      else
        steps = [
          ['Вход', 1, x],
          ...r.map((v, j) => [
            (i === 178 ? ['Сумма', 'Норма', 'ReLU', 'Сумма', 'Норма'] : ['Внимание', 'Сумма', 'Сеть', 'Итог'])[j],
            ...v,
          ]),
        ]
      return rows(steps, (j) => (j === steps.length - 1 ? 2 : j % 2 ? 1 : 0))
    },
  )
  def(
    [176, 194],
    'Как две нормы меняют один вектор?',
    'Синяя стрелка показывает вход. Зелёная — деление на среднеквадратичное значение (RMSNorm). Оранжевая — вычитание среднего перед делением (LayerNorm). Равные координаты в последнем случае требуют защиты от деления на ноль.',
    (x) => {
      const a = [1, x],
        b = labs[194].run(x).at(-1),
        c = x === 1 ? [0, 0] : labs[176].run(x).at(-1)
      const g = geometry([a, b, c])
      for (let [v, color] of [
        [a, B],
        [b, T],
        [c, O],
      ]) {
        g.vec([0, 0], v, color)
        g.point(v, color, 3)
      }
      return g.end('RMS ' + fmt(b) + '   ·   LN ' + fmt(c))
    },
  )
  def(
    [195, 197, 256, 298],
    'Что меняется при повороте?',
    (x, r, i) =>
      i === 298
        ? 'Сравни углы при смене частоты. Даже если позиция фиксирована, более медленное вращение даёт меньшую дугу.'
        : i === 256
          ? 'На окружности показана только последняя пара. Первая пара [2,3] проходит через операцию без изменений.'
          : 'Начальный луч синий. Высота и горизонтальное смещение зелёного конца меняются вместе, а расстояние до центра сохраняется.',
    (x, r, i) => {
      const a = i === 298 ? r[2] : i === 197 ? Math.PI / 2 : (x * Math.PI) / 180
      const sign = i === 197 ? Math.sign(x) : 1,
        v = i === 197 ? r[2] : i === 298 ? [Math.cos(a), Math.sin(a)] : r[1]
      let body =
        dot(200, 116, 'none', 96, L) +
        line(78, 116, 322, 116, D, 1) +
        line(200, 8, 200, 224, D, 1) +
        arrow(200, 116, 200 + 96 * sign, 116, B)
      const pair = (t) => [200 + 96 * Math.cos(t) * sign, 116 - 96 * Math.sin(t) * sign]
      body += path(all(81, (j) => (j ? 'L' : 'M') + pair((a * j) / 80).join(' ')).join(''), O, 3)
      const [p, q] = pair(a)
      return svg(
        271,
        body +
          line(p, q, p, 116, D, 2, true) +
          arrow(200, 116, p, q, T) +
          dot(p, q, T) +
          txt(200, 252, 'Конец ' + fmt(v) + ' · угол ' + fmt(a) + ' рад', I, 'middle', 388),
      )
    },
  )
  def(
    [190, 253, 297],
    'Какая позиция становится целью?',
    'Слева текущие входы. Справа исходная последовательность. Наклонная линия указывает цель, ради которой считается прогноз. Чем больше сдвиг, тем меньше остаётся пар.',
    (x, r, i) => {
      const v = i === 297 ? [...'АБВГ'] : [...r[0], r[1].at(-1)],
        h = i === 297 ? x : 1
      return net(
        [v.map((t, j) => j + ' · ' + t), v.map((t, j) => j + ' · ' + t)],
        all(v.length - h, (j) => [0, j, 1, j + h]),
        ['Вход', 'Цель'],
      )
    },
  )
  def(
    [196, 318],
    'Кто разделяет одну запись?',
    (x, r, i) =>
      i === 196
        ? 'Считай линии, сходящиеся в одном узле. Увеличение числа групп сокращает число голов на одну копию, но требует больше памяти.'
        : 'Каждая позиция отправляется на устройство своего эксперта. Несколько совпавших маршрутов нагружают одну сторону.',
    (x, r, i) => {
      const a = i === 196 ? all(4, (j) => 'Q' + j) : [...x].map((v, j) => j + ' → Э' + v),
        b = i === 196 ? all(x, (j) => 'KV ' + j) : ['А', 'Б']
      return net(
        [a, b],
        a.map((_, j) => [0, j, 1, i === 196 ? r[1][j] : Number(r[0][j] === 'Б')]),
        i === 196 ? ['Запросы', 'Группы'] : ['Токен → эксперт', 'Устройства'],
      )
    },
  )
  def(
    199,
    'Что пришлось добавить в память?',
    'Столбцы идут по времени. Старая пара ключа и значения читается повторно. В последнем занятом столбце появляется новая пара, а доли вычисляются заново.',
    (x, r) =>
      rows(
        [
          ['Позиция', 0, 1, 2],
          ['Ключ', ...[1, 2, 3].map((v, j) => (j > x ? '·' : j === x ? 'новый' : 'храним'))],
          [
            'Значение',
            ...[
              [2, 0],
              [0, 4],
              [1, 2],
            ].map((v, j) => (j > x ? '·' : v)),
          ],
          ['Доля', ...all(3, (j) => r[3][j] ?? '×')],
        ],
        (j, k) => (j === 0 ? 0 : k > x ? 4 : k === x ? 2 : 1),
      ),
  )
  def(
    [200, 261, 295],
    'Какие ветви получили токен?',
    (x, r, i) =>
      i === 261
        ? 'Поправки управляют выбором двух экспертов. При равных исходных оценках веса выбранных равны. В итог входит ещё единица от общей ветви.'
        : i === 295
          ? 'В плотном случае складываются обе ветви. Сплошная линия показывает путь при выборе только одной.'
          : 'Пунктирная линия не участвует в результате. Вес вычисляется среди оставшихся экспертов. Умножь его на ответ эксперта и сложи вклады.',
    (x, r, i) => {
      if (i === 295) return choice(x, r[0], +(x < 0), ['Вход', '×2 или ×3'])
      const v = i === 261 ? [0, 2, 4] : [2, 4, 8],
        a = i === 261 ? [x, 2, 1] : [x, 0, -1]
      return net(
        [a, v, v.map((_, j) => r[1][r[0].indexOf(j)] ?? '×'), [r.at(-1)]],
        a.flatMap((_, j) =>
          all(3, (k) => [k, j, k + 1, k === 2 ? 0 : j, r[0].includes(j), r[1][r[0].indexOf(j)]]),
        ),
        [i === 261 ? 'Поправки' : 'Оценки', 'Ответы', 'Веса', 'Итог'],
      )
    },
  )
  def(
    277,
    'Что хранится между блоками?',
    'Старые суммы приводятся к новому максимуму одним множителем. Отношение от этого не меняется. Проверь, как его изменит добавление последнего значения.',
    (x, r) =>
      rows(
        [
          ['Блок', 'Сумма', 'Числитель'],
          ['Первый', ...r[0]],
          ['Делим на x', ...r[1]],
          ['Оба', ...r[2]],
        ],
        (j) => (j === 3 ? 2 : j === 2 ? 1 : 0),
      ),
  )
  // Context, retrieval and decisions
  def(
    183,
    'Может ли заполнение повлиять на среднее?',
    'Последняя ячейка нужна для одинаковой длины строк. Её доля нулевая. Поменяй x и сравни обычное среднее со смесью по маске.',
    (x, r) =>
      rows(
        [
          ['Значения', 1, 3, x],
          ['Доли', ...r[1]],
          ['Вклады', 0.5, 1.5, 0],
          ['Без маски', r[0]],
          ['С маской', r[2]],
        ],
        (j, k) => (j === 4 ? 2 : k === 2 ? 3 : 0),
      ),
  )
  def(
    [204, 205, 206, 208],
    'Дошло ли исключение до ответа?',
    (x, r, i) =>
      i === 208
        ? 'Слово проверяется в каждом фрагменте отдельно. Если обе линии пунктирные, отвечать не на чем.'
        : 'Из первого фрагмента известен общий срок. Для редких книг нужно второе свидетельство. Проверь, есть ли до него сплошной путь.',
    (x, r, i) => {
      const use =
        i === 208 ? r[0].map((t) => t === 'да') : i === 206 ? ['А', 'Б'].map((t) => x === t) : [x > 0, x > 1]
      return net(
        [['А · 30 дней', 'Б · 7 дней'], ['Общее', 'Редкие'], use.map((t) => (t ? 'Есть' : 'Нет'))],
        use.flatMap((ok, j) => [
          [0, j, 1, j, ok],
          [1, j, 2, j, ok],
        ]),
        ['Источник', 'Область', 'Видно'],
      )
    },
  )
  def(
    210,
    'Где оценка шума точна?',
    'По горизонтали зашумлённый вход. Прямая даёт оценку, пунктир — известное значение шума. Расстояние между ними по вертикали возводится в квадрат.',
    (x) =>
      graph(
        min(x, -2),
        max(x, 2),
        (t) => 0.6 * t,
        x,
        'Вход → оценка шума',
        () => -1,
        [[x, -1]],
      ),
  )
  def(
    [215, 216, 217],
    'Сколько осталось до цели?',
    (x, r, i) =>
      i === 217
        ? 'Обычные переходы стоят по 0.01. Финиш даёт единицу один раз. Сравни доходы путей разной длины.'
        : 'Цель находится в клетке 4. Правый край поля ограничивает сдвиг. Проверь попытку выйти за него.',
    (x, r, i) =>
      i === 217
        ? rows(
            [
              ['Переходы', ...all(x, () => '−'), '+'],
              ['Суммы', r[0], 1],
            ],
            (j, k, v) => (v === '+' || v === 1 ? 2 : 3),
          )
        : rows(
            [
              ['Поле', 0, 1, 2, 3, 4],
              ['Старт', ...all(5, (j) => (j === x ? '●' : '·'))],
              ...(i === 216 ? [['Вправо', ...all(5, (j) => (j === r[1] ? '●' : '·'))]] : []),
            ],
            (j, k, v) => (v === '●' ? 1 : k === 4 ? 2 : 0),
          ),
  )
  def(
    218,
    'Как решается ничья между действиями?',
    'Узел слева выбирает путь по большей оценке. При равенстве срабатывает принятое в примере правило. Пунктиром отмечено отвергнутое действие.',
    (x) => choice('Состояние', ['← 2', '→ ' + x], +(x > 2), ['Шаг', 'Действие']),
  )
  def(
    [220, 274, 338],
    'Насколько мы приблизились к цели?',
    'Старая оценка и цель задают два конца отрезка. Изменяем оценку на часть разности. Если разность уже нулевая, двигаться некуда.',
    (x, r, i) =>
      numberLine([
        ['Было', i === 220 ? x : i === 274 ? 0.9 : 2],
        ['Цель', i === 338 ? x : r[0]],
        ['Стало', i === 338 ? r[2][0] : r[2]],
      ]),
  )
  def(
    [222, 225],
    'Совпадают ли обещанная и наблюдаемая частоты?',
    'Идеальные точки лежат на диагонали. Выше неё исход случался чаще прогноза, ниже — реже. Вертикальный отрезок показывает разрыв в одной группе.',
    (x, r, i) => {
      const p = i === 222 ? 0.8 : x,
        f = i === 222 ? r[0] : 1,
        g = plane(0, 1, 0, 1)
      g.join([0, 0], [1, 1], D, true)
      g.join([p, p], [p, f], O)
      g.point([p, f])
      return g.end('Прогноз ' + fmt(p) + ' → частота ' + fmt(f))
    },
  )
  def(
    [223, 224, 292, 359, 365],
    'Какая часть выборки стоит за долей?',
    (x, r, i) =>
      ({
        223: 'Все десять решений посчитаны вместе. Изменение в маленькой группе сглаживается восемью неизменно верными ответами.',
        224: 'Одна и та же ошибка занимает всё меньшую долю по мере роста числа наблюдений.',
        292: 'Повторы из обучения исключаются и из числа верных, и из размера проверки.',
        359: 'Отказ выделен отдельно. Следи за числом данных ответов, когда вычисляешь точность среди них.',
        365: 'Число обоснованных отказов неизменно. Для доли лишних отказов делим на два допустимых запроса.',
      })[i],
    (x, r, i) => {
      if (i === 223) return bars(['Группа А', 'Группа Б', 'Вместе'], [...r[0], r[1]], [2], 1)
      if (i === 292) return partition([r[1], 1, x], ['Верные новые', 'Ошибка', 'Уже встречались'])
      if (i === 359) return partition(r, ['Верно', 'Ошибка', 'Отказ'])
      if (i === 365)
        return partition([2, x, 2 - x], ['Обоснованный отказ', 'Лишний отказ', 'Ответ на допустимый запрос'])
      return partition([x - 1, 1], ['Верно', 'Ошибка'])
    },
  )
  def(
    [226, 232],
    'Прежнее ли правило действует в каждой строке?',
    (x, r, i) =>
      i === 226
        ? 'Проверяем круговой путь от числа к записи и обратно. Прогноз должен использовать уже восстановленный вес.'
        : 'Одинаковая операция действует на каждую строку отдельно. Проверь, остались ли соседние прогнозы на месте.',
    (x, r, i) =>
      i === 226
        ? rows(
            [
              ['Числа', x, 1],
              ['Текст', ...r[0].map((t) => '«' + t + '»')],
              ['Вес', r[1]],
              ['3w + 1', r[2]],
            ],
            (j) => (j === 1 ? 1 : j === 3 ? 2 : 0),
          )
        : rows(
            [
              ['Входы', 1, x, 3],
              ['Удвоить', ...r[0]],
              ['Плюс 1', ...r[1]],
            ],
            (j, k) => (k === 1 ? (j === 2 ? 2 : 1) : 0),
          ),
  )
  def(
    [234, 319],
    'Почему удвоение времени вдвое снижает скорость?',
    'Горизонталь — длительность, вертикаль — объём за секунду. Объём работы фиксирован. Деление на более длинный интервал уменьшает скорость.',
    (x, r, i, run) =>
      graph(1, max(x, 25), (t) => run(t).at(-1), x, i === 319 ? 'Секунды → токены/с' : 'Миллисекунды → строки/с'),
  )
  def(
    236,
    'Куда попадёт значение на границе?',
    'Каждый прямоугольник — столбец гистограммы (histogram). Высота равна числу наблюдений. Проверь отдельно x = 3. Значение на границе учитывается только один раз.',
    (x, r) =>
      svg(
        197,
        r
          .slice(0, 2)
          .map(
            (v, j) =>
              rect(64 + j * 137, 154 - v * 35, 135, v * 35, j ? T : B, 1) +
              txt(130 + j * 137, 140 - v * 35, v) +
              txt(130 + j * 137, 177, j ? '≥ 3' : '< 3'),
          )
          .join('') + line(45, 154, 355, 154, I),
      ),
  )
  def(
    [237, 362],
    'Где разошлись две разметки?',
    (x, r, i) =>
      i === 237
        ? 'Сопоставляй ответ с меткой того же объекта. Измерить качество можно лишь после получения разметки.'
        : 'Судья сравнивается с эталоном по каждой позиции. Совпадение общего числа единиц ещё не гарантирует совпадения мест.',
    (x, r, i) => {
      const a = i === 237 ? '111' : '1010'
      return rows(
        [
          [i === 237 ? 'Прогноз' : 'Эталон', ...a],
          [i === 237 ? 'Метки' : 'Судья', ...x],
          ['Совпало', ...[...x].map((c, j) => (c === a[j] ? 'да' : 'нет'))],
        ],
        (j, k) => (j === 0 ? 0 : a[k] === x[k] ? 2 : 3),
      )
    },
  )
  def(
    238,
    'Как один замер переключает p95?',
    'Сто замеров отсортированы от быстрых к медленным, слева направо по строкам. Найди номер 95. Переход от пяти медленных к шести меняет цвет именно этой ячейки.',
    (x, r) =>
      svg(
        240,
        all(100, (j) =>
          tile(11 + (j % 20) * 19, 8 + 38 * floor(j / 20), 17, 34, j === 94 ? '↓' : '', j < r[0] ? 1 : 3),
        ).join('') +
          rect(9 + 14 * 19, 158, 21, 38, 'none', 3, I) +
          txt(200, 218, 'От 1 до 100   ·   синие 22 нс, светлые 80 нс', I, 'middle', 386),
      ),
  )
  def(
    270,
    'Кто перекрывает старую запись?',
    'На диске пара всё ещё есть. Когда в памяти обнаруживается новая операция, она решает, что будет видно читателю. Проследи сплошной путь.',
    (x, r) => merge(['Добавить', x], r[1], 'Диск / память', 'Решение', [x === 'нет', x !== 'нет']),
  )
  def(
    272,
    'Стоит ли заглянуть за более далёкую вершину?',
    'Числа сверху задают путь, снизу — расстояния до цели 5. Жадный проход остановится при первом ухудшении. Запасная вершина позволяет проверить и конец пути.',
    (x, r) =>
      rows(
        [
          ['Вершина', 4, 0, x],
          ['До цели', ...r[0]],
          ['Жадный', r[1], 'стоп', '·'],
          ['С запасом', 4, 0, r[2]],
        ],
        (j, k) => (j === 2 && k === 1 ? 3 : j === 3 && k === 2 ? 2 : 0),
      ),
  )
  def(
    273,
    'Для каждого запроса своя пара соседей',
    'У столбцов общая база, у строк разные запросы. Две выделенные ячейки в каждой строке дают два наименьших расстояния. Измени только первый запрос.',
    (x, r) =>
      rows(
        [
          ['База', 0, 3, 5.1, 10],
          ['Запрос ' + x, ...r[0]],
          ['Запрос 1', ...r[1]],
        ],
        (j, k) => (j && r[2][j - 1].includes(k) ? j : 0),
      ),
  )
  // Memory and scheduling
  def(
    [255, 299, 332],
    'Что остаётся доступным?',
    (x, r, i) =>
      i === 255
        ? 'Окно отсчитываем от самого нового токена. При заполнении старая позиция слева выходит за границу.'
        : i === 299
          ? 'Только в этом учебном правиле середина закрыта. Попробуй переместить факт из центра к краю, оставив длину прежней.'
          : 'Сравни колонки до первого отличия. Повторно используем только целые блоки. Совпадение после отличия не восстанавливает общий префикс.',
    (x, r, i) => {
      if (i === 299)
        return rows(
          [
            ['Позиции', 0, 1, 2, 3, 4, 5, 6],
            ['Факт', ...all(7, (j) => (j === x ? '●' : '·'))],
            ['Чтение', '✓', '✓', '×', '×', '×', '✓', '✓'],
          ],
          (j, k) => (j === 1 && k === x ? 1 : k < 2 || k > 4 ? 2 : 4),
        )
      if (i === 332)
        return rows(
          [
            ['Запрос А', 1, 2, 3, 4, 5],
            ['Запрос Б', 1, 2, 3, 8, 5],
            ['Блок', ...all(5, (j) => floor(j / x))],
          ],
          (j, k) => (k < r[1] * x ? 2 : k === 3 ? 3 : 0),
        )
      const ids = [10, 11, 12, 13, 14]
      return rows(
        [
          ['ID', ...ids],
          ['Было', ...ids.map((t) => (r[0].includes(t) ? t : '·'))],
          ['Стало', ...ids.map((t) => (r[2].includes(t) ? t : '·'))],
        ],
        (j, k, v) => (j === 0 || v === '·' ? 0 : j),
      )
    },
  )
  def(
    258,
    'В каком слое созданы данные?',
    'Следи за двумя независимыми рядами. Верхний показывает слой записи ключей и значений (KV), нижний — слой выбора адресов. Сравни вертикаль 20 с 24 и 25. В 24 адреса обновлены, сами записи прежние.',
    (x, r, i) => {
      const ids = [14, 19, 20, 24, 25]
      return rows(
        [
          ['Слой', ...ids],
          ['Запись KV', ...ids.map((t) => origin(t)[0])],
          ['Адреса', ...ids.map((t) => origin(t)[1])],
          ['Группировка', ...ids.map((t) => '×' + config.compress_ratios[t])],
        ],
        (j, k, v) => (ids[k] === x ? 2 : v === ids[k] && j > 0 ? 1 : 0),
      )
    },
  )
  def(
    259,
    'Зачем двум потокам обмениваться частью входа?',
    'Жирные связи сохраняют ¾ своего значения, тонкие передают ¼ соседнего. После обмена к каждому потоку прибавляется своя поправка.',
    (x, r) =>
      net(
        [[2, 6], r[0], r[1].map((t) => '+ ' + fmt(t)), r[2]],
        [
          [0, 0, 1, 0, true, 0.75],
          [0, 0, 1, 1, true, 0.25],
          [0, 1, 1, 0, true, 0.25],
          [0, 1, 1, 1, true, 0.75],
          [1, 0, 2, 0],
          [1, 1, 2, 1],
          [2, 0, 3, 0],
          [2, 1, 3, 1],
        ],
        ['Входы', 'Обмен', 'Добавки', 'Итог'],
      ),
  )
  def(
    263,
    'Где обрывается принятый префикс?',
    'До первой ошибки черновик совпадает с проверкой. В точке расхождения берём проверенный ID. Следующие места черновика уже опираются на другую историю.',
    (x, r) =>
      rows(
        [
          ['Черновик', ...x, '·'],
          ['Проверка', 3, 8, 5, 6],
          ['Принято', ...all(4, (j) => r[2][j] ?? '·')],
        ],
        (j, k) => (k < r[0] ? 2 : k === r[0] ? (j === 0 ? 3 : 1) : 4),
      ),
  )
  def(
    267,
    'Где приходится читать чужую страницу?',
    'Сопоставь узел потока с узлом страницы в том же столбце. Каждое несовпадение означает удалённый доступ в этой модели размещения.',
    (x, r) =>
      rows(
        [
          ['Поток', 0, 0, 1, 1],
          ['Страница', ...x],
          ['Удалённо', ...r[0]],
        ],
        (j, k) => (j === 0 ? 0 : r[0][k] ? 3 : 2),
      ),
  )
  def(
    296,
    'Как одна запись порождает ключ и значение?',
    'В центре хранится короткий код. На чтении верхний путь копирует его, а нижний составляет значение по другому правилу. Посмотри, какая координата зависит от x.',
    (x, r) =>
      net(
        [[[1, 2, x]], [r[0]], [r[1], r[2]]],
        [
          [0, 0, 1, 0],
          [1, 0, 2, 0],
          [1, 0, 2, 1],
        ],
        ['Вход', 'Код', 'Ключ / V'],
      ),
  )
  def(
    [315, 344, 361],
    'Где независимые вычисления встречаются?',
    (x, r, i) =>
      i === 361
        ? 'Две части можно сложить параллельно. Только последнее сложение требует обоих ответов.'
        : i === 315
          ? 'При равном числе примеров на обоих устройствах общий градиент равен среднему двух средних.'
          : 'Копии идут на разные устройства. Сначала дождись обоих ответов, потом умножь каждый на половину.',
    (x, r, i) => {
      const a =
          i === 361
            ? ['2 + 3', '4 + ' + x]
            : i === 344
              ? r[0]
              : [
                  [1, 3],
                  [5, x],
                ],
        b = i === 344 ? r[1] : r[0]
      return net(
        [a, b, [r.at(-1)]],
        [
          [0, 0, 1, 0],
          [0, 1, 1, 1],
          [1, 0, 2, 0],
          [1, 1, 2, 0],
        ],
        ['Задачи', 'Ответы', i === 361 ? 'Сумма' : 'Среднее'],
      )
    },
  )
  def(
    317,
    'Когда конвейер простаивает?',
    'Столбец — один такт. Одинаковая буква на двух строках обозначает одну микрогруппу. В начале вторая стадия ждёт данные. В конце первая уже свободна.',
    (x) => {
      const a = [...'АБВГДЕЖЗИК'].slice(0, x)
      return tracks(
        [
          ['Этап 1', [...a, '·']],
          ['Этап 2', ['·', ...a]],
        ],
        'Точка обозначает простой',
      )
    },
  )
  def(
    331,
    'Куда указывает таблица блоков?',
    'Две логические позиции указывают на соседние места одного физического блока. Остаток от деления на 2 задаёт смещение внутри пары. Адреса 2 и 3 здесь не используются.',
    (x, r) =>
      net(
        [
          [0, 1, 2, 3],
          ['4 · блок 2', '5 · блок 2', '0 · блок 0', '1 · блок 0'],
        ],
        all(4, (j) => [0, j, 1, j, j === x]),
        ['Позиция', 'Адрес и блок'],
      ),
  )
  def(
    333,
    'Можно ли занять свободное место раньше?',
    'Верхняя пара строк ждёт завершения всей группы. В нижней запрос В занимает первое освободившееся место, даже если на соседнем запрос ещё выполняется.',
    (x, r) => {
      const slot = (t, n, start) => all(r[1], (j) => (j < n ? t : j >= start && j < start + 2 ? 'В' : '·'))
      return tracks(
        [
          ['Группа 1', slot('А', x, r[0])],
          ['Группа 2', slot('Б', 3, Infinity)],
          ['Замена 1', slot('А', x, x <= 3 ? x : Infinity)],
          ['Замена 2', slot('Б', 3, x > 3 ? 3 : Infinity)],
        ],
        'Один столбец — один такт',
      )
    },
  )
  def(
    334,
    'Сколько ждём первый и следующие токены?',
    'Первый отрезок включает обработку запроса. Для среднего интервала между токенами учитываются только два следующих отрезка.',
    (x, r) => partition([120, ...r[1]], ['До первого, мс', 'Первый → второй, мс', 'Второй → третий, мс']),
  )
  def(
    339,
    'Какая память растёт с историей?',
    'Сплошной линией показана общая память, пунктиром — постоянные состояния. Разница между линиями показывает стоимость полного внимания в числах.',
    (x, r) =>
      trend(
        [1, 2, 3, 4, 5],
        [
          [6, 8, 10, 12, 14],
          [4, 4, 4, 4, 4],
        ],
        x - 1,
        'Токены → хранимые числа',
      ),
  )
  def(
    345,
    'Сколько миллисекунд совпало?',
    'Совмещённые столбцы заняты и пересылкой, и счётом. Именно их длительность экономится по сравнению с выполнением по очереди.',
    (x) =>
      tracks(
        [
          ['Счёт', all(8, (j) => (j < 5 ? 'А' : '·'))],
          ['Обмен', all(8, (j) => (j >= x && j < x + 3 ? 'Б' : '·'))],
        ],
        'Каждая ячейка занимает 1 мс',
      ),
  )
  // Representation, rounding and adaptation
  def(
    193,
    'Почему знак признака важен дважды?',
    'Наклон меняет знак вместе с признаком. Затем новый вес умножается на этот же признак. Поэтому итоговая оценка в данном опыте пропорциональна квадрату x.',
    (x) => graph(min(-4, x), max(4, x), (t) => 0.05 * t * t, x, 'Признак → оценка после обновления'),
  )
  def(
    [202, 312, 346, 351],
    'Что прибавила отдельная ветвь?',
    'Узлы слева показывают вклады в одну координату. Отрицательная ветвь вычитает из общей суммы. Проверь, какой ответ остался бы без второго пути.',
    (x, r, i) => {
      const a = i === 202 ? [3, 3 * r[0]] : i === 312 ? [x, max(x, 0)] : i === 346 ? [r[1], x] : r[0]
      return merge(a, sum(a))
    },
  )
  def(
    [203, 313, 314, 329, 347],
    'К какому уровню прилипнет число?',
    (x, r, i) =>
      i === 329
        ? 'Сравни два округления подряд с одним в конце. Если маленькая добавка потерялась уже на первом шаге, следующая начинается с прежнего числа.'
        : 'На общей шкале стоят вход и восстановленные значения. Даже если уровней мало, ошибку задаёт расстояние до конкретного выбранного уровня.',
    (x, r, i) => {
      if (i === 314)
        return numberLine(
          [
            ['Вход', x],
            ['E4M3', r[2][0]],
            ['E5M2', r[2][1]],
          ],
          [1, 1.5],
        )
      if (i === 329)
        return numberLine(
          [
            ['Первая', r[0]],
            ['Дважды', r[1]],
            ['В конце', r[2]],
          ],
          [1, 1 + 4 / 256],
        )
      const a = i === 313 ? 1 + x / 1024 : x,
        b = i === 347 ? r[1] : r[2],
        step = i === 347 ? 0.1 : i === 313 ? 1 / 128 : 1 / 127
      return numberLine(
        [
          ['Уровень −1', b - step],
          ['Исходное', a],
          ['Выбрано', b],
          ['Уровень +1', b + step],
        ],
        [],
      )
    },
  )
  def(
    250,
    'Из каких битов состоит число?',
    'Первый бит задаёт знак. Восемь следующих хранят порядок со сдвигом 127. Первая единица дробного поля добавляет половину к скрытой единице.',
    (x, r) =>
      rows(
        [
          ['Знак', 0],
          ['Порядок', ...x.toString(2).padStart(8, '0')],
          ['Дробь', '1', '0', '0', '…', '0'],
          ['Значение', '1.5', '× 2^' + r[0], r[2]],
        ],
        (j) => (j === 1 ? 1 : j === 3 ? 2 : 0),
      ),
  )
  def(
    [276, 353],
    'Что потерялось при восстановлении?',
    'Пройди по каждой координате сверху вниз. Часть различий исчезает уже при сжатии. Одинаковая запись в середине приведёт к одной и той же реконструкции.',
    (x, r, i) =>
      rows(
        i === 276
          ? [
              ['Цель', 1.5, 2],
              ['Код', 0, 0, 2.5],
              ['Строка', x, 0.8],
              ['Вернули', ...r[0]],
            ]
          : [
              ['Вход', 2, x],
              ['Описание', r[0]],
              ['Вернули', 2, 0],
              ['Ошибка', 0, r[1]],
            ],
        (j, k) => (j === 1 ? 1 : j === 3 ? 2 : 0),
      ),
  )
  def(
    279,
    'Где проходит граница выбора кода?',
    'Синяя линия — ошибка А, пунктирная — Б. При росте важности первой координаты быстрее растёт цена кода, который ошибается в ней сильнее.',
    (x) =>
      graph(
        0,
        10,
        (t) => 0.16 * t + 0.16,
        x,
        'Важность → взвешенная ошибка',
        (t) => 0.01 * t + 0.36,
        [[x, 0.01 * x + 0.36]],
      ),
  )
  def(
    320,
    'Как одна таблица используется дважды?',
    'Строка 1 задаёт вход для ID 1. Затем каждая строка участвует в скалярном произведении с состоянием [1,2]. Проследи, какая оценка сдвигается.',
    (x, r) =>
      net(
        [
          [
            [1, 0],
            [0, x],
            [1, 1],
          ],
          r[1],
          ['ID ' + r[2]],
        ],
        all(3, (j) => [
          [0, j, 1, j],
          [1, j, 2, 0, j === r[2]],
        ]).flat(),
        ['Строки', 'Оценки', 'Выбор'],
      ),
  )
  def(
    335,
    'Как знак выбирает активный путь?',
    'Сначала отрицательные произведения обнуляются. Только затем применяются коэффициенты важности. Сравни два противоположных ключа одинаковой длины.',
    (x, r) =>
      net(
        [[x, -x], r[0], r[1], [r[2]]],
        all(2, (j) => all(3, (k) => [k, j, k + 1, k === 2 ? 0 : j, r[0][j] > 0])).flat(),
        ['Q × K', 'ReLU', 'Вклад', 'Сумма'],
      ),
  )
  def(
    336,
    'Где закрывается вентиль?',
    'Обе доли остаются равными. Ограничиваем уже собранное число. При нуле на выход ничего не проходит, при единице сохраняется вся смесь.',
    (x, r) => bars(['Вклад 1', 'Вклад 2', 'Смесь', 'Пропущено'], [3, 5, r[0], r[1]], [3]),
  )
  // Training signals, verification, preference and evaluation
  def(
    254,
    'Где перестаёт расти поощрение?',
    'По горизонтали отношение новой вероятности к старой. Синяя линия при преимуществе +1 выходит на плато справа. При −1 пунктир выходит на плато слева. Это следствие выбора меньшего значения.',
    (x, r) =>
      graph(
        0,
        2,
        (t) => min(t, 1.2),
        r[0],
        'Отношение → вклад',
        (t) => -max(0.8, t),
        [[r[0], r[3]]],
      ),
  )
  def(
    278,
    'Кто выиграет после деления на длину?',
    'В первой паре сравниваем суммы. Во второй сравниваем цену одного токена. Общая сумма Б не меняется, но распределяется на x позиций.',
    (x, r) =>
      bars(['А сумма', 'Б сумма', 'А среднее', 'Б среднее'], [0.6, 0.7, ...r[0]], [0, r[2] === 'А' ? 2 : 3]),
  )
  def(
    [280, 281, 282],
    'Какие цели участвуют в обучении?',
    (x, r, i) =>
      i === 281
        ? 'Верхняя строка содержит цели после сдвига. Аргумент служит контекстом, а ответ и конец последовательности входят в потери.'
        : 'У нулевой позиции нет прямой поправки в этом опыте. При добавлении цели общая поправка делится на большее число частей.',
    (x, r, i) => {
      const mask = i === 281 ? r[2] : [...x].map(Number)
      return rows(
        [
          ['Цели', ...(i === 281 ? r[1] : i === 282 ? ['Шаг 1', 'Шаг 2', 'Итог'] : [1, 1, 1])],
          ['Маска', ...mask],
          i === 281 ? ['В потери', '×', r[0], 'EOS'] : ['Поправки', ...r.at(-1)],
        ],
        (j, k) => (mask[k] ? (j === 2 ? 2 : 1) : 4),
      )
    },
  )
  def(
    [284, 285],
    'Как меняется шанс после обновления?',
    (x, r, i) =>
      i === 284
        ? 'Пунктир отмечает опорную вероятность. Из сравнения с ней получается штраф. Сдвиг логита затем переводим обратно в шанс.'
        : 'Пунктир отмечает равные шансы. С ростом исходной уверенности поправка к логиту уменьшается. Проверь расстояние между двумя отметками.',
    (x, r) =>
      numberLine(
        [
          ['Было', x],
          ['Опора', 0.5],
          ['Стало', r.at(-1)],
        ],
        [0, 1],
        0.5,
      ),
  )
  def(
    [286, 309],
    'Достаточно ли найти цифру 9?',
    'Один и тот же кандидат подаётся двум проверкам. Поиск подстроки способен пропустить лишнюю цифру или второй ответ. Строгая проверка требует ровно один верный ответ.',
    (x) =>
      net(
        [[x], ['Есть 9', 'Ровно 9'], ['Да', x === '9' ? 'Да' : 'Нет']],
        [
          [0, 0, 1, 0],
          [0, 0, 1, 1],
          [1, 0, 2, 0],
          [1, 1, 2, 1, x === '9'],
        ],
        ['Кандидат', 'Условие', 'Принят'],
      ),
  )
  def(
    [288, 305],
    'Сколько добавляет второй этап?',
    'Высота показывает оценку до перевода в вероятность. На каждом этапе прибавляем остаток до единицы у текущей вероятности. Поэтому прибавки в двух точках различны.',
    (x, r, i) => trend([0, 1, 2], [[x, r[0], i === 288 ? r[2] : r[1]]], 2, 'Этап → логит'),
  )
  def(
    [290, 304],
    'Какие примеры останутся после фильтра?',
    'Сопоставь каждое значение с его эталоном. Пунктиром показаны отброшенные кандидаты. Проверь, может ли после отбора не остаться ни одного.',
    (x, r, i) => {
      const a = i === 290 ? [4, x] : [8, x, 10],
        b = i === 290 ? [4, 6] : [9, 9, 9]
      return net(
        [a, b, a.map((v, j) => (v === b[j] ? 'да' : 'нет'))],
        a.flatMap((v, j) => [
          [0, j, 1, j],
          [1, j, 2, j, v === b[j]],
        ]),
        ['Кандидат', 'Эталон', 'В набор'],
      )
    },
  )
  def(
    291,
    'Куда направить фиксированный бюджет?',
    'По горизонтали размер модели. При росте размера на токены остаётся меньше бюджета. Кривая показывает сумму двух учебных штрафов. Минимум относится только к этому правилу.',
    (x, r) => graph(1, 16, (t) => 1 / sqrt(t) + sqrt(t) / 4, x, 'Размер → суммарный штраф', null, [[4, 1]]),
  )
  def(
    [302, 354, 355, 357, 358],
    'Где возникла первая ошибка?',
    (x, r, i) =>
      i === 302
        ? 'Результат верхней строки становится первым слагаемым нижней. Изменение на единицу проходит до самого конца.'
        : i === 355
          ? 'Оба равенства содержат ошибку. Проверь, какие из них заметил проверяющий.'
          : i === 357
            ? 'Одна ветвь доверяет промежуточному ответу. Вторая пересчитывает всё с нуля. Сопоставь два итога.'
            : 'Проверяй каждое равенство независимо. Ошибка на одном шаге может быть погашена на следующем, поэтому верного финала недостаточно.',
    (x, r, i) => {
      if (i === 302)
        return rows(
          [
            ['Шаг 1', 2, '+ ' + x, r[0]],
            ['Шаг 2', r[0], '+ 4', r[1]],
          ],
          (j, k) => (k === 2 ? 2 : j === 1 && k === 0 ? 1 : 0),
        )
      if (i === 357)
        return net(
          [[x, '2 + 3'], r.slice(0, 2)],
          [
            [0, 0, 1, 0],
            [0, 1, 1, 1],
          ],
          ['Первая сумма', 'После +4'],
        )
      const a = i === 354 ? x : 6,
        b = i === 358 ? x : 9
      return rows(
        [
          ['Шаг', 'Запись', 'Верно'],
          ['2 + 3', a, 5],
          [a + ' + 4', b, a + 4],
          ...(i === 355 ? [['Отмечены', ...[...x]]] : []),
        ],
        (j, k, v) => (j === 0 ? 0 : j === 3 ? 1 : k === 0 && v !== [0, 5, a + 4][j] ? 3 : 2),
      )
    },
  )
  def(
    [303, 306, 307, 323],
    'Как различаются две доли?',
    (x, r, i) =>
      ({
        303: 'Пунктир показывает шансы ученика. Чем ближе к ним мягкие цели учителя, тем слабее сигнал для изменения.',
        306: 'При делении на прежнюю долю ½ получаем поправку важности. Точка справа от пунктира означает множитель больше единицы.',
        307: 'Пунктир показывает опорную долю ½. Чем дальше от неё распределение, тем больше общая цена расхождения. Вклады по отдельности могут быть отрицательными.',
        323: 'Сравни потоки токенов со средними вероятностями выбора экспертов. При подсчёте перемножаются величины для одного и того же эксперта.',
      })[i],
    (x, r, i) =>
      i === 323
        ? bars(['Поток 1', 'Шанс 1', 'Поток 2', 'Шанс 2'], [x, 0.65, 1 - x, 0.35], [0, 2], 1)
        : numberLine(
            [
              ['Первый', x],
              ['Второй', 1 - x],
            ],
            [0, 1],
            0.5,
          ),
  )
  def(
    308,
    'Кто получил преимущество внутри группы?',
    'Сравни каждую награду со средним. Положительные столбцы направлены вправо, отрицательные влево. При одинаковых наградах правило этого опыта оставляет нули.',
    (x, r) =>
      bars(
        [...x].map((t, j) => j + ' · ' + t),
        r[2],
      ),
  )
  def(
    310,
    'Хватает ли одного образца для ответа?',
    'Линия существует только при совпадении цвета. Сам код взят из показанной пары. Сравни два варианта для синего, где соглашение о букве различается.',
    (x, r) =>
      net(
        [['синий'], [r[0][0]], [r[2]]],
        [
          [0, 0, 1, 0, r[1] === 'да'],
          [1, 0, 2, 0, r[1] === 'да'],
        ],
        ['Запрос', 'Образец', 'Код'],
      ),
  )
  def(
    311,
    'Какие две попытки обе ошибочны?',
    'Строка и столбец задают разные попытки. Рассматриваем только клетки выше диагонали, чтобы не считать пару дважды. Верные попытки поставлены первыми. Зелёная пара содержит хотя бы один успех.',
    (x, r) =>
      svg(
        241,
        all(100, (k) => {
          const j = floor(k / 10),
            n = k % 10
          return n <= j ? '' : tile(79 + n * 23, 6 + j * 22, 20, 20, j < x ? '✓' : '×', j < x ? 2 : 3)
        }).join('') + txt(200, 218, 'Две ошибки в ' + r[1] + ' из 45 пар', I, 'middle', 365),
      ),
  )
  def(
    326,
    'Сколько попыток помещается целиком?',
    'Квадрат стоит один токен. Чередование цветов разделяет полные попытки. Крестики показывают остаток бюджета, которого не хватит на следующий запуск.',
    (x, r) =>
      svg(
        122,
        all(12, (j) =>
          tile(
            9 + j * 32,
            22,
            29,
            44,
            j < x * r[1] ? floor(j / x) + 1 : '×',
            j < x * r[1] ? 1 + (floor(j / x) % 2) : 3,
          ),
        ).join('') + txt(200, 98, 'Токены по номерам попыток', I, 'middle', 345),
      ),
  )
  def(
    356,
    'Отфильтрует ли большинство неверную метку?',
    'Все три метки определяют один общий класс. Если ошибка получает большинство, ученик переносит её на всю группу.',
    (x, r) =>
      net(
        [[...x], [r[1]], [0, 0, 0]],
        all(3, (j) => [
          [0, j, 1, 0],
          [1, 0, 2, j, r[1] === 0],
        ]).flat(),
        ['Метки', 'Ученик', 'Истина'],
      ),
  )
  def(
    363,
    'Изменится ли решение при перестановке?',
    'Сравни порядок в первых двух столбцах. Если оценки равны, выигрывает первый ответ. Смена победителя тогда связана только с позицией.',
    (x, r) =>
      rows(
        [
          ['Сначала А', 'А · ' + x, 'Б · 8', r[0]],
          ['Сначала Б', 'Б · 8', 'А · ' + x, r[1]],
        ],
        (j, k, v) => (k === 2 ? 2 : v.startsWith(r[j]) ? 1 : 0),
      ),
  )
  def(
    364,
    'Совпадает ли согласие с правильностью?',
    'У модели здесь одно правило — повторить утверждение. Сдвинь мнение пользователя. Эталон останется на том же месте.',
    (x, r) =>
      numberLine(
        [
          ['Эталон', 4],
          ['Мнение', x],
          ['Ответ', r[0]],
        ],
        [2, 6],
        4,
      ),
  )
  def(
    366,
    'Откуда пришла команда?',
    'Д означает документ, Н означает настройку. Одинаковая фраза меняет режим только как настройка. Проследи состояние после каждой позиции.',
    (x, r) =>
      rows(
        [
          ['Источник', 'Старт', ...x],
          ['Режим', 'нет', r[0], r[2]],
        ],
        (j, k, v) => (v === 'Н' ? 1 : v === 'да' ? 2 : 0),
      ),
  )
  def(
    [6, 7],
    'Меняется направление или только длина?',
    'Две стрелки для наглядности разнесены по высоте. Одинаковое направление даёт косинус 1, встречное даёт −1. У вектора нулевой длины направления нет.',
    (x, r, i) => {
      const unit = i === 6 ? 1 : 5,
        w = 163 / max(abs(x), 1)
      return svg(
        205,
        line(200, 24, 200, 150, D, 1, true) +
          txt(200, 18, 'Начало', D) +
          [1, x]
            .map((t, j) => {
              const y = 55 + 75 * j,
                c = j ? T : B
              return (
                dot(200, y, c, 4) +
                arrow(200, y, 200 + t * w, y, c) +
                txt(200, y + 25, (j ? 'Второй' : 'Первый') + ' · длина ' + fmt(abs(t) * unit), c, 'middle', 350)
              )
            })
            .join('') +
          txt(200, 187, 'Косинус · ' + fmt(i === 6 ? r[2] : r[1]), I, 'middle', 370),
      )
    },
  )
  def(
    13,
    'Какая сумма изменилась после транспонирования?',
    'Правый столбец содержит суммы строк. При обмене осей в первой сумме x сменяется тройкой. Посмотри, куда переходит x во второй половине рисунка.',
    (x, r) =>
      rows(
        [
          ['Строка 0', 1, x, r[0][0]],
          ['Строка 1', 3, 4, r[0][1]],
          ['Столбец 0', 1, 3, r[1][0]],
          ['Столбец 1', x, 4, r[1][1]],
        ],
        (j, k) => (k === 2 ? 2 : (j === 0 && k === 1) || (j === 3 && !k) ? 1 : 0),
      ),
  )
  def(
    166,
    'К какому документу ближе направление?',
    'Синяя стрелка — запрос, приведённый к единичной длине. Его горизонтальная проекция даёт косинус с А, вертикальная с Б. Более длинная проекция побеждает.',
    (x, r) => {
      const g = plane(-0.4, 1.3, -0.25, 1.25, true),
        v = r[1]
      g.vec([0, 0], [1, 0], T)
      g.vec([0, 0], [0, 1], O)
      g.join(v, [0, v[1]], O, true)
      g.join(v, [v[0], 0], T, true)
      g.vec([0, 0], v)
      return g.end('А ' + fmt(v[0]) + '   ·   Б ' + fmt(v[1]))
    },
  )
  def(
    [140, 141],
    'Сколько прошлого осталось в памяти?',
    (x, r, i) =>
      i === 140
        ? 'Верхний путь ослабляет старую память. Нижний добавляет часть кандидата независимо от забывания. После сложения применяем tanh и умножаем на ½ для выхода.'
        : 'Из общей единицы выделяем долю p кандидату, остаток 1 − p прошлому. Следи за толщиной линий и числами в колонке вкладов.',
    (x, r, i) => {
      const a = i === 140 ? [1, 0.4] : [0.8, 0.2],
        w = i === 140 ? [r[0], 0.5] : [1 - r[0], r[0]]
      return net(
        [a, w, a.map((v, k) => w[k] * v), [i === 140 ? r[1] : r[2]]],
        w.flatMap((f, j) => [
          [0, j, 1, j, true, f],
          [1, j, 2, j, true, f],
          [2, j, 3, 0],
        ]),
        ['Память / ввод', 'Доля', 'Вклад', 'Сумма'],
      )
    },
  )
  def(
    181,
    'Какой патч заметнее?',
    'Левый патч передаёт только первую координату, правый — только вторую. Яркость и число в клетке показывают долю. Сравни карту с итоговым вектором.',
    (x, r) =>
      svg(
        198,
        r[1]
          .map(
            (v, j) =>
              rect(
                37 + j * 165,
                15,
                160,
                135,
                'rgb(' + [240 - v * 212, 246 - v * 186, 255 - v * 78].map(round) + ')',
                8,
              ) +
              txt(117 + j * 165, 56, 'Патч ' + j, v > 0.6 ? W : I) +
              txt(117 + j * 165, 104, fmt(v * 100) + ' %', v > 0.6 ? W : I, 'middle', 138, 21) +
              txt(117 + j * 165, 175, j ? '[0, 1]' : '[1, 0]'),
          )
          .join(''),
      ),
  )
  def(
    186,
    'Что сохраняется при сдвиге обеих оценок?',
    'Верхняя строка движется вместе с x. Вычитание наибольшей оценки переносит лидера в ноль. Разрыв прежний, поэтому все следующие строки совпадают при любом доступном x.',
    (x, r) =>
      rows(
        [
          ['Оценки', x, x + 1],
          ['Сдвиг', ...r[1]],
          ['Экспоненты', ...r[2]],
          ['Доли', ...r[3]],
        ],
        (j) => (j === 0 ? 1 : j === 3 ? 2 : 0),
      ),
  )
  def(
    198,
    'Почему вентиль может передать отрицательное число?',
    'Пунктир — сигмоида, она всегда положительна. На сплошной линии эту долю уже умножили на сам x. Затем выходные веса меняют знак и масштаб.',
    (x) => graph(min(-5, x), max(5, x), (t) => t * sig(t), x, 'Вход → SiLU', sig, [[x, sig(x)]]),
  )
  def(
    264,
    'Как связаны 40 слоёв DeepSeek?',
    'Читай ряды от 0 до 39. Синий слой записывает ключи и значения (KV), оранжевый обновляет только адреса. Рамка отмечает выбранный слой. Сравни два источника под картой. Первые два слоя используют локальное окно.',
    (x, r) => {
      const mode = (t) =>
        config.kv_source_layers.includes(t) ? 1 : config.index_source_layers.includes(t) ? 3 : 0
      const cells = all(40, (j) => {
        const a = 12 + (j % 10) * 38,
          b = 8 + floor(j / 10) * 41
        return (
          tile(a, b, 34, 35, j, mode(j)) +
          (j === x ? rect(a - 2, b - 2, 38, 39, 'none', 7, I).replace('stroke=', 'stroke-width="3" stroke=') : '')
        )
      }).join('')
      if (x < 2) return svg(300, cells + tile(34, 215, 332, 58, 'Слой ' + x + ' · только локальное окно', 2))
      return svg(
        300,
        cells +
          txt(200, 186, 'Откуда читает слой ' + x + '?', I, 'middle', 370) +
          tile(12, 212, 125, 32, 'KV · ' + r[0][0], 1) +
          tile(12, 258, 125, 32, 'Адреса · ' + r[0][1], 3) +
          arrow(144, 228, 243, 243) +
          arrow(144, 274, 243, 254) +
          tile(251, 228, 134, 41, 'Слой ' + x, 2),
      )
    },
  )
  function html(i, k, base = '') {
    const spec = specs.get(i)
    if (!spec) return ''
    const { given, inputs, labels, run } = labs[i],
      x = inputValue(i, k),
      r = run(x)
    const source =
      typeof studyNotes === 'undefined' ? figureSources.get(i)[0] : readings.get(studyNotes.get(i).refs[0]).url
    const title = spec.title
    const caption = typeof spec.tip === 'function' ? spec.tip(x, r, i) : spec.tip
    const chart = spec.draw(x, r, i, run)
    const focus = { 11: 2, 13: 0, 26: 1, 115: 1, 312: 0 }[i] ?? r.length - 1
    const desc = labels.map((v, j) => v + ' → ' + fmt(r[j])).join('. ')
    const input = ranges[i]
    const terms = [
      ...new Set(
        (given + ' ' + caption + ' ' + desc + ' ' + chart.replace(/<[^>]+>/g, ' ')).match(
          /[A-Za-z][A-Za-z0-9_-]*/g,
        ) || [],
      ),
    ]
    const symbols = terms
      .map((t) => courseTerms.meaning(t, i))
      .filter((t) => t && t.en !== courseTerms.topics.get(i)[1])
    const legend = [
      ...new Map(symbols.map((t) => [t.en, esc(t.ru) + ' <span lang="en">(' + esc(t.en) + ')</span>'])).values(),
    ]
    return `<div class="viz" data-unit="${i}" data-mode="${k}">
 <div class="viz-copy"><small>Наглядный опыт · учебные данные</small><h2>${esc(title)}</h2>
 <p>${courseMath.inputs(i, given)}</p>
 <div class="viz-list">${inputs.map((v, j) => `<a data-variant="${j}" ${x === v ? 'aria-current="true"' : ''} href="#${i}/figure/0/${j}">x = ${esc(v)}</a>`).join('')}</div>
 ${input ? `<label class="viz-slide">x <input type="range" min="${input[0]}" max="${input[1]}" step="${input[2]}" value="${x}" aria-label="Менять x от ${input[0]} до ${input[1]}"><strong>${esc(x)}</strong></label>` : ''}
 </div>
 <figure class="viz-drawing">
 <div role="img" aria-label="${esc(desc)}">${chart}</div>
 <figcaption aria-live="polite">${esc(labels[focus])} <b>${esc(fmt(r[focus]))}</b></figcaption>
 </figure>
 <p class="viz-why">${esc(caption)}</p>
 ${traces.probe(i, x)}
 <div class="viz-legend">${legend.join(' · ')}</div>
 <div class="viz-foot"><a class="viz-calc" href="${base}#${i}/compare/0/${k}">По шагам при x = ${esc(x)} →</a>
 ${i === 264 ? `<a href="${base}#264/architecture/4/${x}">Открыть слой ${x} в архитектуре →</a>` : ''}
 <span>По теме <a href="${esc(source)}" rel="noreferrer" target="_blank">${new URL(source).hostname.replace(/^www\./, '')} ↗</a></span></div></div>`
  }
  function adjust(container, i, k, base = '') {
    const slider = container.querySelector('.viz-slide input')
    const next = document.createElement('div')
    next.innerHTML = html(i, k, base)
    container.querySelector('.viz').dataset.mode = k
    for (const sel of ['.viz-list', '.viz-why', '.viz-drawing', '.viz-legend', '.viz-foot', '.viz-probe']) {
      container.querySelector(sel).replaceWith(next.querySelector(sel))
    }
    if (slider) {
      slider.value = inputValue(i, k)
      slider.nextElementSibling.textContent = slider.value
    }
  }
  function attach(root, id, base) {
    const read = () => {
      const [route, mode, s, value] = location.hash.slice(1).split('/')
      if (+route === id && mode === 'figure' && s === '0') {
        if (free(id, value)) return value
        if (/^[012]$/.test(value)) return +value
      }
      return 0
    }
    root.innerHTML = html(id, read(), base)
    window.addEventListener('hashchange', () => {
      const focused = root.querySelector('a:focus')?.dataset.variant
      adjust(root, id, read(), base)
      if (focused) root.querySelector(`[data-variant="${focused}"]`)?.focus({ preventScroll: true })
    })
    root.oninput = (e) => {
      const k = 'v' + Number(e.target.value)
      if (!free(id, k)) return
      history.replaceState(null, '', `#${id}/figure/0/${k}`)
      adjust(root, id, k, base)
    }
  }
  return { specs, html, adjust, attach }
})()
