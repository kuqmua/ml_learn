// Run with Playwright available on NODE_PATH. CHROME can point to an existing executable.
const { chromium } = require('playwright'),
  assert = require('node:assert/strict')
const url = require('node:url').pathToFileURL(__dirname + '/index.html').href

async function checkPrediction(p) {
  await p.goto(url + '#6/guide/0/0')
  const card = p.locator('[data-predict="6"]')
  assert.equal(await card.locator('table').count(), 0)
  await card.getByRole('button', { name: 'Увеличится' }).click()
  assert.match(await card.innerText(), /Сверь прогноз/)
  assert.equal(await card.locator('table').count(), 0)
  await card.getByRole('button', { name: 'Показать расчёт' }).press('Enter')
  assert.equal(await card.locator('table').count(), 1)
  await card.getByRole('button', { name: 'Не изменится' }).press('Enter')
  assert.match(await card.innerText(), /Прогноз подтвердился/)
  const input = card.getByRole('slider')
  await input.press('Home')
  for (let i = 0; i < 6; i++) await input.press('ArrowRight')
  assert.match(await card.locator('.pr-live').innerText(), /нет направления/)
  await card.getByRole('button', { name: 'Другой вход' }).click()
  assert.equal(await card.locator('table').count(), 0)
  const transfer = p.locator('[data-transfer="6"]')
  await transfer.locator('button').click()
  assert.match(await transfer.getByRole('status').innerText(), /перпендикулярен/)
  const project = p.locator('[data-project="13"]')
  await project.locator('[data-do=start]').click()
  await project.locator('input').fill('24')
  await project.locator('input').press('Enter')
  assert.match(await project.innerText(), /первая цена относится к груше/)
  assert.equal(await project.locator('h4').count(), 0)
  await project.locator('input').fill('21')
  await project.locator('input').press('Enter')
  await project.locator('[data-do=alternative]').click()
  assert.match(await project.innerText(), /Пересмотри решение/)
  await project.locator('[data-do=action]').click()
  assert.match(await project.innerText(), /Решение принято/)
  await project.locator('[data-do=reset]').click()
  assert.equal(await project.locator('input').inputValue(), '')
}

async function checkRust(p) {
  await p.goto(url + '#300/guide/0/0')
  const view = p.locator('.rust-view')
  const original = async () => {
    const file = await view.locator('a').evaluate((link) => link.href)
    return require('node:fs').readFileSync(new URL(file), 'utf8').replaceAll('\r\n', '\n')
  }
  assert.match(await view.locator('code').textContent(), /pub fn distribution/)
  assert.equal(await view.locator('code').textContent(), await original())
  await view.locator('button[value="main.rs"]').click()
  assert.equal(await view.locator('code').textContent(), await original())
  await p.goto(url + '#253/guide/0/0')
  await view.locator('button[value="model.rs"]').click()
  assert.equal(await view.locator('code').textContent(), await original())
  const fn = view.locator('option').filter({ hasText: 'compute_attention_probabilities()' })
  await view.locator('select').selectOption(await fn.getAttribute('value'))
  assert.match(await view.locator('.rs-selected').textContent(), /fn compute_attention_probabilities/)
  assert.ok(await view.locator('pre').evaluate((el) => el.scrollTop > 0))
}

