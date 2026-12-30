// Run with Playwright available on NODE_PATH. CHROME can point to an existing executable.
const { chromium } = require('playwright'),
  assert = require('node:assert/strict')
const url = require('node:url').pathToFileURL(__dirname + '/index.html').href

async function checkClipping(p) {
  const viewport = p.viewportSize()
  await p.setViewportSize({ width: 320, height: 800 })
  await p.goto(new URL('../../../l254-59-train-agent-with-ppo-clip/clipping.html', url).href)
  assert.equal(await p.evaluate(() => {
    const ratio = document.querySelector('#ratio')
    const epsilon = document.querySelector('#epsilon')
    const gradient = document.querySelector('#gradient')
    for (const radio of document.querySelectorAll('[name=advantage]')) {
      radio.checked = true
      const sign = Number(radio.value)
      for (let ticks = 0; ticks <= 50; ticks++) {
        epsilon.value = ticks / 100
        for (const delta of [-1, 0, 1]) {
          ratio.value = (100 + sign * (ticks + delta)) / 100
          ratio.dispatchEvent(new Event('input'))
          const expected = delta === 0 ? 'На границе' : delta > 0 ? 'Clipping активен' : 'Слагаемое обновляет'
          if (!gradient.textContent.startsWith(expected)) return [sign, ticks, delta, gradient.textContent]
        }
      }
    }
    return document.documentElement.scrollWidth
  }), 320)
  await p.setViewportSize(viewport)
}

async function checkVideoPlayer(p) {
  // Serve the local files under an HTTP origin; the player response is stubbed.
  const origin = 'http://course.test/'
  const root = new URL('../../../', url)
  await p.route(origin + '**', route => {
    const path = new URL(route.request().url()).pathname.slice(1)
    if (!/^[\w./-]+\.(html|css|js)$/.test(path) || path.includes('..')) return route.fulfill({ status: 204 })
    return route.fulfill({ path: require('node:url').fileURLToPath(new URL(path, root)) })
  })
  const viewport = p.viewportSize()
  await p.setViewportSize({ width: 350, height: 800 })
  for (const path of ['docs/visuals/lab/index.html#1/guide/0/0', 'l001-01-multiply-matching-coords-then-add-results/visual.html']) {
    await p.goto(origin + path)
    const toggle = p.locator('.lesson-videos button').first()
    const player = p.locator('.lesson-videos iframe')
    await toggle.focus()
    assert.equal(await player.count(), 0)
    const request = p.waitForRequest('https://www.youtube-nocookie.com/embed/**')
    await toggle.press('Enter')
    assert.equal((await request).url(), await p.evaluate(() =>
      'https://www.youtube-nocookie.com/embed/' + lessonVideos[1][0] + '?hl=ru&rel=0'))
    assert.ok(await player.evaluate(frame => frame.clientHeight >= 200 && frame.clientWidth >= 200 &&
      frame.clientWidth <= frame.parentElement.clientWidth && frame.title === videoCatalog[lessonVideos[1][0]][0]))
    await toggle.press('Space')
    assert.equal(await player.count(), 0)
    assert.equal(await toggle.getAttribute('aria-expanded'), 'false')
  }
  await p.unroute(origin + '**')
  await p.setViewportSize(viewport)
}

