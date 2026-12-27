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
    await p.locator('.wordrow a').nth(1).click()
    await p.waitForURL('**#173/guide/2/0')
    await p.waitForSelector('.steps a[aria-current][href="#173/guide/2/0"]')
    assert.match(await p.locator('.scores').innerText(), /закрыто/)
    await p.goto(url + '#61/compare/0/0')
    assert.match(await p.locator('.challenge').innerText(), /TP/)
    const symbols = await p.locator('.term-key').innerText()
    for (const flag of ['true positive, TP', 'false positive, FP', 'false negative, FN', 'true negative, TN'])
      assert.ok(symbols.includes('(' + flag + ')'))
    await p.goto(url + '#11/guide/0/0')
    await p.locator('.matrices a').nth(2).click()
    await p.waitForURL('**#11/guide/3/0')
    await p.waitForSelector('.steps a[aria-current][href="#11/guide/3/0"]')
    assert.match(await p.locator('.board .equation').innerText(), /3 × 5 \+ 4 × 7 = 43/)
    await p.goto(url + '#55/guide/2/0')
    await p.locator('.trainer a').filter({ hasText: 'Сделать одно' }).click()
    await p.waitForURL('**#55/guide/2/1')
    await p.waitForSelector('.steps a[aria-current][href="#55/guide/2/1"]')
    assert.match(await p.locator('.trainer').innerText(), /0.56 × x \+ 0.2/)
    await p.locator('.trainer a').filter({ hasText: '3000' }).click()
    await p.waitForURL('**#55/guide/2/3000')
    await p.reload()
    assert.match(await p.locator('.trainer').innerText(), /Цикл завершён/)
    await p.goto(url + '#62/compare/3/1')
    await p.locator('#slider').focus()
    await p.keyboard.press('ArrowRight')
    await p.waitForURL('**#62/compare/3/v0.71')
    assert.match(await p.locator('.sensor').innerText(), /0.71/)
    await p.reload()
    assert.equal(await p.locator('#slider').inputValue(), '0.71')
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
          const header = app.querySelector('.traceline.head span:last-child').textContent
          if (
            header !== 'x = ' + n ||
            app.querySelector('form input').value != n ||
            !location.hash.endsWith('/v' + n)
          )
            throw Error('range state ' + id)
          const text = app.querySelector('.task').textContent
          render()
          if (text !== app.querySelector('.task').textContent) throw Error('slider reload ' + id)
          count++
        }
      }
      return count
    })
    console.log('Live slider and reload checks', controlsChecked)
    await p.goto(url)
    await p.waitForSelector('#preview')

    await p.locator('input').fill('173')
    await p.locator('.grid a').first().click()
    await p.locator('a[href="#173/compare/0/1"]').first().click()
    await p.locator('.quiz [data-right=false]').first().click()
    assert.match(await p.locator('[role=status]').innerText(), /Попробуй/)
    await p.locator('.quiz summary').click()
    await p.locator('.quiz [data-right=true]').click()
    assert.match(await p.locator('[role=status]').innerText(), /Верно/)
    await p.locator('.primary').click()
    await p.locator('.controls a').filter({ hasText: 'Назад' }).click()
    await p.locator('a[href="#173/debug/0/0"]').first().click()
    await p.locator('.primary').click()
    await p.reload()
    assert.ok(p.url().endsWith('debug/1/2'))
    await p.locator('.controls a').first().click()
    await p.waitForURL('**/debug/0/0')
    await p.goto(url + '#2/compare/3/2')
    await p.locator('aside a[href="#3/compare/0/2"]').click()
    await p.waitForURL('**/compare/0/2')
    await p.keyboard.press('Tab')
    assert.ok(await p.evaluate(() => document.activeElement.matches(':focus-visible')))
    await p.goto(url + '#62/compare/0/1')
    await p.locator('form input').fill('0.77')
    await p.locator('form button').click()
    await p.waitForURL('**/compare/0/v0.77')
    await p.locator('aside a[href="#63/compare/0/v0.77"]').click()
    await p.waitForURL('**#63/compare/0/v0.77')
    await p.reload()
    assert.equal(await p.locator('form input').inputValue(), '0.77')
    await p.goto(url)
    await p.goto(new URL('../index.html', url).href)
    assert.equal(await p.locator('.links a .term-en').count(), 366)
    await p.locator('#search').fill('causal self-attention')
    await p.locator('.links a[href*="/l173-"]:visible').click()
    assert.match(await p.locator('main > h1').innerText(), /causal self-attention/)
    assert.match(await p.locator('main > .example .notation').textContent(), /query, Q.*key, K.*value, V/)
    const example = p.locator('main > .example')
    await example.locator('.all').click()
    const shown = await example.locator('.guide').innerText()
    assert.match(shown, /\((?:query|key|attention|vector|softmax)/)
    await example.locator('.all').click()
    await example.locator('.all').click()
    assert.equal(await example.locator('.guide').innerText(), shown)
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
    assert.equal(await p.locator('[data-layer]').count(), 40)
    await p.locator('[data-case="2"]').click()
    await p.waitForSelector('[data-case="2"][aria-current]')
    assert.match(await p.locator('.ds-switch').innerText(), /T = 222/)
    await p.locator('[data-layer="19"]').focus()
    await p.keyboard.press('Enter')
    await p.waitForSelector('[data-layer="19"][aria-current]')
    assert.match(await p.locator('.ds-read').innerText(), /128 из окна.*111 глобальных/)
    await p.locator('[data-layer="25"]').click()
    await p.waitForSelector('[data-layer="25"][aria-current]')
    await p.locator('.ds-read a').click()
    await p.waitForURL('**#264/architecture/11/105')
    await p.locator('.ds-selector a').last().click()
    await p.waitForURL('**#264/architecture/11/265')
    await p.reload()
    assert.match(await p.locator('.ds-eq').innerText(), /2.33333/)
    await p.locator('.controls .primary').click()
    await p.waitForURL('**#264/architecture/12/265')
    await p.waitForSelector('.ds-stage .ds-selector a:last-child[aria-current]')
    await p.locator('.controls a').filter({ hasText: 'Назад' }).click()
    await p.waitForURL('**#264/architecture/11/265')
    await p.locator('.controls a').first().click()
    await p.waitForURL('**#264/architecture/0/25')
    await p.waitForSelector('.ds-home')
    for (let n = 1; n <= 21; n++) {
      await p.locator('.controls .primary').click()
      await p.waitForURL('**#264/architecture/' + n + '/25')
      await p.waitForSelector('.ds-index a[aria-current][href="#264/architecture/' + n + '/25"]')
    }
    for (const q of await p.locator('.ds-q').all()) {
      await q.locator('[data-right="false"]').first().click()
      assert.match(await q.locator('[role=status]').innerText(), /Попробуй/)
      await q.locator('summary').first().click()
      await q.locator('[data-right="true"]').click()
      assert.match(await q.locator('[role=status]').innerText(), /Верно/)
    }
    assert.equal(await p.locator('.ds-q').count(), 3)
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
          render()
          if (
            !app.querySelector('.controls') ||
            !app.querySelector('h1').textContent.startsWith(num(+h.slice(1).split('/')[0]))
          )
            throw Error(h)
          let [i, m, s, u] = h.slice(1).split('/')
          const en = app.querySelector('h1 .term-en[lang=en]')
          if (en?.textContent !== '(' + courseTerms.topics.get(+i)[1] + ')') throw Error('term ' + h)
          if (app.querySelector(':is(svg, .board, .equation, .quiz, td, button, .ds-eq) .term-translation'))
            throw Error('changed diagram or controls ' + h)
          if (m === 'architecture') {
            if (!app.querySelector('.ds-body') || app.innerHTML.includes('NaN')) throw Error(h)
            if (+s && !app.querySelector('.ds-stage h2')) throw Error(h)
            if (!+s && app.querySelector('[data-layer][aria-current]').dataset.layer != +u % 40) throw Error(h)
            if (!+s || (+s === 4 && +u < 160)) {
              const data = ds.memory(+u % 40, ds.prompt(Math.floor(+u / 40) % 4).T)
              const info = Array.from(app.querySelectorAll('.ds-fan b'), (x) => x.textContent)
              if (info.join() !== [+u % 40, data.kv, data.ix].map((j) => (j === '—' ? 'нет' : 'слой ' + j)).join())
                throw Error('wrong layer ' + h)
            }
          }
          if (m === 'guide' && +s === end(+i) && !app.querySelector('article.result')) throw Error('guide ' + h)
          if (app.innerHTML.includes('undefined') || app.querySelector('svg')?.innerHTML.includes('NaN'))
            throw Error('format ' + h)
          if (
            +s === 0 &&
            ['debug', 'compare'].includes(m) &&
            app.querySelectorAll('[data-right=true]').length !== 1
          )
            throw Error('answer ' + h)
          if (+s === 0 && m === 'debug') {
            let b = app.querySelector('.quiz [data-right=false]')
            b.click()
            if (!app.querySelector('[role=status]').textContent.includes('ещё раз')) throw Error(h)
            app.querySelector('[data-right=true]').click()
            if (!app.querySelector('[role=status]').textContent.includes('Верно')) throw Error(h)
          }
          if (m === 'guide') {
            const board = app.querySelector('.board')
            if (+s && previousBoard === board.innerHTML) throw Error('repeated visual step ' + h)
            previousBoard = board.innerHTML
            if (board.innerHTML.includes('NaN') && +i !== 228) throw Error('bad number ' + h)
            if (board.scrollWidth > board.clientWidth + 1) problems.push('board ' + h)
            if (
              !app.querySelector('.board').textContent.trim() ||
              !app.querySelector('.explain p').textContent.trim()
            )
              throw Error('empty frame ' + h)
            if (
              !+s &&
              (!originalExplanation().includes(prompts[i].idea) ||
                app.querySelector('.task h2').textContent !== prompts[i].question)
            )
              throw Error('question ' + h)
            if (+s === end(i) && checkpoints[i]) {
              const test = app.querySelector('.transfer')
              if (!test || test.innerText.includes(checkpoints[i][4])) throw Error('checkpoint ' + h)
              test.querySelector('[data-right="false"]').click()
              test.querySelector('[data-right="true"]').click()
              if (!test.innerText.includes(checkpoints[i][4])) throw Error('checkpoint retry ' + h)
            }
          }
          if (m === 'architecture' || +s === 0 || w < 400 || app.querySelector('.controls .primary') === null) {
            if (+s === 0) {
              const step = app.querySelector('.steps a[aria-current]')
              if (getComputedStyle(step).color === getComputedStyle(step).backgroundColor) throw Error('step ' + h)
            }
            if (document.documentElement.scrollWidth > innerWidth) problems.push(h)
            for (let a of app.querySelectorAll('a[href^="#"]')) {
              let dest = a.hash
              if (!dest || visited.has(dest)) continue
              visited.add(dest)
              let [n, mode, t, k] = dest.slice(1).split('/')
              if (mode === 'architecture') {
                const state = architecture.parse(t, k)
                if (+n !== 264 || state.s !== +t || state.k !== +k) throw Error(h + ' -> ' + dest)
                continue
              }
              if (
                !course[n]?.scenarios.includes(mode) ||
                !(
                  +t >= 0 &&
                  +t <= (mode === 'guide' ? end(n) : mode === 'story' ? stories[n].steps : labs[n].labels.length)
                ) ||
                !(
                  +k >= 0 &&
                  +k <
                    (mode === 'story'
                      ? stories[n].options.length
                      : mode === 'guide' && n === '55' && +t === 2
                        ? 3001
                        : 3)
                )
              )
                throw Error(h + ' -> ' + dest)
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
            let len = m === 'guide' ? end(n) : m === 'story' ? stories[n].steps : labs[n].labels.length
            for (let k of m === 'compare'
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