async function checkReading(p) {
  const directory = new URL('library.html', url).href
  await p.goto(directory + '#lesson-141')
  const entries = p.locator('#catalog article')
  assert.equal(await entries.count(), 369)
  const missing = await entries.evaluateAll((nodes) =>
    nodes
      .filter((row) => {
        const id = Number(row.id.slice(7))
        const links = [...row.querySelectorAll('li a')].map((a) => a.href)
        const refs = studyNotes.get(id).refs
        return (
          row.querySelector('h3 a').hash !== `#${id}/guide/0/0` ||
          links.length !== refs.length ||
          !refs.every((k) => links.includes(readings.get(k).url))
        )
      })
      .map((n) => n.id),
  )
  assert.deepEqual(missing, [])
  for (const width of [320, 350, 1250]) {
    await p.setViewportSize({ width, height: 800 })
    assert.equal(await p.evaluate(() => document.documentElement.scrollWidth > innerWidth), false)
  }
  const lookup = p.locator('#lookup')
  await lookup.fill('Engram')
  assert.ok(await p.locator('#lesson-260').isVisible())
  await lookup.fill('Cho')
  assert.ok(await p.locator('#lesson-141').isVisible())
  await lookup.fill('141')
  assert.equal(await p.locator('#catalog article:visible').count(), 1)
  await p.locator('#lesson-141 h3 a').click()
  const gru = p.locator('[data-atlas="141"]')
  await gru.waitFor()
  assert.match(await gru.innerText(), /0\.7957/)
  await gru.locator('[data-at="0"]').last().focus()
  await p.keyboard.press('End')
  assert.equal(await gru.getAttribute('data-settings'), '5,-0.2,0.8')
  assert.equal(await gru.locator('[data-at="0"]').first().inputValue(), '5')
  await p.reload()
  assert.match(await gru.innerText(), /0\.1631/)
  await gru.locator('[data-reset]').click()
  assert.equal(await gru.getAttribute('data-settings'), '-5,-0.2,0.8')
  await p.locator('[data-biblio="141"] > a').click()
  await p.waitForURL(directory + '#lesson-141')
  await p.locator('#lesson-142 h3 a').click()
  const filter = p.locator('[data-atlas="142"]')
  await filter.locator('input[data-at="0"]').focus()
  await p.keyboard.press('End')
  assert.match(await filter.innerText(), /y\[2\] = 3 \+ 2 × 2 = 7/)
  await filter.locator('button[data-at="1"][data-choice="1"]').click()
  await p.reload()
  assert.match(await filter.innerText(), /y\[2\] = 3 \+ 2 × 40 = 83/)
  console.log('Reading links, search, GRU and causal filter controls OK')
}

