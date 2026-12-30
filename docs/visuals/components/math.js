// Common notation for generated lessons and the interactive workbook.
const courseMath = (() => {
  const escape = courseUI.esc
  const numeric = (rows) =>
    rows.length > 0 &&
    rows.every(
      (r) =>
        Array.isArray(r) &&
        r.length &&
        r.length === rows[0].length &&
        r.every((v) => /^[!≈]?[-+−]?(?:\d+(?:\.\d+)?(?:e[+-]?\d+)?|∞|\?)$/i.test(String(v))),
    )
  // One light-DOM component. Its content is also rendered in the offline
  // reader and in the Node checks, without a DOM or a network dependency.
  const component = (kind, body, classes = '', attributes = '') =>
    `<course-math data-kind="${kind}" class="${classes}"${attributes}>${body}</course-math>`
  function heatmap(values, { title, rows, cols }, renderCell) {
    const n = values[0].length
    const label = (v) => `<span class="at-axis">${escape(v)}</span>`
    const header = cols ? (rows ? label('') : '') + cols.map(label).join('') : ''
    const cells = values
      .map((row, i) => (rows ? label(rows[i]) : '') + row.map((v, j) => renderCell(v, i, j)).join(''))
      .join('')
    return component(
      'heatmap',
      header + cells,
      `at-map${rows?.some((v) => String(v).length > 3) ? ' at-words' : ''}`,
      ` role="group" data-stride="${n}" aria-label="${escape(title)}" style="--at-cols:${n + (rows ? 1 : 0)}"`,
    )
  }
  // SVG plots need their own coordinate space, but use the same frame and
  // row/column coordinates for the plain and heat-mapped variants.
  function svgGrid(rows, { left, top, width, height, frame = true }, draw) {
    const right = left + rows[0].length * width
    const h = rows.length * height
    const cells = rows
      .map((row, i) => row.map((v, j) => draw(v, i, j, left + j * width, top + i * height)).join(''))
      .join('')
    const brackets = frame
      ? `<path d="M${left + 1} ${top}h-5v${h}h5 M${right - 1} ${top}h5v${h}h-5" fill="none" stroke="#435675" stroke-width="1.5"/>`
      : ''
    return `<g class="mx-plot" data-rows="${rows.length}">${cells}${brackets}</g>`
  }
  const operator = /^[+−×÷=≈→*/-]$/
  const atom = /^(?:[≈−+-]?(?:\d+(?:\.\d+)?(?:e[+-]?\d+)?|∞|[a-z])(?:²|³)?|[?½¼¾])$/i
  const isWork = (v) => /[²³√]|[\d)]\s*[+−×÷*/-]/.test(v)
  const expression = (s) =>
    atom.test(s) ||
    operator.test(s) ||
    (/^[\dxyzabwh\s.+−×÷=≈→*/()²³√½¼¾∞?-]+$/i.test(s) && /[\d+−×÷=*/]/.test(s))
  const vector = /\[(?:[xyzabwe≈+\-−\d.∞?²³×÷*/()√½¼¾\s]+,)+[xyzabwe≈+\-−\d.∞?²³×÷*/()√½¼¾\s]+\]/g
  const matrixPattern = `\\[${vector.source}(?:,\\s*${vector.source})+\\]`
  const arrays = new RegExp(`${matrixPattern}|${vector.source}`, 'g')
  const onlyArray = new RegExp(`^(?:${arrays.source})$`)
  // Keep the original text (including unary signs) selectable. No eval or
  // HTML from lesson data: the same tokenizer is used in grid cells and prose.
  function tokens(source) {
    const parts = String(source).split(
      /([×÷=→≈]|(?<=[\d²³)\]a-df-z])\s*[+−*/-]\s*(?=[(√\d[−a-z])|(?<=\s)[+−*/-](?=\s))/gi,
    )
    return parts
      .map((part, i) => {
        if (i % 2) {
          if (part === '≈' && !parts[i - 1]) return part
          return `<span class="mx-op">${escape(part)}</span>`
        }
        const result = i > 0 && /^[=≈→]$/.test(parts[i - 1]) && atom.test(part.trim())
        return result ? `<strong class="mx-answer">${escape(part)}</strong>` : escape(part)
      })
      .join('')
  }
  function mathContent(source) {
    let html = '',
      start = 0
    for (const match of source.matchAll(arrays)) {
      if (match.index && /[\p{L}\d_]/u.test(source[match.index - 1])) continue
      html += tokens(source.slice(start, match.index))
      const rows = [...match[0].matchAll(vector)].map(([row]) =>
        row
          .slice(1, -1)
          .split(',')
          .map((v) => v.trim()),
      )
      if (rows.length === 1) html += array(rows, { compact: true })
      else if (numeric(rows)) html += array(rows, { inline: true })
      else html += escape(match[0])
      start = match.index + match[0].length
    }
    return html + tokens(source.slice(start))
  }
  function calculation(source, inline = false) {
    const body = mathContent(String(source))
    if (inline && onlyArray.test(source)) return body
    return component('operation', body, inline ? 'mx-expression' : 'mx-expression mx-work')
  }
  // Recognise only unambiguous numeric runs in explanations. In particular
  // don't treat layer IDs, dates, URLs, source code or array indices as sums.
  const atomPattern = String.raw`[−-]?(?:\d+(?:\.\d+)?|[xyzabwh]|½|¼|¾)[²³]?`
  const operandPattern = `(?:${arrays.source}|√?\\(?${atomPattern}\\)?)`
  const run = new RegExp(
    `(?<![\\p{L}\\d_.])(?:${operandPattern}(?:\\s*(?:[×÷+−=≈*/→]| - )\\s*${operandPattern})+|${arrays.source})(?![\\p{L}\\d_])`,
    'gu',
  )
  function text(source) {
    source = String(source)
    let html = '',
      start = 0
    for (const match of source.matchAll(run)) {
      html += escape(source.slice(start, match.index)) + calculation(match[0], true)
      start = match.index + match[0].length
    }
    return html + escape(source.slice(start))
  }
  function decorate(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
    const changes = []
    for (let node; (node = walker.nextNode());) {
      if (!/[\d\]²³)xyzabwh]\s*[×÷+−=≈*/→-]|\[[xyzab\d≈−-]/.test(node.data)) continue
      if (
        node.parentElement.closest(
          'course-math[data-kind],.atlas,svg,pre,code,script,style,input,textarea,button,select,a,.rust-view,.term-key,.mx-caption,.mx-line,.mx-pairs,.mx-sum,.bars',
        )
      )
        continue
      const html = text(node.data)
      if (html.includes('<course-math')) changes.push([node, html])
    }
    const template = document.createElement('template')
    for (const [node, html] of changes) {
      template.innerHTML = html
      node.replaceWith(template.content)
    }
  }
  function grid(rows, options = {}) {
    if (!rows[0]?.length) return ''
    const data = rows.map((row) => row.map((v) => String(v).replace(/^!/, '').trim()))
    const mark = (r, c) => options.mark?.(r, c) || (String(rows[r][c]).startsWith('!') ? 'mx-left' : '')
    if (!numeric(data) && !data.every((row) => row.length === data[0].length && row.every(expression))) {
      // Labelled and ragged examples aren't rectangular numeric matrices.
      // Keep column alignment without inventing missing coordinates.
      const body = courseUI.table([], data, {
        wrapper: '',
        rowHeader: false,
        cell: (v, r, c) => ({ html: text(v), className: mark(r, c) }),
      })
      return component('table', body, 'mx-records')
    }
    if (data[0].length === 1 && data.length === 1)
      return isWork(data[0][0]) ? calculation(data[0][0]) : scalar(data[0][0])
    // A row like "4,÷,2,=,2" is one calculation. Some worked examples
    // instead pair each expression with its result in the row below.
    const steps = (lines) => component('steps', lines.map((v) => calculation(v)).join(' '), 'mx-steps')
    if (
      data.every((row) =>
        row.some((v, j) => j > 0 && j < row.length - 1 && operator.test(v) && !operator.test(row[j - 1])),
      )
    )
      return steps(data.map((row) => row.join(' ')))
    if (data.every((row) => row.length === 2 && isWork(row[0]) && atom.test(row[1])))
      return steps(data.map((row) => row.join(' → ')))
    if (data.length === 2 && data[0].every(isWork) && data[1].every((v) => atom.test(v)))
      return steps(data[0].map((v, j) => `${v} → ${data[1][j]}`))
    return array(data, { ...options, mark })
  }
  function compactArray(kind, body) {
    // Keep literal delimiters for copying and speech; draw the same frame at every scale.
    return component(
      kind,
      `<span class="mx-delimiter">[</span>${body}<span class="mx-delimiter">]</span>`,
      'mx-compact',
    )
  }
  function collection(items) {
    return compactArray('list', items.join(', '))
  }
  function array(
    rows,
    { mark = () => '', link, label = '', inline = false, compact = false, indexed = false } = {},
  ) {
    const cols = rows[0].length
    const name = label || (rows.length === 1 ? 'Вектор' : 'Матрица')
    const body = rows
      .map((row, r) =>
        row
          .map((v, c) => {
            const state = mark(r, c)
            const content = atom.test(v) ? escape(v) : tokens(v)
            if (compact) return `<span class="mx-unit">${content}</span>`
            const tag = link
              ? `a href="${escape(link(r, c))}" aria-label="Ячейка ${r}, ${c} · ${escape(v)}"`
              : 'span'
            const axes = indexed
              ? `${r === 0 ? `<small class="mx-col">${c}</small>` : ''}${c === 0 ? `<small class="mx-row">${r}</small>` : ''}`
              : ''
            return `<${tag} class="mx-cell ${state || ''}">${axes}${content}</${link ? 'a' : 'span'}>`
          })
          .join(compact ? ', ' : ''),
      )
      .join('')
    if (compact) return compactArray('vector', body)
    const wide =
      cols >= 5 ||
      rows[0].reduce((width, _, c) => width + Math.max(...rows.map((row) => String(row[c]).length)), 0) > 12
    const multiline = rows.length === 1 && wide && !indexed
    const matrix = rows.length > 1 && cols > 1
    const classes = `mx-window${matrix ? ' mx-matrix' : ''}${wide ? ' mx-wide' : ''}${multiline ? ' mx-sequence' : ''}${inline ? ' mx-inline' : ''}`
    return component(
      matrix ? 'matrix' : 'vector',
      `<span class="mx-array" style="--mx-cols:${cols}" data-rows="${rows.length}" role="group" aria-label="${escape(name)}, ${rows.length} на ${cols}">${body}</span>`,
      classes + (indexed ? ' mx-indexed' : ''),
    )
  }
  function value(data, format, prior, compare = false) {
    if (!Array.isArray(data) || !data.length) return ''
    const flat = !Array.isArray(data[0])
    const rows = flat ? [data] : data
    if (!numeric(rows)) return ''
    return array(
      rows.map((row) => row.map(format)),
      {
        inline: true,
        mark: (r, c) =>
          compare && format(rows[r][c]) !== format(flat ? prior?.[c] : prior?.[r]?.[c]) ? 'mx-new' : '',
      },
    )
  }
  function relation(parts, { shape = true, layout = '' } = {}) {
    const body = parts
      .map((part) => {
        if (typeof part === 'string') return `<span class="mx-op">${escape(part)}</span>`
        const { name, rows, mark, link } = part
        const dimensions = shape ? `<span class="mx-shape">${rows.length} × ${rows[0].length}</span>` : ''
        return `<span class="mx-part"><span class="mx-name">${escape(name)}</span>${array(rows, { label: name, mark, link })}${dimensions}</span>`
      })
      .join(' ')
    return component('relation', body, `mx-line ${layout}`)
  }
  function product(A, B, index, { link, visible = Infinity, trace = true, short = false } = {}) {
    const n = B[0].length,
      r = Math.floor(index / n),
      c = index % n
    const products = A[r].map((x, j) => x * B[j][c])
    const sum = products.reduce((a, b) => a + b, 0)
    const C = A.map((row, i) =>
      B[0].map((_, k) => (i * n + k < visible ? row.reduce((total, x, j) => total + x * B[j][k], 0) : '?')),
    )
    const known = index < visible
    const pair = (a, b) =>
      `<span class="mx-left">${escape(a)}</span> <span class="mx-op">×</span> <span class="mx-right">${escape(b)}</span>`
    const chosen = `<span class="mx-left">Строка ${r}</span> и <span class="mx-right">столбец ${c}</span>`
    const caption = `${chosen} <span aria-hidden="true">→</span> <span class="mx-out">${n === 1 ? 'y' : 'C'}[${n === 1 ? r : r + ', ' + c}]</span>`
    const equation =
      A[r].map((x, j) => pair(x, B[j][c])).join(' <span class="mx-op">+</span> ') +
      ' <span class="mx-op">=</span> ' +
      `<strong class="mx-out">${known ? sum : '?'}</strong>`
    const expanded = products.map((p, j) => `<span>${pair(A[r][j], B[j][c])} = <b>${p}</b></span>`).join('')
    return `<div class="mx-product"><div class="mx-caption">${caption}</div>
    ${
      short
        ? ''
        : relation(
            [
              { name: 'A', rows: A, mark: (i) => (i === r ? 'mx-left' : '') },
              '×',
              { name: n === 1 ? 'x' : 'B', rows: B, mark: (_, j) => (j === c ? 'mx-right' : '') },
              '=',
              {
                name: n === 1 ? 'y' : 'C',
                rows: C,
                mark: (i, j) => (i === r && j === c ? 'mx-out' : ''),
                link,
              },
            ],
            { layout: 'matrices' },
          )
    }
    ${
      trace
        ? `<div class="mx-trace" aria-live="polite">
    ${known ? `<div class="mx-pairs">${expanded}</div>` : ''}
    <div class="mx-sum">${component('operation', equation, 'mx-expression mx-work')}</div></div>`
        : ''
    }</div>`
  }
  // Shared operands for the worked examples, interactive charts and stories.
  const left = (x = 1) => [
    [x, 2, 2],
    [3, 4, 1],
    [2, 1, 3],
  ]
  const right = (x = 5) => [
    [x, 6, 1],
    [7, 8, 2],
    [1, 2, 3],
  ]
  const projection = [
    [1, 0, 0],
    [0, 0.5, 0],
    [1, 0, 1],
  ]
  const dense = [
    [1, 2, 1],
    [-1, 1, 2],
    [2, -1, 1],
  ]
  const numbered = (id) => Array.from({ length: id === 9 ? 4 : 3 }, (_, r) => [1, 2, 3].map((x) => 3 * r + x))
  function operands(id, x) {
    switch (id) {
      case 11:
        return [left(x), right()]
      case 13:
        return [
          [
            [1, x, 2],
            [3, 4, 1],
            [2, 1, 3],
          ],
          [[1], [1], [1]],
        ]
      case 114:
        return [dense, [[1], [x], [1]]]
      case 167:
        return [projection, [[1], [x], [3]]]
      default:
        return [left(), [[x], [6], [2]]]
    }
  }
  function sample(id, index, options) {
    const [a, b] = operands(id, id === 11 ? 1 : [13, 114, 167].includes(id) ? 2 : 5)
    return product(a, b, index, options)
  }
  // A single number in the plain-text walkthrough is a scalar. Explicit
  // one-element vectors in the experiment data still retain their brackets.
  function scalar(text) {
    return component('scalar', escape(String(text).replace(/^!/, '')), 'mx-scalar')
  }
  function illustration(element) {
    const rows = [...element.querySelectorAll('.row')].map((row) => [...row.children])
    if (!rows[0]?.length) return
    const data = rows.map((row) => row.map((el) => el.textContent))
    const html = grid(data, { mark: (i, j) => (rows[i][j].classList.contains('focus') ? 'mx-left' : '') })
    if (!html) return
    element.className = 'mx-display'
    element.innerHTML = html
  }

  function pairs(selection, { route, visible = 2, total = true }) {
    const qty = [1, 2],
      price = [2, 4]
    const products = qty.map((q, j) => q * price[j])
    const bar = (label, values, color) =>
      `<span class="mx-label">${label}</span>${array([values], { label, mark: (_, j) => (j === selection || selection === 2 ? color : '') })}`
    const terms = qty.map(
      (q, j) =>
        `<span class="${selection === j ? 'mx-out' : ''}">${calculation(`${q} × ${price[j]} = ${visible > j ? products[j] : '?'}`, true)}</span>`,
    )
    const link = (name, j) =>
      `<a href="${route(j)}"${j === selection ? ' aria-current="true"' : ''}>${name}</a>`
    return `<div class="mx-dot">
    <div class="mx-pair-grid">
      <span></span><div class="mx-head">${link('Яблоки', 0)}${link('Груши', 1)}</div>
      ${bar('Количество', qty, 'mx-left')}
      ${bar('Цена', price, 'mx-right')}
      ${bar(
        'Стоимость',
        products.map((p, j) => (j < visible ? p : '?')),
        'mx-out',
      )}
    </div>
    <div class="mx-pairs">${terms.join('')}</div>
    ${visible === 2 ? `<div class="mx-sum">${calculation(`${products.join(' + ')} = ${total ? products[0] + products[1] : '?'}`, true)} монет</div>` : ''}</div>`
  }
  function inputs(i, source) {
    const vector = (row) => array([row], { inline: true, mark: (_, c) => (row[c] === 'x' ? 'mx-left' : '') })
    const matrix = (rows, label) =>
      array(rows, { inline: true, label, mark: (r, c) => (rows[r][c] === 'x' ? 'mx-left' : '') })
    switch (i) {
      case 8:
      case 9:
        return (
          matrix(numbered(i), 'A') +
          (i === 8
            ? ' Прочитай столбец x строки 1, отсчёт с нуля. Если такого столбца нет, верни ошибку.'
            : ' После транспонирования найди индекс элемента [1, x] в памяти. Записываем новую матрицу по строкам, отсчёт с нуля.')
        )
      case 10:
      case 11:
      case 13:
      case 114:
      case 167:
      case 316: {
        const [a, b] = operands(i, 'x')
        const task = {
          10: 'Строки A — количества в корзинах, вход — цены. Найди три суммы чеков. Отрицательная цена означает возврат денег за тару.',
          11: 'Каждая строка A задаёт корзину, каждый столбец B — прайс магазина. Найди чеки для всех пар. Отрицательное количество означает возврат товара.',
          13: 'Повтори умножение для Aᵀ с тем же входом. Совпадут ли суммы строк и суммы столбцов по координатам?',
          114: 'У каждого нейрона своя строка весов. Вычисли три выхода без смещений.',
          167: 'Скалярные произведения строк A со входом дают три координаты запроса Q.',
          316: 'Каждое из трёх устройств хранит один столбец A. Умножь его на соответствующее число входа, затем сложи вклады по координатам.',
        }
        return `${matrix(a, 'A')} × ${matrix(b, i === 11 ? 'B' : 'Вход')} ${task[i]}`
      }
      case 124:
        return `${vector(['a', 2, 2])} × ${matrix(right('x'), 'B')}. Дифференцируем сумму при a = 1.`
      default:
        return text(source)
    }
  }

  return {
    left,
    right,
    numbered,
    operands,
    relation,
    numeric,
    grid,
    heatmap,
    collection,
    svgGrid,
    text,
    calculation,
    decorate,
    array,
    value,
    product,
    sample,
    illustration,
    scalar,
    pairs,
    inputs,
  }
})()

if (typeof customElements !== 'undefined') {
  customElements.define(
    'course-math',
    class extends HTMLElement {
      connectedCallback() {
        if (this.hasAttribute('data-grid') && !this.closest('.history')) {
          this.removeAttribute('data-grid')
          courseMath.illustration(this)
        }
      }
    },
  )
}
