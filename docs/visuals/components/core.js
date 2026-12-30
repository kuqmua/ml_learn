'use strict'

// Classic scripts work both over HTTP and from file://. Only *body* and
// renderer callbacks carry component markup; labels and attributes are text.
const courseUI = (() => {
  const esc = (v) =>
    String(v)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
  const pick = (slot, value, label, active = false, hint = '') =>
    `<button type="button" class="at-key" data-at="${esc(slot)}" data-choice="${esc(value)}" aria-pressed="${active}"${hint ? ` aria-label="${esc(hint)}"` : ''}>${esc(label)}</button>`
  const choices = (slot, active, items) =>
    `<div class="at-choices">${items.map(([v, label]) => pick(slot, v, label, v === active)).join('')}</div>`
  const bounds = (value, low, high, step) =>
    `min="${esc(low)}" max="${esc(high)}" step="${esc(step)}" value="${esc(value)}"`
  function experimentInput(id, step, x, [lo, hi, increment]) {
    const rule = bounds(x, lo, hi, increment)
    return {
      form: `<form data-unit="${id}" data-step="${step}"><label>Своё x от ${lo} до ${hi} <input aria-label="Своё значение x" name="number" type="number" ${rule} required></label> <button>Сравнить</button></form>`,
      slider: step
        ? `<div class="scrub"><label for="slider">Меняй x</label><input id="slider" type="range" ${rule} data-id="${id}" data-step="${step}"><output for="slider">${esc(x)}</output></div>`
        : '',
    }
  }
  function range(slot, label, value, low, high, step = 1, output = value) {
    const figure = slot === null
    const attr = figure ? '' : ` data-at="${esc(slot)}"`
    const name = figure ? `Менять ${label} от ${low} до ${high}` : label
    const tag = figure ? 'strong' : 'output'
    return `<label class="${figure ? 'viz-slide' : 'at-range'}">${esc(label)} <input type="range" ${bounds(value, low, high, step)}${attr} aria-label="${esc(name)}"><${tag}>${esc(output)}</${tag}></label>`
  }
  function quiz(answers, correct, hint, why, success, question) {
    const prompt = question ? `<p>${courseMath.text(question)}</p>` : ''
    const buttons = answers.map((answer, j) => {
      const right = j === correct
      const feedback = right ? success || answer : Array.isArray(why) ? why[j] : why
      return `<button data-right="${right}" data-feedback="${esc(feedback)}" type="button">${courseMath.text(answer)}</button>`
    })
    return `<div class="quiz">${prompt}${buttons.join('')}<p role="status"></p><p class="hint"><b>Подсказка</b> · ${esc(hint)}</p></div>`
  }
  function answer(button) {
    const group = button.closest('.quiz')
    const status = group.querySelector('[role=status]')
    for (const item of group.querySelectorAll('button'))
      item.setAttribute('aria-pressed', String(item === button))
    const right = button.dataset.right === 'true'
    status.dataset.mistake = !right
    status.textContent = right
      ? 'Верно. ' + button.dataset.feedback
      : button.dataset.feedback + ' Попробуй ещё раз.'
    courseMath.decorate(status)
  }
  function table(
    titles,
    rows,
    {
      wrapper = '',
      className = '',
      label = '',
      caption = '',
      heading = title => esc(title).replaceAll('\n', '<br>'),
      rowHeader = true,
      rowClass = () => '',
      step = () => null,
      detail = () => '',
      cell = (value) => ({ html: courseMath.text(value) }),
    } = {},
  ) {
    const header = titles
      .map((title) => `<th scope="col">${heading(title)}</th>`)
      .join('')
    const body = rows.map((row, i) => {
      const state = rowClass(i)
      const cells = row.map((value, j) => {
        const { html, className = '', style = '' } = cell(value, i, j)
        const tag = rowHeader && j === 0 ? 'th' : 'td'
        return `<${tag}${tag === 'th' ? ' scope="row"' : ''}${className ? ` class="${esc(className)}"` : ''}${style}>${html}</${tag}>`
      })
      const number = step(i), extra = detail(i)
      return `<tr${number == null ? '' : ` data-step="${esc(number)}"`}${state ? ` class="${esc(state)}"` : ''}>${cells.join('')}</tr>` +
        (extra ? `<tr class="table-detail"><td colspan="${row.length}">${extra}</td></tr>` : '')
    })
    const aria = label ? ` aria-label="${esc(label)}"` : ''
    const content = `<table class="course-table${className ? ` ${esc(className)}` : ''}"${aria}>${caption ? `<caption>${esc(caption)}</caption>` : ''}${header ? `<thead><tr>${header}</tr></thead>` : ''}<tbody>${body.join('')}</tbody></table>`
    return `<course-table-scroll class="table-scroll${wrapper ? ` ${esc(wrapper)}` : ''}" tabindex="0">${content}</course-table-scroll>`
  }
  // The atlas and worked examples retain their own interactive highlights.
  function panels(prefix) {
    const atlas = prefix === 'at'
    const tag = atlas ? 'div' : 'figure'
    const panel = (name, body) => {
      const title = atlas
        ? `<div class="at-cap">${courseMath.text(name)}</div>`
        : name
          ? `<figcaption>${esc(name)}</figcaption>`
          : ''
      return `<${tag} class="${atlas ? 'at-pane' : 'pl-panel'}">${title}${body}</${tag}>`
    }
    const pair = (a, b) => `<div class="${atlas ? 'at-duo' : 'pl-pair'}">${a}${b}</div>`
    const legend = (...items) =>
      `<div class="${atlas ? 'at-legend' : 'pl-key'}">${items.map(([color, label]) => `<span><i style="background:${esc(color)}"></i>${esc(label)}</span>`).join('')}</div>`
    function panelTable(titles, rows, { active = -1, compact = false, cell } = {}) {
      return table(titles, rows, {
        wrapper: atlas ? 'at-scroll' : 'pl-over',
        className: `${prefix}-table${compact ? ' pl-small' : ''}`,
        rowClass: (i) => (i === active ? (atlas ? 'at-em' : 'pl-mark') : ''),
        cell,
      })
    }
    return Object.freeze({ panel, pair, legend, table: panelTable })
  }
  function plot(width, height, body, className, title) {
    const props =
      title === undefined
        ? `width="${width}" height="${height}" aria-hidden="true" focusable="false"`
        : `role="img" aria-label="${esc(title)}"`
    return `<svg${className ? ` class="${className}"` : ''} viewBox="0 0 ${width} ${height}" ${props}>${body}</svg>`
  }
  const line = (x, y, x2, y2, color, width = 1, dash = '') =>
    `<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}" stroke-dasharray="${dash}"/>`
  const rect = (x, y, width, height, fill, radius = 0, stroke = 'none', opacity = 1) =>
    `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="${fill}" rx="${radius}" stroke="${stroke}" opacity="${opacity}"/>`
  const dot = (x, y, color, radius, stroke = 'white', width = 1.5) =>
    `<circle cx="${x}" cy="${y}" r="${radius}" fill="${color}" stroke="${stroke}" stroke-width="${width}"/>`
  function label(x, y, value, color, anchor, size, space = Infinity, weight = 500) {
    const fit =
      [...String(value)].length * size * 0.68 > space
        ? ` textLength="${space}" lengthAdjust="spacingAndGlyphs"`
        : ''
    return `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}" font-size="${size}" font-weight="${weight}"${fit}>${esc(value)}</text>`
  }
  function bars(names, values, { labels, low, high, color, ink, axis, track, ticks, width = 400 }) {
    const gutter = (items, cap) =>
      Math.min(cap, Math.max(ticks ? 44 : 34, ...items.map((v) => String(v).length * 11 + 16)))
    const start = gutter(names, 120)
    const end = width - gutter(labels, 92)
    const X = (v) => start + ((v - low) * (end - start)) / (high - low || 1)
    const zero = X(0)
    const body = values
      .map((v, j) => {
        const y = 10 + j * 34
        const tone = color(v, j)
        return (
          label(start - 9, y + 16, names[j], ink, 'end', 15, start - 14) +
          rect(start, y, end - start, 21, track, 4) +
          rect(Math.min(zero, X(v)), y, Math.abs(X(v) - zero), 21, tone, 3) +
          label(end + 9, y + 16, labels[j], tone, 'start', 15, width - end - 14)
        )
      })
      .join('')
    const h = values.length * 34 + 4
    const scale = ticks
      ? [...new Set([low, 0, high])]
          .map((v) => label(X(v), h + 16, ticks(v), axis, 'middle', 14, 82))
          .join('')
      : ''
    return { width, height: h + (ticks ? 22 : 4), body: body + line(zero, 4, zero, h, axis) + scale }
  }
  return Object.freeze({
    esc,
    pick,
    choices,
    range,
    experimentInput,
    quiz,
    answer,
    table,
    atlas: panels('at'),
    plates: panels('pl'),
    svg: Object.freeze({ plot, label, line, rect, dot, bars }),
  })
})()

// Only overflowing tables need a keyboard stop. Watch both the available
// width and the content: a new experiment or a loaded font can change either.
if (typeof customElements !== 'undefined' && typeof ResizeObserver !== 'undefined') {
  customElements.define('course-table-scroll', class extends HTMLElement {
    connectedCallback() {
      this.resize = new ResizeObserver(() => {
        if (this.scrollWidth > this.clientWidth) this.tabIndex = 0
        else this.removeAttribute('tabindex')
      })
      this.resize.observe(this)
      if (this.firstElementChild) this.resize.observe(this.firstElementChild)
    }

    disconnectedCallback() {
      this.resize.disconnect()
    }
  })
}