// Exercise the actual delegated event handlers. Reconstruct the drawing from
// just the URL after every change, including the controls in a selected row.
async function checkInlineCharts(p) {
  await p.goto(url + '#106/guide/0/0/plot/3,4')
  const chart = p.locator('[data-atlas="106"]')
  await chart.locator('.at-head').waitFor()
  const top = await chart.locator('.at-head').evaluate((e) => e.getBoundingClientRect().top)
  assert.ok(top >= 0 && top < 150, 'plot link should land on the model')
  const at = (slot, v) => chart.locator('[data-at="' + slot + '"][data-choice="' + v + '"]')
  await at(1, 3).focus()
  await p.keyboard.press('Enter')
  assert.ok(p.url().endsWith('/plot/3,3'))
  assert.match(await chart.innerText(), /r\(x, x²\) → 0/)
  await p.keyboard.press('ArrowDown')
  assert.equal(await chart.getAttribute('data-settings'), '3,8')
  await p.keyboard.press('ArrowUp')
  await p.reload()
  assert.equal(await chart.getAttribute('data-settings'), '3,3')
  await p.goto(url + '#106/guide/0/0/plot/1,4')
  await p.waitForSelector('[data-settings="1,4"]')
  await chart.locator('[data-reset]').click()
  assert.equal(await chart.getAttribute('data-settings'), '0,4')
  for (const width of [1250, 350]) {
    await p.setViewportSize({ width, height: 800 })
    for (const id of [3, 223]) {
      await p.goto(url + `#${id}/guide/0/0`)
      await p.waitForSelector(`[data-lesson="${id}"] .atlas`)
      const sizes = await p.evaluate(() => {
        const column = document.querySelector('main.book').clientWidth
        return [...document.querySelectorAll('.at-duo svg, .viz-drawing svg, .pl-svg, .sheet svg.figure')].map(
          (svg) => {
            const { width, height } = svg.getBoundingClientRect()
            const box = svg.viewBox.baseVal
            return { width, column, error: Math.abs(height - width * box.height / box.width) }
          },
        )
      })
      assert.ok(sizes.length >= 3)
      for (const { width: w, column, error } of sizes) {
        assert.ok(w >= column - 32 && w <= column + 1, `Chart width in ${id}: ${w}/${column}`)
        assert.ok(error < 1, `Distorted chart in ${id}`)
      }
    }
    const [checked, issues] = await p.evaluate(() => {
      const issues = {},
        report = (k, v) => (issues[k] ??= []).push(v)

      const f = document.createElement('div')
      app.replaceChildren(f)
      let controls = 0
      for (const i of order) {
        const init = atlas.render(i)
        f.innerHTML = init
        const root = f.querySelector('.atlas')
        for (const win of f.querySelectorAll('.at-cell,.at-axis,.at-scroll,.atlas,.at-map,.at-pane')) {
          if (
            win.scrollWidth > win.clientWidth + 1 ||
            (win.clientHeight > win.clientWidth * 1.1 && win.matches('.at-cell'))
          )
            report(
              win.className,
              i + ' ' + win.clientWidth + '/' + win.scrollWidth + ' ' + win.textContent.slice(0, 20),
            )
        }
        for (const svg of f.querySelectorAll('svg')) {
          let rect = svg.getBBox()
          if (
            rect.x < -1 ||
            rect.y < -1 ||
            rect.x + rect.width > svg.viewBox.baseVal.width + 1 ||
            rect.y + rect.height > svg.viewBox.baseVal.height + 1
          )
            report('svg', i)
          const labels = []
          for (const node of svg.querySelectorAll('text')) {
            const box = node.getBoundingClientRect()
            if (
              labels.some(
                (b) =>
                  b.left + 1 < box.right &&
                  b.right - 1 > box.left &&
                  b.top + 1 < box.bottom &&
                  b.bottom - 1 > box.top,
              )
            )
              report('labels', i + ' ' + node.textContent)
            labels.push(box)
          }
        }
        if (innerWidth > 400) continue
        const previous = f.innerHTML
        const unique = [...new Set([...f.querySelectorAll('[data-at]')].map((e) => e.dataset.at))]
        for (const slot of unique) {
          f.innerHTML = previous
          const els = f.querySelectorAll('[data-at="' + slot + '"]')
          const el = els[els.length - 1]
          if (el.tagName === 'BUTTON') {
            if (el.getAttribute('aria-pressed') === 'true') els[0].click()
            else el.click()
          } else {
            if (el.tagName === 'SELECT') el.selectedIndex = el.options.length - 1
            else el.value = el.value === el.max ? el.min : el.max
            el.dispatchEvent(new Event('input', { bubbles: true }))
          }
          controls++
          if (f.innerHTML === previous) report('no change', i + ' ' + slot)
          const after = f.innerHTML
          f.innerHTML = atlas.render(i)
          if (after !== f.innerHTML) report('reload', i + ' ' + slot)
        }
      }

      return [controls, issues]
    })
    assert.deepEqual(
      issues,
      {},
      'Geometry or state of an inline graph at ' + width + 'px: ' + JSON.stringify(issues).slice(0, 500),
    )
    if (checked) console.log('Inline chart controls and restored states', checked)
  }

  await p.setViewportSize({ width: 1250, height: 950 })
  await p.goto(url)
  await p.reload()
}
;(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--no-sandbox'] })
  try {
    const context = await b.newContext({ viewport: { width: 1250, height: 950 }, reducedMotion: 'reduce' })
    await context.route('https://www.youtube-nocookie.com/**', (route) =>
      route.fulfill({ contentType: 'text/html', body: '' }),
    )
    const p = await context.newPage()
    await p.addInitScript(() => {
      window.stacked = (selector) => {
        for (const group of document.querySelectorAll(selector)) {
          let bottom = -Infinity
          for (const child of group.children) {
            const rect = child.getBoundingClientRect()
            if (!rect.height) continue
            if (rect.top < bottom - 1) throw Error('Overlapping lesson rows: ' + group.className)
            bottom = rect.bottom
          }
        }
      }
      window.centeredLesson = (id) => {
        const keys = lessonVideos[id]
        const videos = document.querySelectorAll('.lesson-videos iframe')
        if (!keys?.length || keys.length > 3 || new Set(keys).size !== keys.length || videos.length !== keys.length)
          throw Error('video count ' + id)
        videos.forEach((video, index) => {
          const key = keys[index]
          if (
            !/^[\w-]{11}$/.test(key) ||
            video.src !== 'https://www.youtube-nocookie.com/embed/' + key + '?hl=ru&rel=0' ||
            video.title !== videoCatalog[key][0] ||
            video.loading !== 'lazy' ||
            video.clientHeight < 200 ||
            video.clientWidth < 200 ||
            video.clientWidth > video.parentElement.clientWidth + 1
          ) throw Error('video ' + id + ' ' + key)
        })
        const view = document.querySelector('.gb-recap + .rust-view')
        const pre = view?.querySelector('pre')
        if (!pre?.offsetHeight || pre.scrollWidth > pre.clientWidth + 1 || !pre.querySelector('.rs-keyword')) return false
        const file = view.querySelector('.rs-files [aria-pressed=true]').value
        const path = decodeURIComponent(new URL(view.querySelector('a').href).pathname)
        const directory = path.split('/').slice(-3, -1).join('/')
        if (!path.endsWith('/' + file) || pre.textContent !== rustSources[directory][file]) return false
        stacked('.reading-stage, .board.with-chart, .at-duo, .pl-pair, .pl-series, .gb-demo, .viz, .glossary, .ds-map')
        const { left, right } = document.querySelector('main.book > h1').getBoundingClientRect()
        return (
          !document.querySelector('.book-side, .book-nav') &&
          Math.abs(left + right - document.documentElement.clientWidth) < 1
        )
      }
    })
    const issues = []
    p.setDefaultTimeout(4000)
    p.on('pageerror', (e) => {
      issues.push(e.message)
      console.error(e)
    })
    p.on('console', (e) => {
      if (e.type() === 'error') issues.push(e.text())
    })
    await checkPrediction(p)
    await checkRust(p)
    await checkReading(p)
    await checkInlineCharts(p)
    await p.evaluate(() => stacked('.cover, .library, .grid'))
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

    assert.equal(await p.locator('.lesson h1').textContent(), '173 causal self-attention')
    assert.match(await p.locator('.reference').textContent(), /query, Q.*key, K.*value, V/)
    await p.locator('.reading-step[data-step="4"] .wordrow a').nth(1).click()
    await p.waitForURL('**#173/guide/2/0')
    assert.match(await p.locator('.reading-step[data-step="2"] .scores').innerText(), /закрыто/)
    await p.goto(url + '#173/example/0/0')
    await p.waitForURL('**#173/example/0/0')
    assert.match(await p.locator('.second-case').innerText(), /36/)
    await p.goBack()
    await p.waitForURL('**#173/guide/2/0')
    await p.goto(url + '#173/debug/0/2')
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
    await p.waitForSelector('.guide course-math.matrices')
    const palettes = await p.evaluate(() => {
      const palette = (selector) => {
        const style = getComputedStyle(document.querySelector(selector))
        return [style.color, style.backgroundColor, style.fontFamily, style.borderRadius]
      }
      return [
        ['.guide .matrices .mx-left', '.story .mx-indexed .mx-left', '.at-ops > :first-child .at-on'],
        ['.guide .matrices .mx-right', '.story .mx-indexed .mx-right', '.at-ops > :nth-child(3) .at-on'],
      ].map((selectors) => selectors.map(palette))
    })
    for (const [guide, story, plot] of palettes) {
      assert.deepEqual(story, guide)
      assert.deepEqual(plot, guide)
    }
    assert.equal(
      await p.locator('.compare .result course-math.matrices .mx-part:last-child .mx-cell').count(),
      9,
    )
    await p.locator('.matrices a').nth(2).click()
    await p.waitForURL('**#11/guide/3/0')
    assert.match(
      await p.locator('.reading-step[data-step="3"] .board').innerText(),
      /1 × 1 \+ 2 × 2 \+ 2 × 3 = 11/,
    )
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
          if (!slider.isConnected || Number(app.querySelector('.scrub output').value) !== n)
            throw Error('slider ' + id)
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
    await p.evaluate(() => stacked('.links'))
    assert.equal(await p.locator('.links a .term-en').count(), 366)
    const legacy = await p
      .locator('.links a')
      .evaluateAll((as) => as.map((a) => [a.href, a.querySelector('.term-en').textContent]))
    await p.locator('#search').fill('Причинное внимание')
    assert.equal(await p.locator('.links a[href*="/l173-"]:visible').count(), 1)
    await p.locator('#search').fill('causal self-attention')
    await p.locator('.links a[href*="/l173-"]:visible').click()
    await p.evaluate(() => stacked('.reading-stage, .viz, .related-links'))
    assert.match(await p.locator('main > h1').innerText(), /causal self-attention/)
    assert.match(await p.locator('main > .example .notation').textContent(), /query, Q.*key, K.*value, V/)

    const pageURLs = new Set(legacy.map(([page]) => page))
    let linksChecked = 0
    const prerequisitePaths = (page) => {
      const source = require('node:fs').readFileSync(new URL(page), 'utf8')
      const block = source.split('<div class="history">')[1]?.split('<footer>')[0] || ''
      const found = [
        ...new Set([...block.matchAll(/href="([^"]+\/visual\.html)"/g)].map((m) => new URL(m[1], page).href)),
      ]
      for (const path of found) assert.ok(pageURLs.has(path), path)
      linksChecked += found.length
      return found.sort()
    }
    const original = (n) => legacy.find(([page]) => page.includes('/l' + String(n).padStart(3, '0') + '-'))[0]
    await p.goto(original(11))
    const result = p.locator('.matrix-demo .mx-array a')
    assert.deepEqual(await result.allTextContents(), ['21', '26', '11', '44', '52', '14', '20', '26', '13'])
    await result.nth(7).focus()
    await p.keyboard.press('Enter')
    await p.waitForURL('**#cell-7')
    await p.waitForSelector('.matrix-demo a[aria-current][href="#cell-7"]')
    assert.deepEqual(await p.locator('.matrix-demo .mx-cell.mx-left').allTextContents(), ['2', '1', '3'])
    assert.deepEqual(await p.locator('.matrix-demo .mx-cell.mx-right').allTextContents(), ['6', '8', '2'])
    assert.equal(await p.locator('.matrix-demo .mx-sum').innerText(), '2 × 6 + 1 × 8 + 3 × 2 = 26')
    await p.reload()
    assert.equal(await p.locator('.matrix-demo .mx-cell.mx-out').innerText(), '26')
    await p.goto(original(1) + '#cell-1')
    assert.deepEqual(await p.locator('.mx-pair-grid .mx-out').allTextContents(), ['8'])
    assert.equal(await p.locator('.mx-dot .mx-sum').innerText(), '2 + 8 = 10 монет')

    let steps = 0
    await p.setViewportSize({ width: 350, height: 850 })
    for (const [page, topic] of legacy) {
      await p.goto(page)
      const actual = await p.locator('.history a').evaluateAll((as) => as.map((a) => a.href).sort())
      assert.deepEqual(actual, prerequisitePaths(page), page)
      steps += await p.evaluate((term) => {
        const example = document.querySelector('main > .example')
        const rows = [...example.querySelectorAll('.guide li')]
        const opening = example.querySelector(':scope > .topic-start:first-child')
        if (!opening?.offsetHeight || opening.querySelectorAll('p').length !== 2 ||
            rows.slice(1, -2).some((row) => !row.querySelector('.step-reason')?.offsetHeight))
          throw Error(location.pathname + ' missing explanation')
        if (
          example.querySelector('course-math[data-grid],.walk .matrix') ||
          !example.querySelector('.walk course-math[data-kind],.walk .bars') ||
          document.querySelector('main > h1 .term-en')?.textContent !== term ||
          !rows.length ||
          document.querySelector('details,.tools,.history :is(.example,.source,.review,pre,p,li)') ||
          !document.querySelector('.reading-open h2, .matrix-demo h2') ||
          document.querySelectorAll('.example').length !== 1 ||
          !centeredLesson(Number(location.pathname.match(/\/l(\d{3})-/)[1])) ||
          [...document.querySelectorAll('.matrix-demo .mx-window')].some(
            (el) => el.scrollWidth > el.clientWidth + 1,
          ) ||
          !example.querySelector('.second-case') ||
          !document.querySelector('.viz-legacy svg') ||
          !example.querySelector('.walk + aside + .gb-recap ~ .atlas + .second-case .case-work + .pl-set') ||
          !example.querySelector('.viz-legacy ~ .gb-reading') ||
          !example.querySelector('.gb .gb-demo') ||
          !example.querySelector('[data-predict] [data-guess]') ||
          !example.querySelector('[data-project]') ||
          !example.querySelector('[data-transfer] button') ||
          !example.querySelector('.gb-reading a[href*="library.html#lesson-"]') ||
          rows.some((li) => !li.dataset.terms || !li.offsetHeight) ||
          [...example.querySelectorAll('.notation dt')].some((dt) => !dt.querySelector('.term-en')) ||
          document.documentElement.scrollWidth > innerWidth
        )
          throw Error(location.pathname + ' legacy')
        return rows.length
      }, topic)
    }
    console.log('Legacy pages and steps', legacy.length, steps, 'Prerequisite links', linksChecked)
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
    await p.locator('.grid a[href="#264/guide/0/0"]').click()
    await p.locator('.guide a[href="#264/architecture/0/25"]').click()
    await p.waitForURL('**#264/architecture/0/25')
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
    await p.goto(url + '#264/example/0/0')
    await p.waitForURL('**#264/example/0/0')
    assert.match(await p.locator('.second-case').innerText(), /предпоследняя позиция/)
    await p.goto(url + '#264/story/0/0')
    await p.waitForURL('**#264/story/0/0')
    await p.locator('.story .switcher a').filter({ hasText: '3 · 1' }).click()
    await p.waitForSelector('.story .switcher a.on[href="#264/story/5/120"]')
    const before = await p.locator('.story article[data-step="5"] .value').first().textContent()
    await p.locator('.story .switcher a').filter({ hasText: 'Заменить 3 на 8' }).click()
    await p.waitForSelector('.story .switcher a.on[href="#264/story/5/520"]')
    assert.equal(await p.locator('.story article[data-step="5"] .value').first().textContent(), before)
    await p.locator('.guide a[href="#264/architecture/0/25"]').click()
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
      const tab = await context.newPage()
      tab.on('pageerror', (e) => issues.push(e.message))
      await tab.goto(url + '#' + route)
      assert.ok(await tab.locator('main h1').count())
      await tab.close()
    }

    await p.goto(url + '#55/debug/0/2/pair/0,2')
    const matrix = p.locator('[data-correlations="55"]')
    await matrix.locator('[data-point="0,2"][aria-pressed=true]').waitFor()
    assert.match(await matrix.innerText(), /−0.1251/)
    await matrix.locator('[data-point="0,5"]').focus()
    await p.keyboard.press('Enter')
    assert.ok(p.url().endsWith('/pair/0,5'))
    assert.equal(await p.evaluate(() => document.activeElement.dataset.point), '0,5')
    assert.match(await matrix.innerText(), /x и Y5 · r −1/)
    await p.reload()
    assert.equal(await matrix.getAttribute('data-pair'), '0,5')
    await p.goto(url + '#260/guide/0/0/plot/151,4,0')
    const eng = p.locator('[data-atlas="260"]')
    await eng.locator('[data-choice="151"][aria-pressed=true]').waitFor()
    assert.match(await eng.innerText(), /≈−0.8808/)
    await eng.locator('[data-at="2"][data-choice="1"]').click()
    assert.equal(await eng.locator('.pl-route b').last().innerText(), '0')
    await p.reload()
    assert.equal(await eng.getAttribute('data-settings'), '151,4,1')
    await p.goto(url + '#173/story/2/4')
    const mask = p.locator('.story-content [data-step="2"] .pl-table')
    await mask.waitFor()
    assert.match(await mask.innerText(), /≈0.7203/)
    await p.goto(url + '#173/story/2/2')
    await p.waitForFunction(
      () =>
        document.querySelector('.story-content [data-step="2"] .pl-table .pl-mark td:last-child')?.textContent ===
        '0',
    )
    await p.goto(url + '#264/architecture/4/25')
    await p.waitForSelector('.ds-stage[data-step="4"] .pl-set')
    assert.match(await p.locator('.ds-stage[data-step="4"] .pl-mark').innerText(), /25\s+20\s+24/)
    await p.goto(url + '#264/architecture/3/25')
    await p.waitForSelector('.ds-stage[data-step="3"] .pl-route')
    assert.equal(await p.locator('.ds-stage[data-step="3"] .pl-route b').nth(2).innerText(), '8')
    console.log('Interactive correlation, Engram, causality and layer charts OK')

    const widths = process.argv.includes('--mobile')
      ? [350]
      : process.argv.includes('--desktop')
        ? [1250]
        : [1250, 350]
    for (let width of widths) {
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
            if (i <= 366) {
              const opening = app.querySelector('h1 + .topic-start')
              if (!opening?.offsetHeight || opening.querySelectorAll('p').length !== 2 ||
                  course[i].reasoning.causes.some((_, j) =>
                    !root.querySelector(`.reading-step[data-step="${j + 1}"] .step-reason`)?.offsetHeight))
                throw Error('missing explanation ' + i)
            }
            if (
              !root.querySelector('[data-intro="' + i + '"] .gb-lead') ||
              !app.querySelector('.reference [data-biblio="' + i + '"] a[href="library.html#lesson-' + i + '"]')
            )
              throw Error('sources ' + i)
            if (
              !app.querySelector('h1').textContent.startsWith(num(i)) ||
              app.querySelector('h1 .term-en')?.textContent !== courseTerms.topics.get(i)[1]
            )
              throw Error('header ' + h)
            if (
              !app.querySelector('.second-case .case-work') ||
              Number(root.querySelector('.atlas')?.dataset.atlas) !== i ||
              app.querySelector('details, summary,[hidden],.controls') ||
              app.innerHTML.includes('undefined')
            )
              throw Error('missing or hidden section ' + h)
            if (
              app.querySelector(
                ':is(svg, .board, .equation, .quiz, td, button, course-math) .term-key',
              )
            )
              throw Error('diagram ' + h)
            if (
              !app.querySelector('.explain').textContent.includes(prompts[i].idea) ||
              root.querySelector('h2').textContent !== prompts[i].question
            )
              throw Error('question ' + h)
            if (
              root.querySelectorAll('.reading-step').length !== end(i) + 1 ||
              !root.querySelector('article.result')
            )
              throw Error('steps ' + h)
            if (app.querySelector('.links-next :is(.reading-step,.board,p,.task,article)'))
              throw Error('repeated lesson ' + h)
            for (const win of app.querySelectorAll('.mx-window')) {
              if (win.scrollWidth > win.clientWidth + 1)
                problems.push('array ' + h + ' ' + win.textContent.slice(0, 40))
            }
            for (const note of root.querySelectorAll('.workspace > .take')) {
              if (!note.previousElementSibling.matches('.board')) throw Error('prediction order ' + h)
            }
            if (
              !root.querySelector('[data-intro] + .reading-step[data-step="0"]') ||
              !root.querySelector('.reading-step:has(.result) + .gb-recap:has(.gb-demo) ~ .atlas') ||
              !app.querySelector('.second-case .case-work + .pl-set') ||
              !app.querySelector('.compare .trace + .result') ||
              !app.querySelector('.debug .trace + .result') ||
              !centeredLesson(i) ||
              app.querySelector('.chapter') !== root
            )
              throw Error('lesson flow ' + h)
            const positions = [
              ...app.querySelectorAll('.reading-step,.second-case,.chapter.figure,.compare,.debug,.reference'),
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
