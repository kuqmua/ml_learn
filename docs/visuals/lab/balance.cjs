// A layout estimate, not a measure of how long a student reads the lesson.
// Compare rendered charts, tables, matrices and structured diagrams with the
// individual line boxes of text. Skip chrome, controls and reference links.
const { chromium } = require('playwright')
const { pathToFileURL } = require('node:url')
const fs = require('node:fs')
function measure(root) {
  const skip =
    'nav,footer,.chapter.reference,.links-next,.appendix,.history,.notation,.term-key,.viz-links,.viz-list,.variants,.control,.at-choices,.at-reset,.viz-slide,.at-range,.scrub,form,.ordinal,.step-tag,.chapter-mark,.eyebrow,.at-head,.quiz button,.crumb,.onward,.ds-switch,.ds-refs,.gb-reading,script,style'
  const visuals =
    'svg,table,meter,.traceline,.mx-array,.mx-grid,.matrix,.bars,.at-map,.at-index,.at-segments,.at-samples,.ds-circuit,.ds-fan,.ds-layers,.rack,.ribbon,.norm-row,.tt-row,.flow,.memory,.towers,.timeline,.token-line,.nn-diagram'
  let drawings = 0,
    prose = 0
  const range = document.createRange()
  function sum(node, clip) {
    if (node.nodeType === 3) {
      if (!node.nodeValue.trim()) return
      range.selectNodeContents(node)
      for (const r of range.getClientRects()) {
        const height = clip ? Math.max(0, Math.min(clip.bottom, r.bottom) - Math.max(clip.top, r.top)) : r.height
        prose += r.width * height
      }
    } else if (node.nodeType === 1 && !node.matches(skip)) {
      if (node.matches(visuals)) {
        const rect = node.getBoundingClientRect()
        drawings += Math.min(rect.width, innerWidth) * rect.height
      } else {
        // Only the visible lines of a scrollable Rust file occupy lesson space.
        if (node.matches('.rust-view pre')) clip = node.getBoundingClientRect()
        for (const c of node.childNodes) sum(c, clip)
      }
    }
  }
  sum(root)
  return [Math.round(drawings), Math.round(prose), Math.round((1000 * drawings) / (prose + drawings)) / 10 || 0]
}

function inspect(root, i, issues) {
  const report = (type, detail) => {
    const a = (issues[type] ??= { n: 0, examples: [] })
    a.n++
    if (a.examples.length < 15) a.examples.push(i + ' ' + detail)
  }
  for (const node of root.querySelectorAll(
    '.gb-demo,.gb-demo > div,.gb-reading,.pl-set,.pl-table,.pl-route,.pl-panel,.board.with-chart,.pl-r,.mx-window',
  )) {
    if (node.clientWidth && node.scrollWidth > node.clientWidth + 1)
      report('overflow', node.className + ' ' + node.clientWidth + ' ' + node.scrollWidth)
  }
  for (const svg of root.querySelectorAll('svg.pl-svg')) {
    const b = svg.getBBox(),
      v = svg.viewBox.baseVal
    const title =
      svg.closest('figure')?.querySelector('figcaption')?.textContent || svg.closest('.chapter').dataset.chapter
    if (b.x < -1 || b.y < -1 || b.x + b.width > v.width + 1 || b.y + b.height > v.height + 1)
      report(
        'bounds',
        title + ' ' + [b.x, b.y, b.x + b.width - v.width, b.y + b.height - v.height].map(Math.round),
      )
    const boxes = []
    for (const node of svg.querySelectorAll('text')) {
      if (!node.textContent) continue
      const rect = node.getBoundingClientRect()
      const bad = boxes.find(
        ({ box }) =>
          box.left + 1 < rect.right &&
          box.right - 1 > rect.left &&
          box.top + 1 < rect.bottom &&
          box.bottom - 1 > rect.top,
      )
      if (bad) report('conflict', title + ' ' + bad.text + ' / ' + node.textContent)
      boxes.push({ text: node.textContent, box: rect })
    }
  }
}

