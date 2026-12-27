// Run with Playwright available on NODE_PATH. CHROME can point to an existing executable.
const { chromium } = require('playwright'),
  assert = require('node:assert/strict')
const url = require('node:url').pathToFileURL(__dirname + '/index.html').href
;(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--no-sandbox'] })
  try {
    const p = await b.newPage({ viewport: { width: 1250, height: 950 }, reducedMotion: 'reduce' })
    const issues = []
    p.setDefaultTimeout(4000)
    p.on('pageerror', (e) => {
      issues.push(e.message)
      console.error(e)
    })
    p.on('console', (e) => {
      if (e.type() === 'error') issues.push(e.text())
    })
    await p.goto(url)
    assert.equal(await p.locator('.grid a').count(), 369)
    assert.equal(await p.locator('.grid strong .term-en[lang=en]').count(), 369)
    for (const q of ['key value cache', 'КЭШ КЛЮЧЕЙ', 'KV-cache']) {
      await p.locator('#search').fill(q)
      assert.equal(await p.locator('.grid a[href="#199/guide/0/0"]').count(), 1)
    }
    await p.locator('#search').fill('')

    const noScript = await b.newPage({ javaScriptEnabled: false })
    await noScript.goto(url)
    assert.match(await noScript.locator('main').innerText(), /2 × 4 = 8/)
    await noScript.close()
    await p.locator('[data-word="2"]').click()
    assert.match(await p.locator('#preview').innerText(), /тихо/)
    await p.locator('#preview a').click()
    await p.waitForURL('**#173/guide/4/0')

    assert.match(await p.locator('.lesson h1').innerText(), /Причинное внимание \(causal self-attention\)/)
    assert.match(await p.locator('.reference').textContent(), /query, Q.*key, K.*value, V/)
    await p.locator('.reading-step[data-step="4"] .wordrow a').nth(1).click()
    await p.waitForURL('**#173/guide/2/0')
    assert.match(await p.locator('.reading-step[data-step="2"] .scores').innerText(), /закрыто/)
    await p.locator('.readbar [data-nav=example]').click()
    await p.waitForURL('**#173/example/0/0')
    assert.match(await p.locator('.second-case').innerText(), /36/)
    await p.goBack()
    await p.waitForURL('**#173/guide/2/0')
    await p.locator('[data-nav=debug]').click()
    const quiz = p.locator('.debug .challenge .quiz')
    await quiz.locator('[data-right=false]').first().click()
    assert.match(await quiz.locator('[role=status]').innerText(), /ещё раз/)
    assert.ok(await quiz.locator('.hint').isVisible())
    await quiz.locator('[data-right=true]').click()
    assert.match(await quiz.locator('[role=status]').innerText(), /Верно/)
    await p.goto(url + '#173/figure/0/2')
    await p.locator('.viz-list a').first().click()
    await p.waitForURL('**#173/figure/0/0')
    await p.waitForSelector('.viz[data-mode="0"]')
    assert.match(await p.locator('.viz-drawing').textContent(), /строка 1/)
    await p.goto(url + '#21/figure/0/0')
    const control = p.locator('.viz-slide input')
    await control.focus()
    await p.keyboard.press('ArrowRight')
    await p.waitForURL('**#21/figure/0/v0.11')
    const drawing = await p.locator('.viz-drawing').innerHTML()
    await p.reload()
    assert.equal(await p.locator('.viz-drawing').innerHTML(), drawing)
    assert.equal(await p.locator('#slider').inputValue(), '0.11')
    await p.locator('.viz-calc').click()
    await p.waitForURL('**#21/compare/0/v0.11')
    await p.waitForSelector('.compare[data-variant="v0.11"]')
    await p.goto(url + '#264/figure/0/v39')
    await p.waitForSelector('.viz[data-mode=v39]')
    assert.match(await p.locator('.viz-drawing').textContent(), /Адреса · 36/)
    await p.locator('.viz-slide input').press('Home')
    await p.waitForURL('**#264/figure/0/v0')
    assert.match(await p.locator('.viz-drawing').textContent(), /локальное окно/)
    await p.goto(url + '#11/guide/0/0')
    await p.locator('.matrices a').nth(2).click()
    await p.waitForURL('**#11/guide/3/0')
    assert.match(await p.locator('.reading-step[data-step="3"] .board').innerText(), /3 × 5 \+ 4 × 7 = 43/)
    await p.goto(url + '#55/guide/2/0')
    await p.locator('.trainer a').filter({ hasText: 'Сделать одно' }).click()
    await p.waitForURL('**#55/guide/2/1')
    await p.waitForSelector('.trainer a.on[href="#55/guide/2/1"]')
    assert.match(await p.locator('.trainer').innerText(), /0.56 × x \+ 0.2/)
    await p.locator('.trainer a').filter({ hasText: '3000' }).click()
    await p.waitForURL('**#55/guide/2/3000')
    await p.reload()
    assert.match(await p.locator('.trainer').innerText(), /Цикл завершён/)
    await p.goto(url + '#61/compare/0/0')
    await p.waitForSelector('[data-lesson="61"]')
    const symbols = await p.locator('.compare .term-key').innerText()
    for (const name of ['true positive, TP', 'false positive, FP', 'false negative, FN', 'true negative, TN'])
      assert.ok(symbols.includes(name))
    await p.goto(url + '#62/compare/3/1')
    await p.waitForSelector('[data-lesson="62"]')
    await p.locator('#slider').focus()
    await p.keyboard.press('ArrowRight')
    await p.waitForURL('**#62/compare/0/v0.71')
    assert.match(await p.locator('.compare .sensor').innerText(), /0.71/)
    assert.equal(await p.evaluate(() => document.activeElement.id), 'slider')
    await p.reload()
    assert.equal(await p.locator('#slider').inputValue(), '0.71')
    await p.locator('form input').fill('0.77')
    await p.locator('form button').click()
    await p.locator('.bridges a[href="#63/compare/0/v0.77"]').click()
    await p.waitForURL('**#63/compare/0/v0.77')
    await p.reload()
    assert.equal(await p.locator('form input').inputValue(), '0.77')
    const controlsChecked = await p.evaluate(() => {
      let count = 0
      for (const [id, [lo, hi]] of Object.entries(ranges)) {
        const i = +id,
          last = labs[i].labels.length
        history.replaceState(null, '', href(i, 'compare', last, 0))
        render()
        for (const n of [lo, hi]) {
          const slider = app.querySelector('#slider')
          slider.value = n
          slider.dispatchEvent(new Event('input', { bubbles: true }))
          if (!slider.isConnected || Number(app.querySelector('output').value) !== n) throw Error('slider ' + id)
          const chart = sectionOf('figure')
          if (
            chart.querySelector('.viz-slide input').value != n ||
            chart.querySelector('.viz-calc').hash !== href(i, 'compare', 0, 'v' + n)
          )
            throw Error('chart range ' + i)
          const header = app.querySelector('.traceline.head span:last-child').textContent
          if (
            header !== 'x = ' + n ||
            app.querySelector('form input').value != n ||
            !location.hash.endsWith('/v' + n)
          )
            throw Error('range state ' + id)
          const text = sectionOf('compare').textContent
          app.removeAttribute('data-lesson')
          render(false)
          if (text !== sectionOf('compare').textContent) throw Error('slider reload ' + id)
          count++
        }
      }
      return count
    })
    console.log('Live slider and reload checks', controlsChecked)

    await p.goto(new URL('../index.html', url).href)
    assert.equal(await p.locator('.links a .term-en').count(), 366)
    const legacy = await p
      .locator('.links a')
      .evaluateAll((as) => as.map((a) => [a.href, a.querySelector('.term-en').textContent]))
    await p.locator('#search').fill('causal self-attention')
    await p.locator('.links a[href*="/l173-"]:visible').click()
    assert.match(await p.locator('main > h1').innerText(), /causal self-attention/)
    assert.match(await p.locator('main > .example .notation').textContent(), /query, Q.*key, K.*value, V/)
    let steps = 0
    await p.setViewportSize({ width: 350, height: 850 })
    for (const [page, topic] of legacy) {
      await p.goto(page)
      steps += await p.evaluate((term) => {
        const example = document.querySelector('main > .example')
        const rows = [...example.querySelectorAll('.guide li')]
        if (
          document.querySelector('main > h1 .term-en')?.textContent !== term ||
          !rows.length ||
          document.querySelector('details,.tools') ||
          !example.querySelector('.second-case') ||
          !document.querySelector('.viz-legacy svg') ||
          rows.some((li) => !li.dataset.terms || !li.offsetHeight) ||
          [...example.querySelectorAll('.notation dt')].some((dt) => !dt.querySelector('.term-en')) ||
          document.documentElement.scrollWidth > innerWidth
        )
          throw Error(location.pathname + ' legacy')
        return rows.length
      }, topic)
    }
    console.log('Legacy pages and steps', legacy.length, steps)
    await p.setViewportSize({ width: 1250, height: 950 })
    const generated = new URL('../../../l264-60-trace-deepseek-v41-flash/visual.html', url).href
    await p.goto(generated)
    await p.locator('.layers button').nth(14).click()
    await p.locator('#detail + a').click()
    await p.waitForURL('**#264/architecture/4/14')
    assert.match(await p.locator('.ds-wiring').innerText(), /Engram/)
    await p.goto(generated)
    await p.locator('main > nav a[href*="architecture"]').click()
    await p.waitForURL('**#264/architecture/0/25')
    await p.goto(url)
    await p.locator('#search').fill('264')
    await p.locator('.grid a[href="#264/architecture/0/25"]').click()
    await p.waitForSelector('.ds-inspector')

    const home = p.locator('.ds-home')
    assert.equal(await home.locator('[data-layer]').count(), 40)
    assert.equal(await p.locator('.ds-stage').count(), 22)
    assert.equal(await p.locator('.ds-stage .consequence').count(), 20)
    await home.locator('[data-case="2"]').click()
    await home.locator('[data-case="2"][aria-current]').waitFor()
    assert.match(await home.locator('.ds-switch').innerText(), /T = 222/)
    await home.locator('[data-layer="19"]').focus()
    await p.keyboard.press('Enter')
    await home.locator('[data-layer="19"][aria-current]').waitFor()
    assert.match(await home.locator('.ds-read').innerText(), /128 из окна.*111 глобальных/)
    await home.locator('[data-layer="25"]').click()
    await home.locator('[data-layer="25"][aria-current]').waitFor()
    await home.locator('.ds-read a').click()
    await p.waitForURL('**#264/architecture/11/105')
    await p.locator('.ds-stage[data-step="11"] .ds-selector a').last().click()
    await p.waitForURL('**#264/architecture/11/265')
    await p.reload()
    assert.match(await p.locator('.ds-stage[data-step="11"]').innerText(), /2.33333/)
    await p.waitForSelector('.ds-stage[data-step="12"] .ds-selector a:last-child[aria-current]')
    await home.locator('.ds-shortcuts a').last().click()
    await p.waitForURL('**#264/architecture/4/265')
    await p.reload()
    assert.ok(
      await p.locator('.ds-stage[data-step=weights]').evaluate((el) => el.getBoundingClientRect().top < 150),
    )
    for (let n = 1; n <= 21; n++) {
      const selector = `.ds-index a[href*="/architecture/${n}/"]`
      await p.locator(selector).click()
      await p.waitForFunction((step) => document.activeElement.dataset.step === String(step), n)
    }
    for (const q of await p.locator('.ds-q').all()) {
      await q.locator('[data-right="false"]').first().click()
      assert.match(await q.locator('[role=status]').innerText(), /Попробуй/)
      assert.ok(await q.locator('.ds-more').isVisible())
      await q.locator('[data-right="true"]').click()
      assert.match(await q.locator('[role=status]').innerText(), /Верно/)
    }
    assert.equal(await p.locator('.ds-q').count(), 3)
    await p.locator('[data-nav=example]').click()
    await p.waitForURL('**#264/example/0/0')
    assert.match(await p.locator('.second-case').innerText(), /предпоследняя позиция/)
    await p.locator('[data-nav=story]').click()
    await p.waitForURL('**#264/story/0/0')
    await p.locator('.story .switcher a').filter({ hasText: '3 · 1' }).click()
    await p.waitForSelector('.story .switcher a.on[href="#264/story/5/120"]')
    const before = await p.locator('.story article[data-step="5"] .value').first().textContent()
    await p.locator('.story .switcher a').filter({ hasText: 'Заменить 3 на 8' }).click()
    await p.waitForSelector('.story .switcher a.on[href="#264/story/5/520"]')
    assert.equal(await p.locator('.story article[data-step="5"] .value').first().textContent(), before)
    await p.locator('[data-nav=architecture]').click()
    await p.waitForSelector('.ds-home')

    for (let route of [
      '264/architecture/0/25',
      '264/architecture/5/334',
      '264/architecture/19/39',
      '173/story/6/1',
      '264/story/5/199',
      '149/story/4/4',
      '253/story/5/1',
      '161/story/3/0',
      '366/debug/2/2',
    ]) {
      let tab = await b.newPage()
      tab.on('pageerror', (e) => issues.push(e.message))
      await tab.goto(url + '#' + route)
      assert.ok(await tab.locator('main h1').count())
      await tab.close()
    }
    for (let width of [1250, 350]) {
      await p.setViewportSize({ width, height: 900 })
      if (process.env.SHOTS) {
        for (let route of width > 400
          ? ['', '11/story/3/4', '173/story/4/1', '264/story/3/185', '62/compare/3/1']
          : ['', '199/story/3/0', '208/story/2/0', '161/debug/0/2', '264/story/0/185']) {
          await p.goto(url + '#' + route)
          await p.waitForTimeout(100)
          await p.screenshot({
            path: process.env.SHOTS + '/' + width + '-' + route.replaceAll('/', '_') + '.png',
            fullPage: !!route,
          })
        }
      }
      const audit = await p.evaluate(() => {
        const root = document.createElement('div')
        app.replaceChildren(root)
        let count = 0
        for (const i of order) {
          const range = ranges[i]
          for (const k of [0, 1, 2, ...(range ? ['v' + range[0], 'v' + range[1]] : [])]) {
            root.innerHTML = figures.html(i, k)
            const svg = root.querySelector('svg')
            const { x, y, width, height } = svg.getBBox()
            if (x < -1 || y < -1 || x + width > 401 || y + height > svg.viewBox.baseVal.height + 1)
              throw Error('SVG overflow ' + i + ' ' + k)
            const labels = []
            for (const node of svg.querySelectorAll('text')) {
              const rect = node.getBoundingClientRect()
              if (
                labels.some(
                  (b) =>
                    b.left < rect.right - 1 &&
                    b.right > rect.left + 1 &&
                    b.bottom > rect.top + 1 &&
                    b.top < rect.bottom - 1,
                )
              )
                throw Error('SVG labels ' + i + ' ' + k)
              labels.push(rect)
            }
            if (range) {
              const slider = root.querySelector('.viz-slide input')
              if (Number(slider.value) !== inputValue(i, k)) throw Error('figure value ' + i + ' ' + k)
            }
            count++
          }
        }
        app.removeAttribute('data-lesson')
        return count
      })
      console.log(width, 'SVG bounds and labels', audit)
      let stats = await p.evaluate((w) => {
        let count = 0,
          problems = [],
          visited = new Set(),
          routes = []
        let previousBoard = ''
        function originalExplanation() {
          const copy = app.querySelector('.explain').cloneNode(true)
          copy.querySelectorAll('.term-translation').forEach((el) => el.remove())
          return copy.textContent
        }

        function visit(h) {
          history.replaceState(null, '', h)
          render(false)
          const state = readRoute(),
            { i, m, s, k } = state
          const root = sectionOf(m),
            step = locate(state)
          if (!step || !step.isConnected || (s && (step === root || !step.offsetHeight)))
            throw Error('anchor ' + h)
          if (m === 'figure') {
            const figure = root.querySelector('.viz')
            if (
              !figure ||
              figure.dataset.mode !== String(k) ||
              !figure.querySelector('svg')?.getBoundingClientRect().width ||
              !figure.querySelector('[role=img]')?.getAttribute('aria-label') ||
              figure.querySelector('.viz-calc').hash !== href(i, 'compare', 0, k) ||
              !figure.querySelector('a[href^="https:"]') ||
              figure.querySelector('figcaption').textContent.includes('undefined')
            )
              throw Error('figure ' + h)
          }
          if (m === 'guide' && !s) {
            if (
              !app.querySelector('h1').textContent.startsWith(num(i)) ||
              app.querySelector('h1 .term-en')?.textContent !== '(' + courseTerms.topics.get(i)[1] + ')'
            )
              throw Error('header ' + h)
            if (
              !app.querySelector('.second-case .case-work') ||
              app.querySelector('details, summary,[hidden],.controls') ||
              app.innerHTML.includes('undefined')
            )
              throw Error('missing or hidden section ' + h)
            if (app.querySelector(':is(svg, .board, .equation, .quiz, td, button, .ds-eq) .term-translation'))
              throw Error('diagram ' + h)
            if (
              !originalExplanation().includes(prompts[i].idea) ||
              root.querySelector('h2').textContent !== prompts[i].question
            )
              throw Error('question ' + h)
            if (
              root.querySelectorAll('.reading-step').length !== end(i) + 1 ||
              !root.querySelector('article.result')
            )
              throw Error('steps ' + h)
            const positions = [
              ...app.querySelectorAll('.reading-step,.second-case,.compare,.debug,.reference'),
            ].map((e) => e.getBoundingClientRect().top)
            if (positions.some((n, j) => j > 0 && n <= positions[j - 1])) throw Error('order ' + h)
            previousBoard = ''
          }
          if (m === 'guide') {
            const block = root.querySelector(`.reading-step[data-step="${s}"]`),
              board = block.querySelector('.board')
            if (
              !block.querySelector('.explain p').textContent.trim() ||
              !board.textContent.trim() ||
              board.innerHTML === previousBoard
            )
              throw Error('board ' + h)
            if (board.scrollWidth > board.clientWidth + 1) problems.push('board ' + h)
            if (board.innerHTML.includes('NaN') && i !== 228) throw Error('NaN ' + h)
            previousBoard = board.innerHTML
            if (s === end(i) && checkpoints[i]) {
              const task = app.querySelector('.transfer')
              if (!task.querySelector('section').textContent.includes(checkpoints[i][4]))
                throw Error('solution ' + h)
              task.querySelector('[data-right="false"]').click()
              task.querySelector('[data-right="true"]').click()
              if (!task.querySelector('[role=status]').textContent.includes(checkpoints[i][4]))
                throw Error('retry ' + h)
            }
          }
          if (m === 'architecture') {
            const panel = s ? step : root.querySelector('.ds-home')
            if (
              +panel.dataset.state !== k ||
              panel.innerHTML.includes('NaN') ||
              root.querySelectorAll('.ds-stage').length !== 22
            )
              throw Error('architecture ' + h)
            if (!s || (s === 4 && k < 160)) {
              const data = ds.memory(k % 40, ds.prompt(Math.floor(k / 40) % 4).T)
              const info = Array.from(panel.querySelectorAll('.ds-fan b'), (x) => x.textContent)
              if (info.join() !== [k % 40, data.kv, data.ix].map((j) => (j === '—' ? 'нет' : 'слой ' + j)).join())
                throw Error('layer ' + h)
            }
          }
          if ((m === 'compare' || m === 'debug') && !s) {
            const q = root.querySelector('.challenge')
            if (
              q.querySelectorAll('[data-right=true]').length !== 1 ||
              !q.querySelector('.hint').offsetHeight ||
              q.getBoundingClientRect().bottom > root.querySelector('.worked').getBoundingClientRect().top
            )
              throw Error('prediction ' + h)
            q.querySelector('[data-right=false]').click()
            if (!q.querySelector('[role=status]').textContent.includes('ещё раз')) throw Error('retry ' + h)
            q.querySelector('[data-right=true]').click()
            if (!q.querySelector('[role=status]').textContent.includes('Верно')) throw Error('answer ' + h)
          }
          if (!s || m === 'architecture') {
            if (document.documentElement.scrollWidth > innerWidth) problems.push(h)
            if (root.innerHTML.includes('undefined')) throw Error('format ' + h)
            for (const a of (m === 'guide' ? app : root).querySelectorAll('a[href^="#"]')) {
              const dest = a.hash
              if (!dest || visited.has(dest)) continue
              visited.add(dest)
              const destState = readRoute(dest)
              if (!destState) throw Error(h + ' -> ' + dest)
              const { i: n, m: mode, s: t, k: v } = destState
              const fields = dest.slice(1).split('/')
              if (
                +fields[0] !== n ||
                fields[1] !== mode ||
                +fields[2] !== t ||
                (mode !== 'debug' && fields[3] !== String(v))
              )
                throw Error('route ' + h + ' -> ' + dest)
            }
          }
          count++
        }
        for (let n of order) {
          for (let m of course[n].scenarios) {
            if (m === 'architecture') {
              for (let s = 0; s <= architecture.last; s++) {
                const states = new Set([0, 1, 14, 19, 20, 24, 25, 37, 39, 65, 105, 145])
                if (!s || s === 4) for (let k = 0; k < (s === 4 ? 200 : 160); k++) states.add(k)
                for (let k = 185; architecture.parse(s, k).k === k; k += 160) states.add(k)
                for (const k of states) visit(href(n, m, s, k))
              }
              routes.push(href(n, m))
              continue
            }
            let len =
              m === 'example' || m === 'figure'
                ? 0
                : m === 'guide'
                  ? end(n)
                  : m === 'story'
                    ? stories[n].steps
                    : labs[n].labels.length
            for (let k of m === 'compare' || m === 'figure'
              ? [0, 1, 2]
              : m === 'debug'
                ? [2]
                : m === 'story'
                  ? n === 264 || n === 258
                    ? [0, 19, 184, 199, 338, 504]
                    : Array.from(stories[n].options.keys())
                  : [0]) {
              for (let s = 0; s <= len; s++) visit(href(n, m, s, k))
            }
            routes.push(href(n, m))
          }
        }
        return { count, links: visited.size, problems: problems.slice(0, 20), routes: routes.length }
      }, width)
      console.log(width, stats)
      assert.deepEqual(stats.problems, [])
    }
    assert.deepEqual(issues, [])
    const coverage = await p.evaluate(() =>
      order.map((i) => {
        let d = course[i]
        return [
          i,
          d.title,
          d.path + '::main',
          labs[i].term,
          d.example[4],
          prompts[i].question,
          Boolean(checkpoints[i]),
          d.scenarios.map((m) =>
            href(i, m, 0, m === 'compare' ? 1 : m === 'debug' ? 2 : m === 'architecture' ? 25 : 0),
          ),
          d.links,
          stories[i]?.title || '',
          ranges[i] || null,
          'rendered',
        ]
      }),
    )
    const fs = require('node:fs')
    const report =
      JSON.stringify([
        'unit',
        'title',
        'rust',
        'term',
        'idea',
        'question',
        'transfer',
        'addresses',
        'dependencies',
        'story',
        'range',
        'browser',
      ]) +
      '\n' +
      coverage.map((row) => JSON.stringify(row)).join('\n') +
      '\n'
    if (process.argv.includes('--report')) fs.writeFileSync(__dirname + '/coverage.jsonl', report)
    else if (fs.existsSync(__dirname + '/coverage.jsonl'))
      assert.equal(fs.readFileSync(__dirname + '/coverage.jsonl', 'utf8'), report)
  } finally {
    await b.close()
  }
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