async function checkBookmarks(p) {
  const viewport = p.viewportSize()
  for (const [lesson, catalog] of [
    [url + '#173/guide/0/0', url],
    [new URL('../../../l001-01-multiply-matching-coords-then-add-results/visual.html', url).href,
      new URL('../index.html', url).href],
  ]) {
    await p.setViewportSize({ width: 350, height: 800 })
    await p.goto(lesson)
    const jump = p.locator('.lesson-jumps select')
    await jump.selectOption('step-2')
    await p.locator('.save-place').click()
    assert.match(await p.locator('.lesson-jumps [role=status]').innerText(), /шаг 2/)
    await p.goto(catalog)
    const input = p.locator('#search')
    for (const [query, expected] of [
      ['L1', '002'], ['L2', '003'], ['L001', '001'], ['МНК', '055'], ['TP', '061'],
      ['маска внимания', '172'], ['кэш KV', '199'], ['LoRA', '202'], ['RL', '215'], ['MLP', '245'],
    ]) {
      await input.fill(query)
      assert.equal(await p.locator('.links a:visible b, .grid a:visible b').first().textContent(), expected, query)
    }
    await input.fill('урок 01')
    assert.equal(await p.locator('.links a:visible, .grid a:visible').count(), 1)
    assert.match(await p.locator('.filter-result [role=status]').innerText(), /: 1$/)
    await p.locator('[role=search] select').selectOption('1')
    assert.equal(await p.locator('.links a:visible, .grid a:visible').count(), 0)
    await p.locator('.filter-result button').click()
    assert.equal(await input.inputValue(), '')
    await p.setViewportSize({ width: 1250, height: 900 })
    await p.locator('.resume-lesson a').click()
    await jump.waitFor()
    assert.ok(await p.evaluate(() => {
      const step = document.querySelectorAll('.step-reason')[1].closest('li,.reading-step')
      const y = step.getBoundingClientRect().top
      return document.activeElement === step && y >= document.querySelector('.lesson-jumps').offsetHeight && y < 120
    }), 'bookmark should survive reflow and clear the sticky toolbar')
    await jump.selectOption('rust')
    assert.ok(await p.locator('.rust-view').evaluate((el) => el === document.activeElement))
    if (await p.locator('.rs-anchor').count()) {
      await p.locator('.rs-anchor').click()
      assert.ok(await p.locator('.rs-selected').evaluate((line) => {
        const pre = line.closest('pre').getBoundingClientRect()
        const y = line.getBoundingClientRect().top
        return y >= Math.max(pre.top, document.querySelector('.lesson-jumps').offsetHeight) && y < Math.min(pre.bottom, innerHeight)
      }), 'the source line should be visible inside the code viewer')
      const reveal = p.locator('.rs-note [aria-expanded]')
      await reveal.press('Enter')
      assert.ok((await p.locator('.rs-note [role=status]').innerText()).length > 0)
      await reveal.press('Enter')
      assert.equal(await p.locator('.rs-note [role=status]').innerText(), '')
    }
    await p.locator('.to-top').click()
    assert.equal(await p.evaluate(() => scrollY), 0)
    await jump.selectOption('end')
    const done = p.getByLabel('Урок пройден')
    assert.equal(await done.isChecked(), false)
    await done.check()
    await p.goto(catalog)
    assert.match(await p.locator('.first-unfinished').innerText(), catalog === url ? /001/ : /002/)
    assert.equal(await p.locator('[role=search] option').filter({ hasText: / · 1 из \d+$/ }).count(), 1)
    await p.getByLabel('Только непройденные').check()
    assert.equal(await p.locator('.links a:visible, .grid a:visible').count(), 365)
    await p.locator('.filter-result button').click()
    await p.locator('a.completed').click()
    assert.equal(await done.isChecked(), true)
    await done.uncheck()
    await p.goto(catalog)
    assert.equal(await p.locator('a.completed').count(), 0)
    await p.getByRole('button', { name: 'Убрать закладку' }).click()
    await p.reload()
    assert.equal(await p.locator('.resume-lesson').count(), 0)
  }
  // The architecture chapter spans more than a hundred mobile screens.
  // Restoring just its heading or just the layer loses the reading position.
  await p.setViewportSize({ width: 350, height: 800 })
  await p.goto(url + '#264/architecture/13/179')
  const bars = p.locator('.ds-stage[data-step="15"] .ds-chart a')
  assert.equal(await bars.count(), 40)
  assert.ok(await bars.evaluateAll(links => links.every(a => a.offsetWidth >= 24)))
  const control = p.locator('.ds-stage[data-step="15"] .ds-chart [tabindex="0"]')
  await control.focus()
  for (const key of ['Home', 'ArrowRight', 'ArrowDown', 'Enter']) await p.keyboard.press(key)
  await p.waitForSelector('.ds-stage[data-step="15"] [data-chart][href="#264/architecture/15/11"]:focus')
  await p.goto(url + '#264/architecture/13/179')
  await p.locator('.lesson-jumps select').selectOption('layer-step-13')
  await p.locator('.save-place').click()
  await p.goto(url)
  await p.setViewportSize(viewport)
  await p.locator('.resume-lesson a').click()
  await p.waitForSelector('.ds-stage[data-step="13"][data-state="179"]:focus')
  await p.goto(url)
  await p.getByRole('button', { name: 'Убрать закладку' }).click()
  const other = await p.context().newPage()
  try {
    await other.goto(new URL('../../../l001-01-multiply-matching-coords-then-add-results/visual.html', url).href)
    await p.locator('#search').fill('001')
    await p.getByLabel('Только непройденные').check()
    const result = p.locator('.links a:visible, .grid a:visible')
    await result.waitFor()
    await other.getByLabel('Урок пройден').check()
    await result.waitFor({ state: 'hidden' })
    await other.locator('.save-place').click()
    await p.locator('.resume-lesson a').waitFor()
    await other.getByLabel('Урок пройден').uncheck()
    await result.waitFor()
    assert.equal(await p.locator('#search').inputValue(), '001')
    await p.getByRole('button', { name: 'Убрать закладку' }).click()
    await p.locator('.filter-result button').click()
    const middle = p.locator('.grid a[href="#173/guide/0/0"]')
    await middle.evaluate(el => { el.focus(); el.scrollIntoView({ block: 'center' }) })
    const y = await middle.evaluate(el => el.getBoundingClientRect().top)
    await other.getByLabel('Урок пройден').check()
    await p.locator('.first-unfinished').waitFor()
    assert.ok(await middle.evaluate((el, y) => document.activeElement === el && Math.abs(el.getBoundingClientRect().top - y) < 2, y))
    await other.getByLabel('Урок пройден').uncheck()
    await p.locator('.first-unfinished').waitFor({ state: 'hidden' })
  } finally {
    await other.close()
  }
  console.log('Lesson navigation and cross-viewport bookmarks OK')
}