function testOtherCases() {
  const shell = document.createElement('section')
  shell.className = 'chapter'
  shell.dataset.chapter = 'custom'
  app.className = 'lesson reader book'
  app.replaceChildren(shell)
  const issues = {}
  let n = 0
  function test(key, html) {
    shell.innerHTML = html
    inspect(shell, key, issues)
    n++
  }
  for (const id of order) {
    if (stories[id]) {
      const options = stories[id].options
      for (const k of options.length > 150 ? [0, 14, 199, 338, 504, 599] : Array.from(options.keys()))
        test(`story ${id} ${k}`, plates.layout(Object.values(routePlots.render(id, k)).join('')))
    }
    const grid = ranges[id]
    for (const x of new Set([...labs[id].inputs, ...(grid ? grid.slice(0, 2) : [])])) {
      test(`trace ${id} ${x}`, traces.charts(id, x) + traces.lesson(id, x) + traces.probe(id, x))
    }
    for (const step of [0, 1, end(id)]) test(`guide ${id} ${step}`, progression.render(id, step, end(id)))
  }
  for (const p of [0, 1, 2, 3])
    for (const l of [1, 25]) {
      for (let s = 1; s <= 21; s++)
        for (let o = 0; o < 11; o++) {
          const k = l + p * 40 + o * 160
          if (architecture.parse(s, k).k !== k || (s === 4 && o)) continue
          test(
            `ds ${l} ${s} ${p} ${o}`,
            plates.layout(modelPlots.stage(s, l, p, o)) + (s === 5 ? modelPlots.byNgram(l, p, o) : ''),
          )
        }
    }
  return { issues, n }
}

async function audit() {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME || undefined,
    args: ['--no-sandbox'],
  })
  try {
    const p = await browser.newPage()
    await p.route('https://www.youtube-nocookie.com/**', (route) => route.fulfill({ contentType: 'text/html', body: '' }))
    p.on('pageerror', (error) => {
      throw error
    })
    const url = pathToFileURL(__dirname + '/index.html').href
    await p.goto(url)
    await p.addScriptTag({ content: measure.toString() + inspect.toString() })
    for (const width of (process.env.BALANCE_WIDTHS || '1250,390,350').split(',').map(Number)) {
      await p.setViewportSize({ width, height: 900 })
      const rows = await p.evaluate(() => {
        const data = {},
          issues = {}
        for (const i of order) {
          history.replaceState(null, '', href(i, 'guide'))
          render(false)
          inspect(app, i, issues)
          if (document.documentElement.scrollWidth > innerWidth + 1) (issues.width ??= []).push(i)
          const parts = {}
          for (const node of app.querySelectorAll('.chapter:not(.reference)'))
            parts[node.dataset.chapter] = measure(node)
          data[i] = { all: measure(app), ...parts }
        }
        if (Object.keys(issues).length) throw Error(JSON.stringify(issues))
        return data
      })
      const sorted = Object.keys(rows).sort((a, b) => rows[a].all[2] - rows[b].all[2])
      if (process.argv.includes('--variants')) {
        const { issues, n } = await p.evaluate(testOtherCases)
        if (Object.keys(issues).length) throw Error(JSON.stringify(issues))
        console.log('Variants checked', width, n)
        await p.reload()
        await p.addScriptTag({ content: measure.toString() + inspect.toString() })
      }
      console.log(
        width,
        'n',
        sorted.length,
        'p0,10,50,90,100',
        [0, 0.1, 0.5, 0.9, 1].map((q) => rows[sorted[Math.round((sorted.length - 1) * q)]].all[2]),
        'under 65',
        sorted.filter((i) => rows[i].all[2] < 65).length,
        'lowest',
        sorted.slice(0, 10),
      )
      if (process.env.BALANCE_REPORT)
        fs.writeFileSync(process.env.BALANCE_REPORT + width + '.json', JSON.stringify(rows))
    }
  } finally {
    await browser.close()
  }
}
audit().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
