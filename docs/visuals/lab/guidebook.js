// Shared by the continuous reader and the generated per-lesson pages.
const guidebook = (() => {
  const { esc, fmt, span, table, axes, layout, pair, panel, bars } = plates
  const citation = (k) =>
    `<a href="${esc(readings.get(k).url)}" target="_blank" rel="noopener noreferrer">${esc(readings.get(k).title)}&nbsp;↗</a>`

  // Actual encode_ordinary / decode_bytes output of l251, tiktoken-rs 0.12.1.
  // Some individual tokens are only a prefix or a suffix of a UTF-8 character.
  const encoding = [
    ['banana', [[88847, 'banana']]],
    [' banana', [[44196, ' banana']]],
    [
      'Привет, мир!',
      [
        [54745, 'Пр'],
        [28089, 'ив'],
        [8341, 'ет'],
        [11, ','],
        [11562, ' м'],
        [78746, 'ир'],
        [0, '!'],
      ],
    ],
    [
      '🦀',
      [
        [9468, [240, 159]],
        [99, [166]],
        [222, [128]],
      ],
    ],
    [
      'hello  world',
      [
        [15339, 'hello'],
        [220, ' '],
        [1917, ' world'],
      ],
    ],
  ]
  function tokenExhibit() {
    const visible = (s) => esc(s).replaceAll(' ', '␣')
    return `<section class="gb gb-tokens"><h3>Как изменится ID, если добавить пробел?</h3>
    <p>В учебном словаре у banana номер 259. Вот пять строк из запуска урока 251 с другим словарём, <code>cl100k_base</code> из tiktoken-rs 0.12.1. Знак ␣ показывает один пробел. Сверху в каждой ячейке фрагмент или байты, снизу его ID.</p>
    ${encoding.map(([s, tokens]) => `<div class="gb-token-row"><b>${visible(s)}${s === '🦀' ? ' · краб U+1F980' : ''}</b><div>${tokens.map(([id, piece]) => `<span><code>${typeof piece === 'string' ? visible(piece) : piece.join(' ')}</code><small>ID ${id}</small></span>`).join('')}</div></div>`).join('')}
    <p>У «мир» пробел вошёл в один токен с «м». У двух пробелов перед world первый получил отдельный ID, второй вошёл в слово. У эмодзи краба в первом токене два байта, в следующих по одному. Сначала соединяем байты всех трёх токенов, затем читаем UTF-8.</p></section>`
  }

  function intro(id) {
    const n = studyNotes.get(id)
    if (!n) return ''
    return `<section class="gb" data-intro="${id}"><p class="gb-lead">${esc(n.purpose)}</p></section>`
  }
  function recap(id) {
    const n = studyNotes.get(id)
    if (!n) return ''
    return `<section class="gb gb-recap"><h3>Коротко о главном</h3>
    <div class="gb-demo" role="list" aria-label="Учебный пример для ручного счёта">${n.trace
      .split(' → ')
      .map((s, k) => `<div role="listitem"><span>${k + 1}</span>${esc(s)}</div>`)
      .join('')}</div>
    <p>${esc(n.lesson)}</p></section>`
  }
  function model(id) {
    return recap(id) + (id === 251 ? tokenExhibit() : '') + atlas.render(id)
  }
  function references(id, prefix = '') {
    const n = studyNotes.get(id)
    if (!n) return ''
    return `<section class="gb-reading" data-biblio="${id}"><a href="${esc(prefix)}library.html#lesson-${id}">Источники к уроку ${String(id).padStart(3, '0')}</a><div>${n.refs.map(citation).join('')}</div></section>`
  }
  function mix(h, c, p) {
    const old = (1 - p) * h,
      write = p * c
    return { old, write, next: old + write }
  }
  function gru(h, x, q, overrideReset) {
    const logistic = (a) => 1 / (1 + Math.exp(-a))
    const r = overrideReset ?? logistic(x),
      arg = x + r * h,
      c = Math.tanh(arg)
    const p = logistic(q)
    return { r, arg, c, p, ...mix(h, c, p) }
  }
  function city(p, control) {
    const words = ['Париж', 'В пятницу', 'Лион']
    let state = 0
    const rows = [0.8, 0, -0.8].map((c, i) => {
      const share = i === 1 ? p : 0.9
      state = mix(state, c, share).next
      return [words[i], c, share, state]
    })
    return (
      `<h3>Зачем менять долю записи от слова к слову?</h3>
   <p>Вернёмся к билету. Пусть положительный знак означает Париж, отрицательный — Лион. Для двух названий вручную зададим кандидаты +0,8 и −0,8 и долю записи 0,9. Для даты кандидат нулевой. Начинаем с пустой памяти h = 0.</p>` +
      control +
      pair(
        panel(
          'Здесь q влияет только на дату',
          table(['Ввод', 'Кандидат', 'Доля p', 'Память'], rows, { marked: 1 }),
        ),
        panel(
          'Какая подсказка осталась?',
          bars(
            words,
            rows.map((r) => r[3]),
            { focus: 1, limit: 0.8, show: (v) => fmt(v, 4) },
          ),
        ),
      ) +
      `<p>После «Париж» получаем 0,9 × 0,8 = 0,72. На дате останется 0,72 × (1 − ${fmt(p, 4)}) → ${fmt(rows[1][3], 4)}. Уточнение «Лион» оставит десятую часть остатка и добавит −0,72. Итог ${fmt(state, 4)}.</p>
   <p>Это опыт только со смешиванием. У обучаемой GRU нет готового справочника городов. Для каждой координаты сеть вычисляет сигнал записи из нового входа и предыдущего состояния. Например, при одномерном входе это может быть q = w₁x + w₂h + b. Обучение подбирает веса w₁, w₂ и смещение b по ошибкам на последовательностях.</p>`
    )
  }
  function memory([q, x, h]) {
    const { r, arg, c, p, old, write, next } = gru(h, x, q)
    const trials = [...new Set([-5, 0, 5, q])].sort((a, b) => a - b)
    const candidate = trials.map((t) => gru(h, x, t))
    const resets = [0, r, 1].map((gate) => gru(h, x, q, gate))
    const xs = span(-5, 5, 100).map((x) => +x.toFixed(1))
    const slider = (slot, title, v, min, max) =>
      `<label class="at-range">${title}<input type="range" min="${min}" max="${max}" step="0.1" value="${v}" data-at="${slot}" aria-label="${title}"><output>${fmt(v)}</output></label>`
    const cell = (title, text) => `<div class="gb-cell"><b>${title}</b>${text}</div>`
    const f = (v) => fmt(v, 4)
    const t = Array.from({ length: 11 }, (_, i) => i)
    return layout(
      `<p>Разберём <code>gru_step</code> из Rust на одной координате. В памяти h уже есть число. По новому входу x подготовим замену c, её называют кандидатом (candidate). Сигнал q задаст долю записи p. Передвинь q от −5 до 5. Изменится ли сам кандидат?</p>` +
        pair(
          panel(
            'Параметры одного шага',
            slider(0, 'Сигнал записи q', q, -5, 5) +
              slider(1, 'Вход x', x, -1, 1) +
              slider(2, 'Память h', h, -1, 1),
          ),
          panel(
            'Что останется в памяти?',
            axes(xs, [{ values: xs.map((t) => gru(h, x, t).next) }], {
              x: 'сигнал записи q',
              y: 'новое состояние',
              join: true,
              dots: false,
              selected: [q],
              guides: true,
              limits: [-1, 1],
            }),
          ),
        ) +
        `<div class="gb-paths">${cell('1 · Подготовить кандидата', `<p>Сброс r = σ(x) → ${f(r)}. В расчёт кандидата входит r × h → ${f(r * h)}.</p><code>x + r × h → ${f(arg)}<br>c = tanh(${f(arg)}) → ${f(c)}</code>`)}
    ${cell('2 · Распределить вес', `<p>Сигмоида σ(q) = 1 / (1 + exp(−q)) сжимает оценку в долю от 0 до 1.</p><code>новое p = σ(${f(q)}) → ${f(p)}<br>старое 1 − p → ${f(1 - p)}</code>`)}</div>` +
        pair(
          panel(
            '3 · Вклады с учётом знака',
            bars(['(1 − p) × h', 'p × c', 'Сумма'], [old, write, next], { focus: 2, limit: 1, show: f }),
          ),
          panel(
            '4 · Сравни режимы',
            table(
              ['q', 'Доля p', 'Старое × доля', 'Итог'],
              trials.map((t, j) => [t, candidate[j].p, candidate[j].old, candidate[j].next]),
              { marked: trials.indexOf(q) },
            ),
          ),
        ) +
        `<div class="pl-eq">h′ = (1 − p) × h + p × c<br>${f(old)} + (${f(write)}) → ${f(next)}</div>
    <p>Меняя q, мы меняем смесь при том же кандидате ${f(c)}. Вход x влияет сразу на два места внутри кандидата. Функция tanh ограничивает его интервалом от −1 до 1. Округление только при показе.</p>
    <p><b>Как читать формулу PyTorch.</b> Там z умножает старую память. Чтобы записать эту же смесь, положи z = 1 − p → ${f(1 - p)}. В полной GRU вход и память проходят через обучаемые матрицы и смещения. Здесь весам даны простые значения, а q вводится вручную.</p>
    <h3>Сброс стирает всю память?</h3>
    <p>Оставим x, h и q как есть. В средней строке сброс вычислен по правилу Rust. В двух других принудительно закроем и откроем путь от h к кандидату. Сравни, где впервые меняются числа.</p>` +
        pair(
          panel(
            'Внутри кандидата',
            table(
              ['Сброс r', 'r × h', 'c', 'Итог h′'],
              resets.map((v) => [v.r, v.r * h, v.c, v.next]),
              { marked: 1 },
            ),
          ),
          panel(
            'Прямой вклад старой памяти',
            bars(
              ['r = 0', 'Как в Rust', 'r = 1'],
              resets.map((v) => v.old),
              { focus: 1, limit: 1, show: f },
            ),
          ),
        ) +
        `<p>При r = 0 кандидат равен tanh(x) → ${f(resets[0].c)}. Прямой путь всё ещё даёт (1 − p) × h → ${f(old)}. Поэтому при смене темы одного сброса может быть мало. Чтобы заменить старую запись, нужна ещё большая доля p.</p>` +
        pair(
          panel(
            'Насколько долго сохранится след?',
            axes(
              t,
              [
                { values: t.map((j) => h * (1 - p) ** j), name: 'выбранная доля' },
                { values: t.map((j) => h * 0.5 ** j), name: 'доля ½' },
              ],
              { x: 'число шагов', y: 'оставшаяся память', join: true, ticks: [0, 2, 4, 6, 8, 10] },
            ),
          ),
          panel(
            'Отдельный опыт · кандидат равен нулю',
            table(
              ['Шаг', 'Множитель', 'След'],
              [0, 1, 2, 5, 10].map((j) => [j, (1 - p) ** j, h * (1 - p) ** j]),
            ) +
              `<p>Теперь принудительно обнуляем c. Каждый шаг умножает остаток на 1 − p. При q = 0 после трёх шагов останется ⅛. В реальной фразе доля меняется от слова к слову.</p>`,
          ),
        ) +
        city(p, slider(0, 'Сигнал записи даты q', q, -5, 5)) +
        `<p class="pl-note">Дальше снова задача из Rust с исходными числами. В упражнении «Эксперимент» кандидат специально зафиксирован на 0,2. Там x обозначает оценку записи q.</p>`,
    )
  }
  function causal([value, kind]) {
    const xs = [1, 2, 3, value],
      base = [1, 2, 3, 4],
      ix = [0, 1, 2, 3]
    const back = kind === 0 ? -1 : 1
    const filter = (a, i) => a[i] + 2 * (a[i + back] ?? 0)
    const out = ix.map((j) => filter(xs, j))
    return layout(
      `<p>Измени только последний вход. В какой позиции впервые изменится ответ? За границами массива берём ноль.</p>` +
        `<div class="at-choices">${['Читать прошлое', 'Ошибка · читать будущее'].map((t, j) => `<button type="button" class="at-key" data-at="1" data-choice="${j}" aria-pressed="${j === kind}">${t}</button>`).join('')}</div>
    <label class="at-range">Вход № 3<input type="range" min="0" max="40" step="1" value="${value}" data-at="0" aria-label="Вход № 3"><output>${value}</output></label>` +
        pair(
          panel(
            'Строка выхода × столбец входа',
            plates.heat(
              ix.map((i) => ix.map((j) => +(j === i) + 2 * (j === i + back))),
              { rows: ix, cols: ix, mark: (r, c) => c === 3, name: 'Коэффициенты фильтра' },
            ),
          ),
          panel(
            'Какая сумма изменилась?',
            table(
              ['t', 'Было', 'Теперь', 'Δ'],
              out.map((v, j) => [j, filter(base, j), v, v - filter(base, j)]),
              { highlight: (r, c) => c === 3 && out[r] !== filter(base, r) },
            ),
          ),
        ) +
        `<div class="pl-eq">y[2] = 3 + 2 × ${xs[2 + back]} = ${out[2]}</div><p>${kind ? 'В строке 2 появилась связь с четвёртым входом. При прогнозе x[3] это утечка ответа.' : 'Все ненулевые веса на диагонали или слева от неё. Выход y[2] можно выдать до получения x[3].'} В режиме Rust вес 1 относится к текущему входу, вес 2 к прошлому. Следующий график расширяет сигнал и меняет расстояние между чтениями.</p>`,
    )
  }
  const original = atlas.spec(142)
  atlas.studies.set(141, {
    title: 'GRU · два пути к следующему состоянию',
    defaults: [-5, -0.2, 0.8],
    draw: memory,
  })
  atlas.studies.set(142, {
    title: 'Проверяем причинность на четырёх отсчётах',
    defaults: [4, 0, ...original.defaults],
    draw: (s) =>
      causal(s) +
      `<h3>${original.title}</h3>` +
      original.draw(s.slice(2)).replace(/data-at="(\d+)"/g, (_, n) => `data-at="${Number(n) + 2}"`),
  })
  return { intro, recap, model, references, citation, gru, mix, encoding }
})()