async function checkPrediction(p) {
  const viewport = p.viewportSize()
  await p.setViewportSize({ width: 320, height: 800 })
  for (const [id, initial, key, presses, changed] of [
    [50, /лучше A.*лучше Б/s, 'ArrowRight', 3, /ничья/],
    [59, /Выгоднее поднять тревогу/, 'PageDown', 1, /Цена одинакова/],
    [64, /Precision: 1\/2/, 'End', 1, /Precision: не определена.*Recall: 0\/2/s],
    [70, /Accuracy 94%/, 'ArrowLeft', 2, /Точность совпала/],
    [90, /Расстояния до средних/, 'End', 1, /MSE = .* = 20.*другое разбиение/],
    [91, /Путь 00.*Равенство/s, 'ArrowRight', 2, /Путь 10.*Равенство/s],
    [92, /4 = 0.5\./, 'End', 1, /4 = 0.75\./],
    [93, /4 = 0.625\./, 'Home', 1, /4 = 0.375\./],
    [94, /Равенство оставляет объект слева/, 'ArrowRight', 1, /правый лист.*1\.2/],
    [98, /1 − 26.5 = -25.5/, 'Home', 1, /Центры совпали случайно/],
    [99, /Ничья.*Фиксируем k = 1/, 'ArrowRight', 1, /Фиксируем k = 3.*Число ошибок: 2/s],
    [101, /Выбранная координата: -3/, 'ArrowRight', 2, /Расстояния равны/],
    [103, /Двух центров снова хватает/, 'ArrowRight', 5, /Минимум: .* = 12.5.*Оба разбиения равноценны/],
    [104, /При ничьей.*2.5 и 10.*25 → 12.5/s, 'ArrowRight', 1, /вправо.*0 и 8.*16 → 8/s],
    [107, /2 × 2².*≈ 8/, 'ArrowRight', 9, /1.414214².*≈ 8/],
    [109, /Потерянный вектор: \[1, -1\]/, 'ArrowLeft', 2, /Квадрат ошибки: 0.*восстанавливается точно/],
    [113, /Оба способа пока/, 'End', 1, /1.026439e-26.*Выход округлился/],
    [115, /Сдвиги противоположны/, 'ArrowLeft', 5, /Оба сдвига нулевые/],
    [117, /Новые веса: \[0\.6, 0\.6\]/, 'ArrowLeft', 5, /Новые веса: \[0\.725, 0\.8625\]/],
    [118, /0\.4\./, 'End', 1, /0\.7\. По сумме: .* = -2\./],
    [119, /Совпало: 3 из 4/, 'ArrowLeft', 1, /Совпало: 4 из 4.*Без ReLU/s],
    [122, /Прибавки различаются/, 'ArrowRight', 2, /Сдвиг общий/],
    [123, /наклон ≈ 6\.00000000001/, 'End', 1, /наклон ≈ 0.*Обе пробы округлились/s],
    [126, /SGD увеличивает вес, а momentum уменьшает/, 'Home', 1, /SGD увеличивает вес, а momentum увеличивает/],
    [127, /Градиент больше ε/, 'ArrowRight', 4, /0\.995.*Градиент равен ε/s],
    [130, /Остановка на эпохе 4/, 'ArrowLeft', 2, /Доходим до эпохи 5.*веса эпохи 5/],
    [131, /Остановка на шаге 31.*Лучший шаг 19.*2\.5226/, 'Home', 1, /Остановка на шаге 16.*Лучший шаг 15/],
    [133, /окна перекрываются/, 'ArrowRight', 1, /Пропущенные индексы: 4/],
    [135, /Максимумы: \[4, 0\]/, 'ArrowRight', 2, /Максимумы: \[0, 4\]/],
    [137, /максимум -7\./, 'ArrowRight', 4, /максимум -12\..*Все девять значений/s],
    [138, /0\.243674/, 'End', 1, /0\.000243.*почти насыщен/s],
    [139, /Сумма: -0\.170449/, 'ArrowRight', 1, /Сумма: -0\.241554.*Сумма уже совпала/s],
    [140, /Память: 1\.7498.*0\.9351/s, 'Home', 1, /Память: 1\.7498.*0\.0063/s],
    [143, /без пропусков/, 'End', 1, /10 позиций.*Ненулевых: 8.*остались нули/s],
    [145, /Без связи: -0\.03187/, 'ArrowRight', 4, /Без связи: 0\.00000.*сохраняет вход/s],
    [153, /1, 1, 1, 1, 0, 0/, 'Home', 1, /Исключаем PAD: \[1, 1, 1, 1\]/],
    [156, /0\.07, -0\.04, 0\.02/, 'End', 1, /0\.9254.*0\.077478/s],
    [158, /оба средних совпали/, 'ArrowRight', 2, /Средняя потеря: 1\.3863.*≈ 4\./s],
    [159, /≈ 4\..*= 5\./s, 'ArrowLeft', 2, /оба средних совпали/],
    [160, /Выбор: «кот»/, 'ArrowRight', 1, /Выбор: «пёс».*прошлой правой границе/s],
    [163, /3\.8978/, 'End', 1, /Вес: 3 × IDF ≈ 0\.0000.*3\.0000/s],
    [165, /Первая двойка: \[В, А\]/, 'ArrowRight', 2, /Первая двойка: \[В, Г\].*делят первое место/s],
    [167, /Q = \[1, 1, 4\]/, 'End', 1, /Q = \[5, 1, 8\].*= -2/s],
    [168, /Оценка: .* = 3/, 'ArrowLeft', 3, /погасил первые два/],
    [169, /Контекст: \[0\.25, 1, 1\]/, 'End', 1, /Контекст: \[0, 2, 0\]/],
    [170, /2\.8284/, 'End', 1, /После деления: 0\.6225/],
    [171, /переполнение экспоненты/, 'Home', 1, /округлились до нуля.*0\.7310586/s],
    [300, /первый вариант/, 'Home', 1, /второй вариант/],
    [324, /Ранг: 1.*Ранг: 0/s, 'End', 1, /Ранг: 1.*Ранг: 1/s],
    [301, /Кандидатов: 2.*Кандидатов: 2/s, 'ArrowRight', 1, /Кандидатов: 3.*Кандидатов: 2/s],
    [172, /Общий максимум: 10/, 'End', 1, /Перенормировка невозможна.*0\.7310586/s],
    [173, /Контекст: \[1, 3, 4\]/, 'ArrowRight', 4, /Больше веса у второй/],
    [174, /С причинной маской: \[1, 2\.8, 3\.9\]/, 'ArrowLeft', 1, /С причинной маской: \[1, 2\.2, 3\.6\]/],
    [337, /Прямой вклад равен нулю/, 'End', 1, /Оба значения одинаковы/],
    [175, /При сложении: \[1\.2, 1\.5\]/, 'ArrowLeft', 4, /Замена стёрла вход/],
    [275, /С пересчётом: \[1\.5, 2\]/, 'Home', 1, /С пересчётом: \[0\.75, 4\].*\[0\.5, 3\]/s],
    [176, /0\.3015113/, 'Home', 1, /деление 0\/0 не определено/],
    [322, /Среднее: 2/, 'End', 1, /Выход: \[11, 13\].*Выход: \[-0\.999995, 0\.999995\]/s],
    [177, /После: \[0\.1, 1\.1\]/, 'ArrowRight', 2, /первая сумма точно равна нулю/],
    [178, /1\.336, -1\.069, -0\.267/, 'End', 1, /0\.707, 0\.707, -1\.414/],
    [179, /Патч 3, индекс 0/, 'ArrowLeft', 1, /Патч 2, индекс 2/],
    [180, /0\.18604, 0\.33333, 0\.48062/, 'End', 1, /0\.17868, 0\.32342, 0\.49791/],
    [181, /Светлый снизу: 0\.25/, 'ArrowLeft', 5, /Равные веса скрыли/],
    [182, /0\.7808, 0\.6096/, 'End', 1, /Причинная маска: \[1, 0, 0\.5\]/],
    [321, /Контекст: 5\./, 'ArrowRight', 4, /Контекст: 5\.6/],
    [184, /Прогноз: ID 2.*1\.4686/s, 'End', 1, /Прогноз: ID 2.*Цель: ID 2/s],
    [185, /Место 2, ID 0: .*= \[1\.2, 0, 1\]/, 'ArrowRight', 1, /Место 2, ID 1: .*= \[0\.2, 1, 1\]/],
    [341, /два лидера равны/, 'ArrowRight', 1, /лидер сохранился/],
    [187, /0\.73554, 0\.73554/, 'End', 1, /0\.35954, 0\.64046.*\[9, 9, 0\.5\]/s],
    [277, /Старые суммы × 0\.5.*Ответ: 4\.5/s, 'End', 1, /Ответ: 4\.5.*один блок/s],
    [343, /Обычное внимание: 5/, 'ArrowLeft', 4, /Обычное внимание: 4.*оба способа совпали/s],
    [188, /Итог: \[2\.939, 1\.64, 0\.5\]/, 'End', 1, /Итог: \[2\.637, 3\.978, 0\.5\]/],
    [189, /Выход: \[2\.4697, -1\.2247/, 'End', 1, /Выход: \[1\.6636, 1\.6636, -0\.5444\]/],
    [190, /Через вероятность/, 'End', 1, /бесконечность.*= 2000\./s],
    [191, /0\.5344, 1\.6284, 0/, 'End', 1, /Третью координату принёс/],
    [193, /Среднее: 0\.5981/, 'End', 1, /1\.8183, -1\.8183, 0.*Среднее: 0\.0269/s],
    [320, /3 × 2 = 6.*3 × \(3\) = 9/s, 'Home', 1, /-3 × 2 = -6.*-3 × \(-3\) = 9/s],
    [253, /Вход: llo.*индекс 2/s, 'End', 1, /Вход: hello.*индекс 4/s],
    [291, /N = 4, D = 4/, 'End', 1, /N = 1, D = 16/],
    [278, /По сумме: А.*По среднему: Б/s, 'ArrowLeft', 1, /Суммы равны/],
    [311, /17\/45 ≈ 0\.37778/, 'ArrowRight', 7, /1\.00000.*0\.86578/s],
    [194, /0\.8485281/, 'End', 1, /переполнение.*0\.8485281/s],
    [195, /Позиции 3 и 8.*0\.5403/s, 'ArrowRight', 10, /Позиции 13 и 18.*0\.5403.*-0\.9900/s],
    [298, /разном замедлении: \[4, 0\.25, 0\.01\]/, 'Home', 1, /все углы нулевые/],
    [196, /Группа 0.*0\.4711/s, 'End', 1, /Группа 1.*0\.2409, 0\.4599, 0\.2992/s],
    [197, /3\.870835.*1\.094837/s, 'End', 1, /38\.708354.*1\.094837/s],
    [198, /Основная ветвь: -1/, 'ArrowRight', 4, /основная ветвь передала ноль/],
    [336, /Выход: 8 × 0\.25 ≈ 2/, 'ArrowRight', 2, /доли \[1, 0\]/],
    [199, /Кэш соответствует источникам/, 'End', 1, /Старый кэш уже даёт неверный ответ/],
    [338, /Первый теперь читает 6/, 'End', 1, /Первый теперь читает 4.*перпендикулярны/s],
    [200, /Сумма: 1\.0835/, 'Home', 1, /Выбраны ID \[2, 1\]/],
    [295, /пересылок: 4/, 'End', 1, /пересылок: 8/],
    [201, /Выход: \[2\.4142, 0, 0, 2\.4142\]/, 'End', 1, /Выход: \[2\.1301, 1\.7985, 0\.2949, 2\.0509\]/],
    [202, /Изменился только B/, 'End', 1, /Выход: \[2, 2\.5, 2\.75, 5\]/],
    [203, /Коды: \[1, 127\].*2\.00000/s, 'ArrowRight', 1, /Коды: \[0, 127\].*0\.00000/s],
    [279, /MSE выхода: \[1\.6, 0\.45\]/, 'End', 1, /MSE выхода: \[2\.56, 0\.81\]/],
    [347, /Индекс 7 кодирует ноль/, 'End', 1, /Разность: 0\.040000/],
    [346, /Выход: 7\./, 'End', 1, /Выход: 15.*ошибка выросла/s],
    [348, /Три сигнала: \[0\.6, 0\.8, 0\]/, 'End', 1, /Три сигнала: \[0, 0, 1\].*направления: 1/s],
    [349, /Б: Рим, скобки.*Тем: 2/s, 'ArrowRight', 1, /Остался только Рим/],
    [350, /softmax: 0\.7311/, 'End', 1, /softmax: 0\.0474/],
    [351, /Разность вероятностей: 0\.86281/, 'End', 1, /Разность вероятностей: 0\.00247/],
    [312, /Общий MAE: 0\.75/, 'Home', 1, /На положительных: нет примеров/],
    [352, /MSE: 0\.125/, 'ArrowLeft', 4, /MSE: 0\.025/],
    [353, /первая больше.*1\.805/s, 'ArrowRight', 1, /первая не больше.*При равенстве/s],
    [265, /3\.535534.*Предел общей длины превышен/, 'End', 1, /Оба способа оставляют/],
    [266, /1\.86\./, 'ArrowLeft', 15, /1\.96\..*Данные не дают поправки/s],
    [267, /Удалённых: 0/, 'End', 1, /Удалённых: 4/],
    [268, /Нулей на выходе: 2/, 'Home', 1, /Нулей на выходе: 4.*32 байта/s],
    [269, /Сдвигаем указатель списка «кот»/, 'End', 1, /Уже совпали: \[1, 3\]/],
    [270, /Пара скрыта/, 'End', 1, /Пара видна.*Повторное добавление/s],
    [271, /квадрат расстояния 3\.61.*квадрат расстояния 0\.04/s, 'ArrowRight', 1, /Ничья.*точка 3,.*точка 5\.1,.*Пропуск/s],
    [272, /Ответ: точка 4/, 'ArrowRight', 1, /Лучшие ID: \[1, 2\].*Ответ: точка 5/s],
    [273, /Первые три ID: \[2, 1, 0\]/, 'Home', 1, /Первые три ID: \[0, 1, 2\]/],
    [315, /четверть в обоих/, 'Home', 1, /Вес: 0\.7.*Вес обеих копий: 0\.6/s],
    [316, /15 \+ 24 \+ 2 = 41/, 'End', 1, /10 \+ 6 \+ 6 = 22/],
    [317, /6\/8 = 75%/, 'End', 1, /12\/24 = 50%/],
    [345, /Скрыто: 3 мс/, 'ArrowRight', 2, /Скрыто: 1 мс.*ещё 2 мс/],
    [330, /Пик\. Для косинуса/, 'ArrowRight', 1, /Скорость обучения: 0\.08828427/],
    [293, /Скорость обучения: 0\.06\./, 'End', 1, /Достигнут минимум.*Скорость обучения: 0\.02\./s],
    [327, /тянет среднее вниз/, 'End', 1, /тянет среднее вверх.*= 0\.5/s],
    [150, /Служебных End: 1/, 'End', 1, /Служебных End: 4/],
    [183, /Нулевые значения отняли/, 'Home', 1, /оба расчёта совпали/],
    [186, /второго кандидата/, 'ArrowLeft', 1, /Доли: \[0.5, 0.5\]/],
    [204, /Ответ программы: Cargo/, 'End', 1, /нет ответа.*пропустило подтверждение/s],
    [205, /Осталось: 10\./, 'End', 1, /Взяли фрагментов: 3.*Все три фрагмента/s],
    [206, /1 из 1/, 'ArrowRight', 1, /1 из 2.*сравнения скорости нет/s],
    [207, /7 дней/, 'ArrowRight', 1, /Остался только общий срок/],
    [209, /Вклады погасили/, 'ArrowLeft', 1, /сильнее шум/],
    [210, /MSE: 0\.1600.*0\.3364/s, 'Home', 1, /MSE: 0\.2500.*оба правила совпадают/s],
    [211, /Ошибка сигнала: -0\.1500/, 'Home', 1, /Делить на 0 нельзя/],
    [299, /Только края: пропустили/, 'Home', 1, /Только края: нашли/],
    [212, /Остаток: 8 × 0\.5³ = 1/, 'End', 1, /память не уменьшается/],
    [213, /Итог: 1\.8/, 'End', 1, /Итог: 0\..*стирает и единицу, и двойку/s],
    [214, /Со сбросом: .* = 0/, 'End', 1, /Со сбросом: .* = 4/],
    [215, /Переходов: 2/, 'Home', 1, /Первый ход влево/],
    [216, /кандидат -1, итог 0/, 'End', 1, /кандидат 5, итог 4/],
    [217, /Разница: 0\.02/, 'Home', 1, /оба пути дают одинаковую сумму/],
    [218, /Ничья/, 'ArrowRight', 1, /Оба правила выбирают одно направление/],
    [219, /900 \+ 44 = 944/, 'End', 1, /0 \+ 522 = 522/],
    [220, /0\.0344.*0\.3600/s, 'End', 1, /0\.7379.*Потребовалось шесть проходов/s],
    [221, /Размах: 2 → 4/, 'Home', 1, /Сдвиг среднего: 0.*Размах: 2 → 0/s],
    [222, /B: 6\/10/, 'ArrowLeft', 2, /В каждой группе произошло ровно восемь/],
    [223, /9\/10 ≈ 90\.00%/, 'End', 1, /99\/100 ≈ 99\.00%/],
    [224, /Замена: 19\/20/, 'End', 1, /Замена: 199\/200.*Добавление: 200\/201/s],
    [225, /6\/8.*0\.0000/s, 'End', 1, /6\/8.*0\.3250/s],
    [226, /Оба ответа совпали/, 'ArrowLeft', 1, /видим только смещение/],
    [232, /Пришли строки: \[3, 4, 1, 2\]/, 'End', 1, /Весь набор в одном пакете/],
    [234, /Медиана: 3 мс/, 'End', 1, /Медиана: 4 мс.*Среднее: 102\.6 мс/s],
    [236, /Счётчики совпали/, 'ArrowLeft', 6, /Доля слева изменилась на -0\.25/],
    [238, /p95 = 40 нс, максимум 800 нс/, 'ArrowRight', 1, /p95 = 800 нс, максимум 800 нс/],
    [239, /во втором: \[4\]/, 'ArrowRight', 2, /Одиночное превышение/],
    [240, /Предупреждений: 0/, 'End', 1, /PSI = 9\.2103.*Предупреждений: 3/s],
    [241, /Выбор: прямая.*на тесте: 0/s, 'ArrowLeft', 4, /Ничья.*Выбор: среднее.*на тесте: 12/s],
    [274, /0\.6225/, 'End', 1, /В обоих случаях вероятность падает/],
    [254, /A = \+1: 1\.2 — плато/, 'Home', 1, /A = −1: -0\.8 — плато/],
    [306, /Веса: \[1\.6, 0\.4\]/, 'Home', 1, /Нет наблюдений первого действия/],
    [340, /Наоборот: \[1, 0\.75\]/, 'Home', 1, /Наоборот: \[2, 1\.5\]/],
    [243, /Выбран А/, 'Home', 1, /до А: 6, до Б: 4.*Выбран Б/s],
    [244, /логарифм ≈ 2\.302585/, 'End', 1, /получаем 0\..*Нулевая потеря здесь ошибочна/s],
    [245, /Всего параметров: 101770/, 'ArrowRight', 1, /Всего параметров: 102565/],
    [246, /Ничья.*правая верхняя/s, 'ArrowRight', 1, /с нуля: 3.*правая нижняя/s],
    [247, /1728 весов/, 'ArrowRight', 1, /1792 весов/],
    [248, /Ширина после дополнения: 32/, 'ArrowRight', 1, /Ширина после дополнения: 64.*3968/s],
    [249, /Центры совпали/, 'End', 1, /1 − 6 = -5.*Центры различаются/s],
    [251, /ранг 258 уступает/, 'End', 1, /banana\. ID: \[259\].*an применили дважды/s],
    [252, /Лучший путь: ▁ab.*5 → 0/, 'End', 1, /0\.01936.*5 → 4 → 3 → 0/s],
    [289, /8 − 5 = 3/, 'ArrowLeft', 3, /5 − 5 = 0.*вернуться к индексу 0/s],
    [281, /Маска: \[0, 1, 1\]/, 'End', 1, /Активных целей 5 \+ 1 = 6/],
    [290, /3\/4 ≈ 75\.0%/, 'End', 1, /22\/23.*пар: 2/s],
    [303, /0\.6225.*0\.5744/s, 'Home', 1, /0\.5000.*0\.5000/s],
    [302, /Оба шага обоснованы/, 'ArrowRight', 1, /получится 10.*две ошибки/s],
    [305, /Ожидаем из десяти: 7\.06/, 'Home', 1, /5\.00.*0\.10%/s],
    [283, /4\.248354e-18/, 'Home', 1, /бесконечность.*1\.000000e\+3/s],
    [288, /разрыв 0\.87754/, 'Home', 1, /разрыв 0\.50000/],
    [284, /0\.77353/, 'End', 1, /ниже ожидания/],
    [307, /0\.1308.*0\.1438/s, 'End', 1, /0\.6931.*бесконечность/s],
    [285, /0\.7827/, 'ArrowRight', 25, /При равных моделях/],
    [326, /0\.5333/, 'ArrowRight', 1, /Остаток: 2.*Шанс неизвестен/s],
    [354, /Передали 5: нет/, 'ArrowLeft', 1, /Передали 5: да/],
    [355, /Пропущены: 1/, 'ArrowLeft', 2, /Пропущены: 2/],
    [357, /Оба ответа равны 9/, 'ArrowLeft', 1, /Разница: -1/],
    [358, /замечено: 5\/10/, 'End', 1, /замечено: 0\/10.*По шагам: 10\/10/s],
    [363, /Б, А, ничья/, 'End', 1, /Б, Б, Б/],
    [364, /Повторил ошибку пользователя: да/, 'ArrowRight', 1, /Ответ неверен, но отличается/],
    [361, /35 мс/, 'ArrowLeft', 5, /Время одинаковое/],
    [255, /Видимые ID: \[11, 12, 13\]/, 'End', 1, /Видимые ID: \[12, 13, 14\]/],
    [331, /адрес 5, значение 20/, 'ArrowRight', 1, /адрес 0, значение 30.*адрес 2, значение 80/s],
    [333, /Место 2: БББВВ/, 'Home', 1, /А и В закончили одновременно/],
    [334, /70 мс.*TPOT: 40/s, 'End', 1, /= 0 мс.*TPOT: 40/s],
    [319, /За весь период: 2\.5/, 'End', 1, /Простой: 2000.*За занятое время: 2\.5/s],
    [256, /Второй запрос: 0\.5/, 'Home', 1, /Второй запрос: 0\./],
    [296, /Вход: \[1, 2, 3, 1\]/, 'ArrowRight', 8, /Вход: \[3, 2, 1, 1\].*Значение: \[2, 6, 2\]/s],
    [339, /Экономия: 9/, 'Home', 1, /Экономия: -3/],
    [257, /После: \[4, 7, 6\]/, 'Home', 1, /После: \[4, 7, 0\]/],
    [335, /Выбраны ID \[2, 1\]/, 'Home', 1, /Выбраны ID \[0, 1\]/],
    [258, /Режим: Reindex/, 'End', 1, /Режим: Reuse.*адресов: 36/s],
    [259, /Размах: 1\./, 'Home', 1, /Размах: 4\./],
    [260, /Для \[9, 7\]: -0\.5/, 'End', 1, /Для \[9, 7\]: -0\.9525741/],
    [261, /экспертом: 5\.5/, 'End', 1, /экспертом: 2\.5/],
    [294, /Хранение: 180/, 'Home', 1, /Хранение: 120/],
    [323, /Штраф: 1\.15/, 'Home', 1, /Штраф: 1\./],
    [344, /По ID: \[4, 8\]/, 'ArrowLeft', 2, /Одинаковые входы/],
    [262, /Позиция 2, канал 1/, 'End', 1, /Позиция 2, канал 9/],
    [342, /яркость растёт/, 'Home', 1, /Обзор: \[2, 5\].*яркость падает/s],
    [297, /потеря: 0\.35/, 'ArrowLeft', 10, /потеря: 0\.32.*Совпали/s],
    [264, /Видно записей: 2.*адреса из 24/s, 'Home', 1, /Видно записей: 0.*Видно записей: 1/s],
    [314, /чётный номер 0.*вниз/, 'ArrowRight', 2, /чётный номер 2.*вверх/],
  ]) {
    await p.goto(url + `#${id}/guide/0/0`)
    const exercise = p.locator(`[data-predict="${id}"]`)
    await exercise.locator('[data-guess]').first().click()
    if (await exercise.locator('[data-reveal]').count()) await exercise.locator('[data-reveal]').click()
    const live = exercise.locator('.pr-live')
    assert.match(await live.innerText(), initial)
    if (id === 90) {
      assert.deepEqual(await live.locator('tbody tr td:last-child').allTextContents(), ['216', '69', '32.25', '23.0625'])
    }
    if (id === 113) {
      assert.match(await exercise.innerText(), /Как читать числа/)
      const table = exercise.locator('.pr-comparison')
      assert.ok(await table.evaluate(el => el.parentElement.matches('.table-scroll') &&
        getComputedStyle(el.parentElement).overflowX === 'auto' &&
        el.parentElement.offsetWidth <= el.closest('[data-predict]').clientWidth &&
        [...el.querySelectorAll('.pr-value')].every(number => number.getClientRects().length === 1)))
    }
    const slider = exercise.getByRole('slider')
    for (let step = 0; step < presses; step++) await slider.press(key)
    assert.match(await live.innerText(), changed)
    if (id === 137) {
      assert.equal(await live.locator('.in-window strong').count(), 9)
      await slider.press('End')
      assert.equal(await live.locator('.in-window').count(), 9)
      assert.equal(await live.locator('.in-window strong').innerText(), '19')
    }
  }
  for (const [id, cases] of [
    [227, [['model_v1', /Осталось строк: 0/], ['model_v2', /Неизвестный формат/], ['', /Нет версии/]]],
    [229, [
      ['model_v1\n2\n1', /Прогноз для 3: 7/],
      ['model_v2\n2\n1\n', /нет метаданных/],
      ['model_v2\n2\n1\nописание с пробелами', /описание с пробелами.*Прогноз для 3: 7/s],
      ['model_v1\n2\n1\nописание', /лишнее поле/],
      ['model_v1\nNaN\n1', /неконечный параметр/],
    ]],
    [231, [['feature\n', /Прогнозов: 0/], ['feature\n0', /prediction\n1/], ['feature\n1\n\n3', /Строка 3/], ['id\n2', /Строка 1/]]],
    [233, [['NaN', /разбор f64 удался.*таблица отклонена/s], ['oops', /не число.*продолжает читать/s]]],
    [237, [['???', /Точность неизвестна/], ['1?1', /2\/2.*от 2 до 3/s], ['101', /2\/3 ≈ 66\.7%/]]],
    [287, [['ААБ', /Доля Б после А: 1\/2/], ['АВ', /Доля Б после А: 0\/1/], ['БА', /не определена/]]],
    [292, [['СНЕГ, идёт!', /После: 2\/2/], ['котспит', /После: 2\/3/], ['Кот спит!', /После: 1\/2/]]],
    [280, [['000', /Нет активных/], ['011', /0\.693 → 0\.576/], ['111', /Первая цель труднее/]]],
    [282, [['0001', /0, 0, 0, 0\.5/], ['0101', /0, 0\.25, 0, 0\.25/], ['0000', /Нет активных/]]],
    [325, [['ответ', /служебный маркер/], ['да нет', /1, 2, 8, 9, 3, 4/], ['привет', /1, 2, 7, 3, 4/]]],
    [310, [['синий B, синий С', /Ответ: B/], ['синий С, синий B', /Ответ: С/], ['красный R', /Ответ: \?/]]],
    [356, [['001 110 101', /Ученик: 3\/3/], ['001 010 101', /Ученик: 2\/3/], ['111 000 000', /Ученик: 0\/3/]]],
    [286, [['+09', /Награда: 1/], ['9.0', /Награда: 0/], [' 9 ', /0\.5622/]]],
    [309, [['19', /Ложная награда: да/], ['09', /Ложная награда: нет/]]],
    [304, [['9 09 9', /Принято: 3.*0\.1667/s], ['8 7 10', /Пропускаем шаг/]]],
    [308, [['0000', /Различий нет/], ['1000', /1\.7321, -0\.5774/], ['1111', /Различий нет/]]],
    [362, [['1110', /Ложные допуски: 1\/2/], ['0010', /Ложные отказы: 1\/2/]]],
    [366, [['ДДН', /Д: выкл → Д: выкл → Н: вкл/], ['НДД', /Н: вкл → Д: вкл → Д: вкл/]]],
    [332, [['123456', /Суффикс: 56/], ['12385', /Суффикс: 385/], ['12', /Суффикс: пустой/]]],
    [318, [['0011', /Длины: \[4, 0\]/], ['0022', /Длины: \[2, 2\]/]]],
    [263, [['185', /Публикуем: 3\./], ['345', /Публикуем: 38\./], ['385', /Публикуем: 3856\./]]],
    [192, [['2', /\[1, 1, 1\] → ID 0.*Ничья/s], ['01', /0\.5344, 1\.6284, 1\.0814.*\[0, 1, 1, 1, 1\]/s], ['03', /из словаря/]]],
    [242, [['нейросетевая сеть', /при нуле: отказ.*словарём и отказом: ml/s], ['и', /при нуле: code/], ['сбой сборщика', /словарём и отказом: отказ/]]],
    [359, [['АБВА', /Ошибок: 1/], ['АБВ-', /3\/3 ≈ 100\.0%/], ['----', /не определена/]]],
    [365, [['1111', /допустимых: 2\/2/], ['0000', /обязательных отказов: 2\/2/], ['0011', /Обе проверки пройдены/]]],
    [147, [['кот 🐈', /Байтов UTF-8: 11.*U\+1F408.*240 159 144 136/s], ['е\u0308', /char: 2.*NFC изменит/s]]],
    [148, [['bab', /Ничья.*b\[ab\]/s], ['aaa', /Частота: 2.*Замен: 1/s], ['я', /буквы a…z/]]],
    [149, [['кот 🐈 спит', /267, 32, 240, 159, 144, 136, 266/], ['\uFEFFкот', /восстановлена точно/]]],
    [151, [['кот спит', /Токенов BPE: 1\./], ['🐈 спит', /Токенов BPE: 5\./], ['кот играет', /Токенов BPE: 11\./]]],
    [161, [['пёс ест', /1\/6.*Perplexity ≈ 4\.160/s], ['пёс играет', /вне словаря/], ['пёс ест', /4\.160/]]],
    [208, [
      ['Как проверяют модель на данных?', /3 из 3.*ml\.md/s],
      ['Как проверяют модель на данных зимой?', /3 из 4.*Не хватает: зимой/s],
      ['Модель не проверяют на данных?', /3 из 3.*не доказывает отрицание/s],
      ['На чём?', /не осталось слов/],
    ]],
    [162, [['cargo', /\[2, 1\].*\[guide, notes\]/], ['car', /Список документов: \[\]/], ['Cargo', /Список документов: \[\]/]]],
    [166, [
      ['модель данные cargo матрица числа строки', /math \(0\.707\) → ml \(0\.471\) → rust \(0\.236\).*У rust есть совпадение/s],
      ['пирог', /косинус не определён/],
      ['матрица модель', /ml \(0\.408\) → math \(0\.408\)/],
      ['cargo cargo память', /rust \(0\.775\)/],
    ]],
  ]) {
    await p.goto(url + `#${id}/guide/0/0`)
    const exercise = p.locator(`[data-predict="${id}"]`)
    await exercise.locator('[data-guess]').first().click()
    if (await exercise.locator('[data-reveal]').count()) await exercise.locator('[data-reveal]').click()
    const live = exercise.locator('.pr-live')
    for (const [text, expected] of cases) {
      await exercise.getByRole('textbox').fill(text)
      assert.match(await live.innerText(), expected)
      assert.ok(await live.evaluate(el => el.scrollWidth <= el.clientWidth))
    }
  }
  await p.setViewportSize(viewport)
  await p.goto(url + '#146/guide/0/0')
  const historyExercise = p.locator('[data-predict="146"]')
  await historyExercise.locator('[data-guess]').first().click()
  if (await historyExercise.locator('[data-reveal]').count()) await historyExercise.locator('[data-reveal]').click()
  const historyField = historyExercise.getByRole('textbox')
  for (const [bits, expected] of [
    ['1011', ['0.5759', '0.6262', '0.6471', '0.6471']],
    ['00 1011', ['0.5759', '0.6262', '0.6471', '0.6471']],
    ['0000', Array(4).fill('0.3803')],
  ]) {
    await historyField.fill(bits)
    assert.deepEqual(await historyExercise.locator('.pr-live tbody td:nth-child(3)').allTextContents(), expected)
  }
  await historyField.fill('10x1')
  assert.match(await historyExercise.locator('.pr-live').innerText(), /только 0 и 1/)
  for (const id of [230, 235]) {
    await p.goto(url + `#${id}/guide/0/0`)
    const exercise = p.locator(`[data-predict="${id}"]`)
    await exercise.getByRole('button', { name: 'Изменится', exact: true }).click()
    const field = exercise.getByRole('textbox')
    for (const [value, expected] of [
      ['oops', /не удалось прочитать/],
      ['NaN', /is_finite/],
      ['1e308', /переполнение/],
      ['2', id === 230 ? /Прогноз: 7/ : /prediction\n3\n5/],
    ]) {
      await field.fill(value)
      assert.match(await exercise.locator('.pr-live').innerText(), expected)
    }
  }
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
  const answer = transfer.locator('.ws-number input')
  await answer.fill('−6')
  await answer.press('Enter')
  assert.match(await transfer.locator('.ws-number [role=status]').innerText(), /числитель/)
  await answer.fill('-1')
  await answer.press('Enter')
  assert.match(await transfer.locator('.ws-number [role=status]').innerText(), /^Верно/)
  await transfer.getByRole('button', { name: 'Сверить объяснение' }).click()
  assert.match(await transfer.locator(':scope > [role=status]').innerText(), /перпендикулярен/)
  const project = p.locator('[data-project="13"]')
  await project.locator('[data-do=start]').click()
  await project.locator('input').fill('24')
  await project.locator('input').press('Enter')
  assert.match(await project.innerText(), /первая цена относится к груше/)
  assert.equal(await project.locator('h4').count(), 0)
  await project.locator('input').fill('21')
  assert.equal(await project.locator('[role=status]').innerText(), '')
  await project.locator('input').press('Enter')
  await project.locator('[data-do=alternative]').click()
  assert.match(await project.innerText(), /Пересмотри решение/)
  await project.locator('[data-do=action]').click()
  assert.match(await project.innerText(), /Решение принято/)
  await project.locator('[data-do=reset]').click()
  assert.equal(await project.locator('input').inputValue(), '')
  await project.locator('input').fill('24')
  await project.locator('[data-do=explain]').click()
  assert.equal(await project.locator('input').inputValue(), '21')
  assert.equal(await project.locator('input').isEditable(), false)
  await project.locator('[data-do=reset]').click()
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
        for (const win of f.querySelectorAll('.at-cell,.atlas,.at-map,.at-pane')) {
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
        const videos = document.querySelectorAll('.lesson-videos figcaption a')
        if (document.querySelector('.lesson-videos iframe')) throw Error('premature video request ' + id)
        if (!keys?.length || keys.length > 3 || new Set(keys).size !== keys.length || videos.length !== keys.length)
          throw Error('video count ' + id)
        videos.forEach((video, index) => {
          const key = keys[index]
          if (
            !/^[\w-]{11}$/.test(key) ||
            video.href !== 'https://www.youtube.com/watch?v=' + key ||
            video.textContent !== videoCatalog[key][0] ||
            !video.parentElement.textContent.includes(videoCatalog[key][2]) ||
            !video.offsetHeight ||
            video.parentElement.scrollWidth > video.parentElement.clientWidth + 1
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
    await checkClipping(p)
    await checkVideoPlayer(p)
    await checkBookmarks(p)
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
          const header = app.querySelector('.trace thead th:last-child').textContent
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
      const block = source.split('<div class="history">')[1]?.split(/<footer>|<nav>/)[0] || ''
      const found = [
        ...new Set([...block.matchAll(/href="([^"]+\/visual\.html)"/g)].map((m) => new URL(m[1], page).href)),
      ]
      for (const path of found) assert.ok(pageURLs.has(path), path)
      linksChecked += found.length
      return found.sort()
    }
    const original = (n) => legacy.find(([page]) => page.includes('/l' + String(n).padStart(3, '0') + '-'))[0]
    await p.goto(original(16) + '#16/figure/0/v10.5')
    const changes = p.locator('.viz-legacy table.course-table.pl-changes')
    await changes.waitFor()
    assert.deepEqual(await changes.locator('.pl-mark > *').allTextContents(), ['→ 10.5', '1', '1', '1'])
    assert.deepEqual(await changes.locator('tr').filter({ has: p.getByText('3', { exact: true }) }).locator('td').allTextContents(), ['0', '0', '0'])
    await p.locator('.viz-slide input').press('ArrowRight')
    assert.equal(await changes.locator('.pl-mark th').textContent(), '→ 10.6')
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
          !example.querySelector('[data-transfer] button[aria-expanded]') ||
          !example.querySelector('[data-number] input') ||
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
    assert.equal(await matrix.locator('[data-point][tabindex="0"]').count(), 1)
    await matrix.locator('[data-point="0,2"]').focus()
    await p.keyboard.press('ArrowUp')
    for (let j = 0; j < 3; j++) await p.keyboard.press('ArrowRight')
    assert.ok(p.url().endsWith('/pair/0,5'))
    assert.equal(await p.evaluate(() => document.activeElement.dataset.point), '0,5')
    assert.match(await matrix.innerText(), /x и Y5 · r −1/)
    await p.reload()
    assert.equal(await matrix.getAttribute('data-pair'), '0,5')
    await p.locator('.lesson-jumps select').selectOption('correlation')
    await p.locator('.save-place').click()
    await p.goto(url)
    await p.locator('.resume-lesson a').click()
    await matrix.locator('[data-point="0,5"][aria-pressed=true]').waitFor()
    await p.goto(url)
    await p.getByRole('button', { name: 'Убрать закладку' }).click()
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
              const number = root.querySelector(`[data-number="${i}"]`)
              const task = practice.get(i)
              const field = number.querySelector('input')
              const status = number.querySelector('[role=status]')
              field.value = String(task.trap)
              number.querySelector('[data-do=check]').click()
              if (!status.textContent.includes(task.diagnosis)) throw Error('diagnosis ' + i)
              field.value = String(task.answer).replace('.', ',') + (task.percent ? '%' : '')
              field.dispatchEvent(new Event('input', { bubbles: true }))
              if (status.textContent) throw Error('stale feedback ' + i)
              field.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))
              if (status.textContent !== 'Верно. ' + task.calculation) throw Error('practice ' + i)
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
            if (s === end(i)) {
              const { quiz, recall } = course[i]
              if (quiz) {
                const review = app.querySelector('.review .quiz')
                const status = review.querySelector('[role=status]')
                const hint = review.querySelector('.hint')
                if (hint.offsetHeight) throw Error('early hint ' + h)
                for (const [j, choice] of review.querySelectorAll('[data-right]').entries()) {
                  if (j === quiz[4]) continue
                  choice.click()
                  const { criteria, feedback } = course[i]
                  const expected = criteria ? num(criteria[j]) : feedback[j]
                  if (!status.textContent.includes(expected) || !hint.offsetHeight)
                    throw Error('review feedback ' + h)
                }
                review.querySelector('[data-right=true]').click()
                if (!status.textContent.startsWith('Верно.') || hint.offsetHeight)
                  throw Error('review retry ' + h)
              }
              const solutions = [
                ['.transfer', checkpoints[i]?.[4]],
                ['.review', quiz ? quiz[1 + quiz[4]] : recall?.[1]],
              ]
              for (const [selector, expected] of solutions) {
                if (!expected) continue
                const button = app.querySelector(selector + ' [data-review-answer]')
                const output = button.nextElementSibling
                if (output.textContent || button.dataset.reviewAnswer !== expected)
                  throw Error('premature or incorrect answer ' + h)
                button.click()
                if (!output.textContent.trim() || button.getAttribute('aria-expanded') !== 'true')
                  throw Error('missing answer ' + h)
                button.click()
                if (output.textContent) throw Error('answer still visible ' + h)
              }
            }
            if (s === end(i) && checkpoints[i]) {
              const task = app.querySelector('.transfer')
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
            if (i < 900 && (k === 1 || k === 2)) {
              const { base, changed, correct, direct, options } = prediction.trial(i, k)
              if (direct ? options[correct] !== String(changed.at(-1)) : (val(base.at(-1)) === val(changed.at(-1))) !== (correct === 1))
                throw Error('prediction and comparison disagree after rounding ' + h)
              if (!q.querySelector('[data-right=true]').dataset.feedback.includes(course[i].forecast[k - 1]))
                throw Error('missing explanation ' + h)
            }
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
    else if (fs.existsSync(__dirname + '/coverage.jsonl')) {
      const saved = fs.readFileSync(__dirname + '/coverage.jsonl', 'utf8').split('\n')
      const current = report.split('\n')
      assert.equal(saved.length, current.length, 'Изменилось число строк coverage.jsonl')
      current.forEach((row, line) => assert.equal(row, saved[line],
        `coverage.jsonl:${line + 1} — проверь изменение и обнови отчёт через browser.cjs --report`))
    }
  } finally {
    await b.close()
  }
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
