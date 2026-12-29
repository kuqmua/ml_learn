// The plots below share the actual selected scenario with its worked story.
const routePlots = (() => {
  const {
    many,
    fmt,
    span,
    bars,
    axes,
    table,
    panel,
    pair,
    layout,
    key,
    heat,
    units,
    eq,
    blue,
    teal,
    rust,
    gray,
    ink,
    grid,
    svg,
    box,
    line,
    label,
    circle,
  } = plates
  const idx = (n) => many(n, (k) => k)
  const views = new Map()
  const linked = (ids, f) => ids.forEach((i) => views.set(i, f))
  const bar = (title, names, values, extra) => panel(title, bars(names, values, extra))
  const mat = (title, rows, names, cols, extra = {}) =>
    panel(title, heat(rows, { rows: names, cols, name: title, ...extra }))

  // Each row is a reader, each column is a possible source. Group cells into
  // a handful of SVG paths, keeping the 40-layer overview cheap to redraw.
  function gridMap(n, lookup, legend, focus, desc) {
    const paths = legend.map(() => '')
    const step = 336 / n
    let body = ''
    const ticks = n === 40 ? [0, 5, 10, 15, 20, 25, 30, 35, 39] : [0, 2, 4, 6, 8, 10, 12, 15]
    for (const t of ticks) {
      const offset = step * (t + 0.5)
      body += label(44 + offset, 22, t) + label(37, 34 + offset + 5, t, gray, 'end')
    }
    for (let i = 0; i < n; i++)
      for (let j = 0; j < n; j++) {
        const group = lookup(i, j)
        const w = step - (n > 25 ? 0.8 : 1.6)
        paths[group] += `M${44 + step * j} ${34 + step * i}h${w}v${w}h-${w}z`
      }
    body += paths.map((d, j) => `<path fill="${legend[j][0]}" d="${d}"/>`).join('')
    body += `<rect x="42" y="${33 + step * focus}" width="338" height="${step + 1}" fill="none" stroke="${ink}" stroke-width="2.4"/>`
    return svg(400, 378, desc, body) + key(...legend)
  }
  function access(k) {
    const variant = k === 4 ? 0 : k === 3 ? 1 : -Infinity
    const values = idx(16).map((i) => soft(idx(16).map((j) => (j <= i ? 1 : variant))))
    const later = values.map((row, i) => sum(row.slice(i + 1)))
    const a = gridMap(
      16,
      (i, j) => (j <= i ? 0 : variant === -Infinity ? 1 : 2),
      [
        [blue, 'можно читать'],
        ['#e1e9fa', 'закрыто'],
        [rust, 'утечка'],
      ],
      1,
      'В строке i разрешены столбцы от 0 до i. Правее диагонали ' +
        (variant === -Infinity ? 'есть запрет' : 'утечка'),
    )
    const xt = idx(16),
      ticks = [0, 3, 6, 9, 12, 15]
    return (
      pair(
        panel('Маска 16 × 16 · откуда читаем', a),
        panel(
          'Сколько внимания уходит в будущее?',
          axes(xt, [{ values: later }], {
            x: 'позиция запроса',
            y: 'сумма будущих долей',
            limits: [0, 1],
            ticks,
            selected: [1],
          }) +
            table(
              ['Строка', 'Слева и здесь', 'Справа'],
              [0, 1, 7, 15].map((t) => [t, 1 - later[t], later[t]]),
              { scale: [2], marked: 1 },
            ),
        ),
      ) +
      `<p class="pl-note">Увеличим пример до 16 позиций. В каждой строке исходные оценки равны 1. Справа ${variant === -Infinity ? 'стоит запрет −∞' : variant === 0 ? 'вместо запрета записан 0' : 'маска отключена'}. В рамке строка Б, индекс 1.</p>`
    )
  }
  function layerReads(l) {
    const begin = Math.min(35, Math.max(0, l - 2))
    const origins = idx(40).map(origin)
    const map = (j) =>
      gridMap(
        40,
        (r, c) => (c === origins[r][j] ? 1 : 0),
        [
          ['#e8eef6', 'нет чтения'],
          [j ? teal : blue, 'источник'],
        ],
        l,
        (j ? 'Выбор адресов' : 'Запись KV') + '. ' + origins.map((o, t) => 'Слой ' + t + ' ← ' + o[j]).join('. '),
      )
    return (
      pair(panel('Кто записал ключи и значения?', map(0)), panel('Кто выбрал адреса?', map(1))) +
      `<p class="pl-note">Две матрицы 40 × 40. Строка — читающий слой, столбец — слой-источник. У слоёв 0 и 1 только локальное окно. В рамке слой ${l}.</p>` +
      table(
        ['Слой', 'Запись KV', 'Отбор', 'Режим'],
        idx(5).map((j) => {
          const t = j + begin
          return [t, ...origins[t]]
        }),
        { marked: l - begin },
      )
    )
  }
  function binary(text) {
    const bytes = Array.from(new TextEncoder().encode(text))
    const bits = bytes.map((v) => idx(8).map((bit) => (v >> (7 - bit)) & 1))
    return pair(
      mat(
        'Байты в двоичной записи',
        bits,
        bytes,
        idx(8).map((j) => 7 - j),
        { scale: 1 },
      ),
      panel(
        'Разряды первого байта',
        table(
          ['Бит', 'Вес', 'Цифра', 'Вклад'],
          bits[0].map((t, j) => [7 - j, 2 ** (7 - j), t, t * 2 ** (7 - j)]),
          { scale: [3] },
        ) + eq('Сумма = ' + bytes[0]),
      ),
    )
  }
  function evidence(k) {
    const truth = [
      [1, 0, 0],
      [1, 1, 1],
      [1, 1, 0],
      [0, 0, 0],
    ]
    // Required evidence present → admitted to context → used by the answer.
    const labels = ['Только А', 'Оба', 'Игнорирует', 'Продление']
    return (
      pair(
        mat('Где сохранилось нужное правило?', truth, labels, ['Текст', 'Поиск', 'Ответ'], {
          mark: (r) => r === k,
          scale: 1,
        }),
        panel(
          'Что исправить в первую очередь?',
          table(
            ['Опыт', 'Действие'],
            labels.map((t, r) => [t, ['Вернуть Б', 'Ничего', 'Сверить с Б', 'Найти источник'][r]]),
            { marked: k },
          ),
        ),
      ) + key([blue, '1 · есть опора'], ['#e1e9fa', '0 · нет опоры'], [teal, 'текущий опыт'])
    )
  }
  function policyCurves(ps) {
    const xs = span(0.01, 0.99, 98).map((v) => +v.toFixed(2))
    const runs = xs.map(ppo)
    return pair(
      ...[0, 1].map((j) =>
        panel(
          'Шаг ' + (j + 1) + ' · вклад в изменение логита',
          axes(xs, [{ values: runs.map((t) => t.change[j]) }], {
            x: 'шанс движения вправо',
            y: 'вклад',
            selected: [ps],
            guides: true,
            ticks: [0.01, 0.2, 0.4, 0.6, 0.8, 0.99],
          }),
        ),
      ),
    )
  }

  function stack(sources, values) {
    const base = 140,
      span = 220,
      high = Math.max(1, ...values.flat().map(Math.abs))
    const path = values
      .map((row, j) => {
        const h = 42 + j * 84
        return (
          label(86, h + 5, sources[j], ink, 'end', 82) +
          row
            .map((v, q) => {
              const u = h - 33 + 24 * q
              return (
                box(base, u, span, 18, '#eaf0fb') +
                box(base, u, (v * span) / high, 18, [blue, teal, rust][q]) +
                label(105, u + 14, 'xyz'[q]) +
                label(378, u + 14, fmt(v, 2), ink, 'middle', 37, 12)
              )
            })
            .join('')
        )
      })
      .join('')
    return svg(400, 84 * values.length + 8, sources.map((t, j) => t + ' ' + fmt(values[j])).join(' · '), path)
  }
  linked([169, 172, 173, 175, 177, 178, 275, 192], (k) => {
    const t = cat(k),
      names = ['Кот', 'спит', 'тихо'].slice(0, t.w.length)
    const common = ['x', 'y', 'z']
    const z = [...new Set([...span(-4, 4, 32), t.z])].sort((a, b) => a - b)
    return {
      1: pair(
        mat('Что передают · V', t.v, names, common),
        mat(
          'Совпадение · Q × K',
          t.w.map(() => [1, 1, 1]),
          names,
          ['Q', 'K', 'QK'],
        ),
      ),
      2:
        pair(
          mat(
            'Сдвиг и экспонента',
            t.e.map((v, j) => [
              t.r[j] === -Infinity ? null : t.r[j],
              Number.isFinite(t.shift[j]) ? t.shift[j] : null,
              v,
            ]),
            names,
            ['оценка', 'сдвиг', 'exp'],
          ),
          bar('Масса до деления', names, t.e),
        ) + access(k),
      3: table(
        ['Слово', 'exp', 'Сумма', 'Доля'],
        names.map((n, j) => [n, t.e[j], sum(t.e), t.w[j]]),
        { scale: [3] },
      ),
      4: panel('Кто изменил каждую координату?', stack([...names, 'Сумма'], [...t.parts, t.context])),
      5: panel('Путь позиции Б', stack(['Вход Б', 'Контекст', 'Сумма'], [[0, 2, 0], t.context, t.a])),
      6: pair(
        panel(
          'Нейрон до и после ReLU',
          axes(z, [{ values: z.map((v) => Math.max(0, v)) }], {
            x: 'до ReLU',
            y: 'после ReLU',
            dots: false,
            join: true,
            selected: [t.z],
          }),
        ),
        bar('Выход сети', ['x', 'y', 'z'], [t.h, 0, 0]),
      ),
      7: pair(
        mat(
          'Состояние по этапам',
          [[0, 2, 0], t.context, t.a, [t.h, 0, 0], t.out],
          ['Вход', 'Внимание', 'Сумма 1', 'MLP', 'Сумма 2'],
          common,
        ),
        mat(
          'Сравнение выходов',
          [cat(0).out, t.out, t.out.map((x, j) => x - cat(0).out[j])],
          ['База', 'Опыт', 'Разность'],
          common,
        ),
      ),
    }
  })
  linked([1, 10, 11, 13, 124, 316], (k) => {
    const { mode, r, c } = matrixSelection(k)
    const { A, B, C } = matrices(mode)
    const indices = A.map((_, j) => j)
    const base = matrices(0).C
    const a = A[r],
      b = B.map((row) => row[c]),
      v = a.map((t, j) => t * b[j])
    return {
      1: pair(
        mat('Строка ' + r, A, indices, indices, { mark: (j) => j === r }),
        mat('Столбец ' + c, B, indices, indices, { mark: (i, j) => j === c, highlight: 'mx-right' }),
      ),
      2: pair(
        bar(
          'Три слагаемых',
          indices.map((j) => 'k = ' + j),
          v,
        ),
        table(
          ['k', 'A', 'B', 'Вклад'],
          v.map((t, j) => [j, a[j], b[j], t]),
          { scale: [3] },
        ),
      ),
      3: pair(
        mat('Выбрано C[' + r + ', ' + c + ']', C, indices, indices, { active: C[0].length * r + c }),
        mat(
          'Разность с исходным AB',
          C.map((row, i) => row.map((v, j) => v - base[i][j])),
          indices,
          indices,
        ),
      ),
    }
  })
  linked([14, 17, 20, 52, 55, 111, 115, 125], (k) => {
    const t = learning(k),
      xs = span(0, 8, 64)
    const alpha = span(0, 0.3, 30)
    return {
      1: pair(
        bar('Прогноз и цель', ['Прогноз', 'Цель'], [t.y, 5]),
        panel(
          'Половина квадрата',
          axes(xs, [{ values: xs.map((y) => sq(y - 5) / 2) }], {
            x: 'прогноз',
            y: 'потери',
            join: true,
            dots: false,
          }),
        ),
      ),
      2: bar(
        'Отдельная проба каждого изменения',
        ['База', 'Вес −0.1', 'Сдвиг −0.1'],
        [0, 1, 2].map((j) => learning(j).loss),
      ),
      3: bar('Градиенты в одной точке', ['По весу', 'По сдвигу'], t.g),
      4: pair(
        panel(
          'Потери после одного обновления',
          axes(alpha, [{ values: alpha.map((v) => sq((t.w - v * t.g[0]) * t.x + t.b - v * t.g[1] - 5) / 2) }], {
            x: 'шаг',
            y: 'потери',
            selected: [t.rate],
            join: true,
            dots: false,
          }),
        ),
        mat('Параметры', [[t.w, t.b], t.n], ['До', 'После'], ['Вес', 'Сдвиг']),
      ),
    }
  })
  linked([162, 165, 204, 205, 206, 207, 208, 242], (k) => {
    const visible = k !== 0,
      extend = k === 3
    return {
      1: pair(
        bar('Срок по каждому правилу, дни', ['Общее', 'Редкие'], [30, 7]),
        table(
          ['§ 1', 'Условие', 'Срок'],
          [
            ['А', 'Книги', '30 дней'],
            ['Б', 'Редкие', '7 дней'],
          ],
        ),
      ),
      2: pair(
        mat(
          'Какие строки попали в запрос?',
          [
            [1, 1],
            [1, +visible],
          ],
          ['Источник', 'Запрос'],
          ['А', 'Б'],
        ),
        units(
          [
            ['Вместимость', visible ? 2 : 1],
            ['В запросе', visible ? 'А и Б' : 'Только А'],
          ],
          1,
        ),
      ),
      3: table(
        ['Проверка', 'А', 'Б'],
        [
          ['Доступен', 'да', visible ? 'да' : 'нет'],
          ['Тип книг', 'любые', 'редкие'],
          ['Продление', '—', '—'],
        ],
      ),
      4:
        pair(
          panel(
            'Место сбоя',
            units(
              [
                ['Правило', extend ? 'нет' : 'есть'],
                ['В контексте', visible && !extend ? 'да' : 'нет'],
                ['Опора ответа', k === 1 ? 'есть' : 'нет'],
              ],
              k === 1 ? 2 : -1,
            ),
          ),
          table(
            ['Сценарий', 'Видно', 'Ответ', 'Опора'],
            [
              ['Пропуск', 'А', '30', '×'],
              ['Успех', 'А Б', '7', '✓'],
              ['Игнорирование', 'А Б', '30', '×'],
              ['Продление', 'А Б', 'да', '×'],
            ],
            { marked: k },
          ),
        ) + evidence(k),
    }
  })
  linked([160, 171, 186, 300, 301, 324], (k) => {
    const temp = k === 2 ? 0.5 : 1,
      r = [0.2, 0.2, 0.2, 0.9, 0.05][k]
    const z = [0, Math.log(3) / temp],
      p = soft(z)
    const partition =
      box(25, 38, 350 * p[0], 36, blue) +
      box(25 + 350 * p[0], 38, 350 * p[1], 36, teal) +
      line(25 + r * 350, 25, 25 + r * 350, 82, rust, 3) +
      label(25 + r * 350, 18, fmt(r), rust) +
      [0, p[0], 1].map((v) => label(25 + v * 350, 100, fmt(v))).join('')
    return {
      1: mat(
        'До и после сдвига',
        [
          [k === 1 ? 100 : 0, (k === 1 ? 100 : 0) + Math.log(3)],
          [-z[1], 0],
        ],
        ['Логиты', '÷T и сдвиг'],
        ['кот', 'пёс'],
      ),
      2: bar(
        'Шансы в процентах',
        ['кот', 'пёс'],
        p.map((v) => 100 * v),
        { limit: 100, unit: '%' },
      ),
      3: panel(
        'Границы выбора',
        svg(400, 112, `Граница ${p[0]}, проба ${r}`, partition) +
          key([blue, 'кот'], [teal, 'пёс'], [rust, 'проба']),
      ),
    }
  })
  linked([187, 199], (k) => {
    const j = positions[k],
      a = attention(states[j], keys.slice(0, j + 1), values.slice(0, j + 1)),
      n = idx(j + 1)
    return {
      1: pair(
        mat('Ключи', keys.slice(0, j + 1), n, ['x', 'y', 'z']),
        mat('Значения', values.slice(0, j + 1), n, ['x', 'y', 'z']),
      ),
      2: bar('Доля внимания', n, a[2], { limit: 1 }),
      3: bar('Сколько строк K/V построили с начала', ['Заново', 'С кэшем'], [((j + 1) * (j + 2)) / 2, j + 1]),
    }
  })
  linked([147, 148, 149, 151], (k) => {
    const text = phrases[k],
      bytes = Array.from(new TextEncoder().encode(text))
    const { tokens, pieces, trace } = tokenize(text)
    const counts = [bytes.length, ...trace.map((row) => row.after.length)]
    return {
      1: panel(
        'Байты UTF-8 по символам',
        table(
          ['Символ', 'Байты', 'Длина'],
          [...text].map((t) => [
            t === ' ' ? '␣' : t,
            [...new TextEncoder().encode(t)].join(' '),
            new TextEncoder().encode(t).length,
          ]),
          { scale: [2] },
        ),
      ),
      2: panel(
        'Как сжимается запись',
        axes(idx(counts.length), [{ values: counts }], { x: 'применено правил', y: 'токенов', join: true }),
      ),
      3: panel(
        'Длины частей в байтах',
        bars(
          tokens.map((n, j) => j + ' · ' + n),
          tokens.map((t) => pieces[t].length),
        ),
      ),
      4:
        bar('Итоговые длины', ['Символы', 'Байты', 'Токены'], [[...text].length, bytes.length, tokens.length]) +
        binary(text),
    }
  })
  linked([157, 158, 159, 161], (k) => {
    const text = validation[k],
      a = pairs(text),
      v = a.map(([a, b]) => bigram(a, b))
    const contexts = [...new Set(corpusPairs.map((t) => t[0]))],
      nums = idx(dictionary.length)
    const names = a.map(([u, t]) => t)
    return {
      1: pair(
        mat(
          'Частоты переходов',
          contexts.map((t) => dictionary.map((b) => bigram(t, b).n)),
          contexts,
          nums,
        ),
        panel(
          'Столбцы словаря',
          table(
            ['№', 'Следующее слово'],
            dictionary.map((v, j) => [j, v]),
          ),
        ),
      ),
      2: pair(
        mat(
          'После добавки 1',
          contexts.map((t) => dictionary.map((b) => bigram(t, b).p)),
          contexts,
          nums,
        ),
        bar(
          'Доли выбранных слов',
          names,
          v.map((t) => t.p),
          { limit: 1 },
        ),
      ),
      3: panel(
        'Потеря каждого перехода',
        v.every((t) => t.p)
          ? bars(
              names,
              v.map((t) => -Math.log(t.p)),
            )
          : table(
              ['Слово', 'Доля', 'Потеря'],
              v.map((t, j) => [names[j], t.p, t.p ? -Math.log(t.p) : '∞']),
            ),
      ),
      4: table(
        ['Проверка', 'Перплексия'],
        validation.map((t) => [t, perplexity([t]) ?? '∞']),
        { scale: [1], marked: k },
      ),
    }
  })
  linked([190, 191, 193, 253], (k) => {
    const { predictions: r, g, weights, after } = decoder(k)
    const names = ['а', 'б', 'в'],
      positions = idx(r.length)
    return {
      1: mat(
        'Разрешённые доли внимания',
        r.map((t) => positions.map((j) => t.att[2][j] ?? null)),
        positions,
        positions,
      ),
      2: mat(
        'Состояния',
        r.map((t) => t.h),
        positions,
        ['x', 'y', 'z'],
      ),
      3: bar(
        'Потери по позициям',
        positions,
        r.map((t) => t.loss),
      ),
      4: pair(
        mat('Градиенты', g, names, ['x', 'y', 'z']),
        mat('Новые веса', weights, names, ['x', 'y', 'z']),
      ),
      5: pair(
        mat(
          'Шансы до',
          r.map((t) => t.p),
          positions,
          names,
          { scale: 1 },
        ),
        mat('Шансы после', after, positions, names, { scale: 1 }),
      ),
    }
  })
  linked([217, 220, 274, 254, 306], (k) => {
    const ps = policies[k],
      a = ppo(ps)
    const n = ['Шаг 1', 'Шаг 2']
    const p = span(0, 1, 100)
    return {
      1: pair(
        bar('Вероятность шага вправо', ['Раньше', 'Теперь'], [0.5, ps], { limit: 1 }),
        panel(
          'Два перехода',
          units(
            [
              ['Состояние', 2],
              ['Вправо', 3],
              ['Вправо', 4],
            ],
            2,
          ),
        ),
      ),
      2: pair(bar('До нормировки', n, a.raw), bar('Относительно среднего', n, a.a)),
      3: panel(
        'Где ограничивается отношение?',
        axes(
          p,
          [
            { name: 'p / 0.5', values: p.map((q) => q / 0.5) },
            { name: 'ограничение', values: p.map((q) => Math.min(1.2, Math.max(0.8, q / 0.5))) },
          ],
          { x: 'текущая p', y: 'отношение', selected: [ps], dots: false, join: true },
        ),
      ),
      4:
        pair(
          panel(
            'Где меняется градиент?',
            table(
              ['p', 'Первый', 'Второй'],
              policies.map((t) => [t, ...ppo(t).cut.map((b) => (b ? 'стоп' : 'идёт'))]),
              { marked: k },
            ),
          ),
          bar('Вклады двух шагов', n, a.change),
        ) + policyCurves(ps),
      5: panel(
        'Суммарное изменение',
        bars(
          policies.map((p) => 'p = ' + p),
          policies.map((p) => sum(ppo(p).change)),
          { focus: k },
        ),
      ),
    }
  })
  linked([61, 62, 63, 64, 65, 66, 67, 70, 902], (k) => {
    const t = thresholds[k],
      a = counts(t)
    return {
      1: bar('Оценки четырёх писем', [0, 1, 2, 3], scores, {
        limit: 1,
        paint: (j) => (a.predictions[j] ? teal : blue),
      }),
      2: mat(
        'Строки — истина, столбцы — прогноз',
        [
          [a.tn, a.fp],
          [a.fn, a.tp],
        ],
        ['0', '1'],
        ['0', '1'],
      ),
      3: bar('Доля от единицы', ['Точность', 'Полнота', 'F1'], [a.p, a.r, (2 * a.p * a.r) / (a.p + a.r)], {
        limit: 1,
      }),
      4: table(
        ['Порог', 'TP', 'FP', 'FN', 'TN'],
        thresholds.map((v) => [v, ...['tp', 'fp', 'fn', 'tn'].map((l) => counts(v)[l])]),
        { marked: k },
      ),
    }
  })
  linked([39, 40, 42, 43, 54, 95, 98, 99, 241, 903], (k) => {
    const data = [2, 4, 6, 12, 100],
      c = mean(k === 0 ? data.slice(0, 3) : [2, 4, 6, data[2 + k]])
    return {
      1: mat(
        'Кто участвует в подборе среднего?',
        idx(3).map((u) => data.map((v, j) => +(j < 3 || j === u + 2))),
        ['Честно', 'С 12', 'Со 100'],
        data,
        { mark: (j) => j === k },
      ),
      2: bar('Центр трёх разбиений', ['Честно', 'С 12', 'Со 100'], [4, 6, 28], { focus: k }),
      3: bar(
        'После вычитания общего центра',
        data,
        data.map((t) => t - c),
      ),
      4: table(
        ['Объект', 'Честно', 'В опыте'],
        [12, 100].map((v) => [v, v - 4, v - c]),
      ),
    }
  })
  linked([280, 283, 284, 285, 286, 288, 303, 307, 309], (k) => {
    const a = [0, k === 1 ? 2 : k === 3 ? 0 : 1],
      chosen = k === 2 ? 0 : 1,
      d = 1 - sig(a[chosen] - a[1 - chosen]),
      b = add(a, chosen ? [-d, d] : [d, -d]),
      names = ['«5»', '«6»']
    return {
      1: mat(
        'Две проверки',
        [
          [0, 1],
          [1 - chosen, chosen],
        ],
        ['Верно', 'Выбрано'],
        names,
      ),
      2: bar('Оценка ответа', names, a),
      3: bar(
        'Изменение баллов',
        names,
        b.map((z, j) => z - a[j]),
      ),
      4: pair(
        mat('Баллы', [a, b], ['До', 'После'], names),
        mat('Шансы', [soft(a), soft(b)], ['До', 'После'], names, { scale: 1 }),
      ),
    }
  })
  linked([176, 194, 322], (k) => {
    const x = JSON.parse(normCases[k]),
      c = x.map((t) => t - mean(x))
    return {
      1: bar('Три входа', ['x', 'y', 'z'], x),
      2: mat(
        'Квадраты и их разность',
        [c.map(sq), x.map(sq), c.map((v, j) => sq(v) - sq(x[j]))],
        ['С центром', 'Без', 'Разность'],
        ['x', 'y', 'z'],
      ),
      3: bar('Делители', ['LayerNorm', 'RMSNorm'], [rms(c), rms(x)]),
      4: mat(
        'Вход и выходы',
        [x, ln(x), scale(x, 1 / rms(x))],
        ['Вход', 'LayerNorm', 'RMSNorm'],
        ['x', 'y', 'z'],
      ),
    }
  })
  linked([132, 133, 134, 135, 136, 137], (k) => {
    const x = k === 2 ? [0, 1, 3, 2, 4, 0] : [1, 3, 2, 4],
      w = k === 3 ? [1, -1] : [-1, 1]
    const starts = idx(x.length - 1).filter((j) => k !== 1 || j % 2 === 0)
    const rows = starts.map((j) => x.map((v, h) => (h === j || h === j + 1 ? v : null)))
    return {
      1: mat('Окна по индексам пикселей', rows, starts, idx(x.length)),
      2: mat(
        'Два слагаемых на выход',
        starts.map((j) => [w[0] * x[j], w[1] * x[j + 1]]),
        starts,
        [0, 1],
      ),
      3: bar(
        'Отклик каждого окна',
        starts,
        starts.map((j) => dot(x.slice(j, j + 2), w)),
      ),
    }
  })
  linked([258, 264], (k) => {
    const tokens = prefixRuns[Math.floor(k / 200)],
      p = Math.min(Math.floor((k % 200) / 40), tokens.length - 1),
      total = deep(tokens),
      l = k % 40
    const t = idx(40),
      row = total.layers.map((a) => a[p].out)
    return {
      1: mat(
        'Причинная доступность',
        tokens.map((_, r) => tokens.map((_, j) => (j <= r ? 1 : null))),
        idx(tokens.length),
        idx(tokens.length),
        { mark: (i) => i === p },
      ),
      2: panel(
        'Три потока выбранной позиции',
        axes(
          t,
          idx(3).map((j) => ({ name: 'поток ' + j, values: row.map((v) => v[j]) })),
          { x: 'слой', y: 'значение', ticks: [0, 10, 20, 30, 39], selected: [l], join: true, dots: false },
        ),
      ),
      3: bar('Значения после слоя ' + l, ['Поток 0', 'Поток 1', 'Поток 2'], row[l]),
      4: mat(
        'Выключатели экспертов · логиты',
        total.layers[l].map((a) => a.z),
        idx(tokens.length),
        [0, 1, 2],
        { mark: (i) => i === p },
      ),
      5: mat('Итоговые логиты по позициям', total.logits, idx(tokens.length), [0, 1, 2], { mark: (i) => i === p }),
    }
  })
  return { views, layerReads, render: (id, k) => views.get(id)?.(k) || {} }
})()

// Shape calculations use the pinned configuration in deepseek.js. No
// checkpoint activations are inferred from the size of a tensor.
const modelPlots = (() => {
  const {
    many,
    fmt,
    span,
    bars,
    axes,
    table,
    panel,
    pair,
    layout,
    key,
    heat,
    units,
    eq,
    blue,
    teal,
    rust,
    gray,
    ink,
    grid,
    svg,
    box,
    line,
    label,
    circle,
  } = plates
  const idx = (n) => many(n, (k) => k)
  const bar = (title, names, values, extra) => panel(title, bars(names, values, extra))
  const mat = (title, rows, names, cols, extra = {}) =>
    panel(title, heat(rows, { rows: names, cols, name: title, ...extra }))
  function byNgram(l, p, o) {
    const target = ds.c.engram_layer_ids.includes(l) ? l : 14
    const { rows } = ds.hashes(target, p)
    const other = ds.hashes(target, p === 1 ? 0 : 1).rows
    const ids = idx(8)
    const same = many(3, (i) => ids.map((j) => +(rows[8 * i + j].index === other[8 * i + j].index)))
    const positions = many(3, (i) => ids.map((j) => rows[8 * i + j].rem / rows[8 * i + j].p))
    const row = rows.slice(o * 8, o * 8 + 8)
    return layout(
      pair(
        mat('Положение внутри диапазона · от 0 до 1', positions, [2, 3, 4], ids, {
          scale: 1,
          mark: (i) => i === o,
        }),
        mat('Тот же адрес, что у «Кот спит' + (p === 1 ? '?' : '.') + '»?', same, [2, 3, 4], ids, {
          scale: 1,
          mark: (i) => i === o,
        }),
      ) +
        key([teal, 'длина ' + (o + 2) + ' ID'], [blue, '1 · совпадает'], ['#e1e9fa', '0 · изменился']) +
        `<p class="pl-note">Слой ${target}. Три длины цепочки по вертикали, восемь голов по горизонтали. На левой карте остаток разделён на размер диапазона.</p>` +
        pair(
          panel(
            'Восемь отдельных диапазонов',
            svg(
              400,
              270,
              'Адреса ' + row.map((r) => r.index).join(', '),
              row
                .map((v, j) => {
                  const y = 19 + 31 * j,
                    x = 53 + (220 * v.rem) / v.p
                  return (
                    label(18, y + 4, j) +
                    box(53, y - 9, 220, 18, '#e6ecfa') +
                    line(53, y, x, y, blue, 4) +
                    circle(x, y, teal, 6) +
                    label(388, y + 5, v.index, ink, 'end', 103)
                  )
                })
                .join(''),
            ),
          ),
          panel(
            'От остатка к индексу',
            table(
              ['№', 'Начало', 'Остаток'],
              row.map((r, j) => [j, r.base, r.rem]),
              { compact: true },
            ),
          ),
        ),
    )
  }
  const draftSeed = [53244, 16, 3, 33, 3, 16]
  function activeFragment(p, o) {
    return ds.prompt(p).rows.at(-1 - o)
  }

  function totals() {
    const layers = [1, 14, 25],
      xs = [1, 32, 64, 96, 128, 160, 256, 320, 384, 448, 512, 640, 768, 896, 1024, 1025, 1200]
    const lengths = [9, 222, 1025, 32768]
    return (
      pair(
        panel(
          'Сколько записей читает одна голова?',
          axes(
            xs,
            layers.map((l) => ({ name: 'слой ' + l, values: xs.map((t) => ds.memory(l, t).seen) })),
            { x: 'позиций на входе', y: 'число записей', ticks: [1, 256, 512, 768, 1025, 1200], selected: [1025] },
          ),
        ),
        panel(
          'Слой 25 · два бюджета',
          table(
            ['Позиций', 'Окно', 'Отбор', 'Всего'],
            lengths.map((t) => {
              const a = ds.memory(25, t)
              return [t, a.local, a.take, a.seen]
            }),
            { marked: 2, scale: [1, 2] },
          ),
        ),
      ) +
      pair(
        bar(
          'Сколько мест добавил кадр?',
          ['Ячейки', 'Переносы', 'Границы', 'После кадра'],
          [ds.vision().cells, ds.vision().side, 2, 1],
        ),
        panel(
          'Последняя позиция · основной путь',
          table(
            ['Этап', 'Строк', 'Ширина'],
            [
              ['Потоки', 4, ds.c.dim],
              ['Сведение', 1, ds.c.dim],
              ['Нормировка', 1, ds.c.dim],
              ['Словарь', 1, ds.c.vocab_size],
            ],
            { scale: [2] },
          ),
        ),
      )
    )
  }
  function windowCurve(l) {
    const c = ds.c,
      points = idx(65).map((j) => j * 4 + 1)
    const span = [1, 2, 64, 127, 128, 129, 255, 256]
    return pair(
      panel(
        'Первые два оборота кольца',
        axes(points, [{ values: points.map((t) => ds.memory(l, t).slot) }], {
          x: 'позиций на входе',
          y: 'индекс последней записи',
          ticks: [1, 64, 128, 192, 257],
          limits: [0, c.window_size - 1],
        }),
      ),
      panel(
        'Что вытесняется при записи?',
        table(
          ['Позиций', 'Ячейка', 'Уходит', 'В окне'],
          span.map((n) => [
            n,
            (n - 1) % c.window_size,
            n > c.window_size ? n - c.window_size - 1 : '—',
            ds.memory(l, n).local,
          ]),
          { marked: 5 },
        ),
      ),
    )
  }
  function draftRows(o) {
    const positions = idx(5)
    return (
      pair(
        mat(
          'Внутри чернового блока · доступ 5 × 5',
          positions.map(() => positions.map(() => 1)),
          positions,
          positions,
          { mark: (i) => i === o },
        ),
        panel(
          'Какая строка подаёт ID для поправки?',
          table(
            ['Строка', 'Предыдущий ID', 'Черновик'],
            positions.map((j) => [j, draftSeed[j], draftSeed[j + 1]]),
            { marked: o },
          ),
        ),
      ) +
      '<p class="pl-note">Единица означает доступ к позиции блока. Учебные ID в таблице относятся к последовательному выбору из логитов.</p>'
    )
  }

  function stage(s, l, p, o) {
    const { T, rows } = ds.prompt(p),
      c = ds.c
    const m = ds.memory(l, T),
      n = idx(4),
      vocab = ['Да', '!', 'конец']
    if (s === 1) {
      return pair(
        panel(
          'Сколько позиций занимает фрагмент?',
          bars(
            rows.map((v) => v.t),
            rows.map((v) => v.w),
            { focus: rows.length - 1 - o },
          ),
        ),
        panel(
          'Интервалы позиций',
          table(
            ['Фрагмент', 'Начало', 'Конец'],
            rows.map((v) => [v.t, v.p, v.p + v.w - 1]),
            { marked: rows.length - 1 - o, compact: true },
          ),
        ),
      )
    }
    if (s === 2) {
      const v = ds.vision()
      const squares = (side, factor) => {
        const w = 322 / side
        const size = w * factor
        const tiles = idx(side / factor)
          .map((i) =>
            idx(side / factor)
              .map((j) =>
                (i + j) % 2
                  ? 'M' + (40 + j * size) + ' ' + (12 + i * size) + 'h' + size + 'v' + size + 'h-' + size + 'z'
                  : '',
              )
              .join(''),
          )
          .join('')
        const grid = idx(side - 1)
          .map((j) => 'M40 ' + (12 + (j + 1) * w) + 'h322M' + (40 + (j + 1) * w) + ' 12v322')
          .join('')
        return svg(
          400,
          358,
          `${side} × ${side} ячеек`,
          box(40, 12, 322, 322, blue, 0) +
            `<path d="${tiles}" fill="#aec4ff"/><path d="${grid}" fill="none" stroke="#fff" stroke-width="0.8"/><rect x="${40 + (o ? 322 - size : 0)}" y="12" width="${size}" height="${size}" fill="#fcb871" fill-opacity="0.7" stroke="#923307" stroke-width="2.5"/>` +
            label(200, 353, side + ' × ' + side, ink, 'middle', 120),
        )
      }
      return (
        pair(
          panel('Сетка патчей · группы 3 × 3', squares(v.patch, 3)),
          panel('После уменьшения сетки', squares(v.side, 1)),
        ) +
        units(
          [
            ['Ячейки', v.cells],
            ['Концы строк', v.side],
            ['Границы', 2],
            ['Мест в тексте', v.span],
          ],
          3,
        )
      )
    }
    if (s === 3) {
      const token = activeFragment(p, o) || rows.at(-1)
      return pair(
        panel(
          'Строка для выбранного фрагмента',
          units(
            [
              ['Фрагмент', token.t],
              ['ID', token.n ?? 'пропуск'],
              ['Позиция', token.p],
              ['Ширина', c.dim],
            ],
            1,
          ),
        ),
        bar('Чисел на одну позицию', ['Вход', '4 потока'], [c.dim, 4 * c.dim]),
      )
    }
    if (s === 4 && !o) {
      const layers = idx(c.n_layers)
      const nums = layers.map((j) => ds.memory(j, T))
      return (
        pair(
          panel(
            'Сколько глобальных записей в слое?',
            axes(
              layers,
              [
                { name: 'доступно', values: nums.map((v) => v.g) },
                { name: 'выбрано', values: nums.map((v) => v.take) },
              ],
              { selected: [l], ticks: [0, 10, 20, 30, 39], x: 'слой', y: 'число записей' },
            ),
          ),
          bar('Чтение слоя ' + l, ['Окно', 'Отбор', 'Всего'], [m.local, m.take, m.seen]),
        ) + routePlots.layerReads(l)
      )
    }
    if (s === 5) {
      const xs = span(-9, 9, 180),
        z = [-4, -1, 1, 4],
        g = z.map(plates.signedGate)
      return pair(
        panel(
          'Четыре учебных сходства · одно V = 2',
          axes(xs, [{ values: xs.map((t) => 2 * plates.signedGate(t)) }], {
            x: 'сходство',
            y: 'добавка',
            limits: [0, 2],
            selected: z,
            dots: false,
            join: true,
          }),
        ),
        panel(
          'Первый поток из расчёта выше, ещё три для сравнения',
          table(
            ['Поток', 'Сходство', 'Доля', '× 2'],
            n.map((j) => [j, z[j], g[j], 2 * g[j]]),
            { scale: [3] },
          ),
        ),
      )
    }
    if (s === 6) {
      const x = l === 0 ? [2, 2, 2, 2] : [2, 6, 2, 6]
      const w = l === 0 ? [1, 0, 0, 0] : o ? [0.25, 0.25, 0.25, 0.25] : [0.5, 0.25, 0.5, 0.25]
      return pair(
        bar('Содержимое четырёх потоков', n, x),
        bar(
          'Вклад каждого в чтение',
          n,
          x.map((v, j) => v * w[j]),
        ),
      )
    }
    if (s === 7) {
      const j = [0, 20, 31][o],
        poses = idx(32),
        a = poses.map((t) => ds.rope(l, T - 1, t))
      return pair(
        panel(
          'Как поворачиваются все 32 пары',
          axes(
            poses,
            [
              { name: 'cos', values: a.map((t) => t.x) },
              { name: 'sin', values: a.map((t) => t.y) },
            ],
            { x: 'номер пары', y: 'координата', ticks: [0, 8, 16, 24, 31], limits: [-1, 1], selected: [j] },
          ),
        ),
        panel(
          'Частота на логарифмической шкале',
          axes(poses, [{ values: a.map((t) => Math.log10(t.omega)) }], {
            x: 'номер пары',
            y: 'log₁₀ частоты',
            ticks: [0, 8, 16, 24, 31],
            join: true,
            selected: [j],
          }),
        ),
      )
    }
    if (s === 8) {
      const t = T + o,
        steps = idx(9).map((j) => Math.max(1, t - 4) + j)
      return (
        pair(
          panel(
            'Перезапись в кольце',
            axes(steps, [{ values: steps.map((v) => ds.memory(l, v).slot) }], {
              x: 'накоплено позиций',
              y: 'индекс последней записи',
              limits: [0, c.window_size - 1],
              selected: [t],
            }),
          ),
          panel(
            'Четыре соседних шага',
            table(
              ['Позиция', 'Ячейка', 'Начало окна'],
              [t - 2, t - 1, t, t + 1].map((n) => [n, n % c.window_size, ds.memory(l, n + 1).left]),
              { marked: 1 },
            ),
          ),
        ) + windowCurve(l)
      )
    }
    if (s === 9) {
      const a = ds.pool(o)
      return pair(
        mat('Доли двух позиций', a.w, ['Ось 0', 'Ось 1'], ['А', 'Б'], { scale: 1 }),
        mat('Содержимое и новая запись', [[2, 6], [6, 2], a.y], ['А', 'Б', 'Вместе'], ['x', 'y']),
      )
    }
    if (s === 10) {
      const a = ds.shortlist(o)
      return pair(
        bar('Первичная оценка', idx(6), a.first),
        bar(
          (o ? 'После отбора блоков · ' : 'Выбраны · ') + a.chosen.join(', '),
          idx(6),
          o ? a.scores.map((v, j) => (a.blocks.includes(Math.floor(j / 2)) ? v : 0)) : a.first,
          {
            paint: (j) => (a.chosen.includes(j) ? teal : blue),
            show: (v, j) => (o && !a.blocks.includes(Math.floor(j / 2)) ? 'закрыт' : fmt(v)),
          },
        ),
      )
    }
    if (s === 11 || s === 12) {
      const a = ds.attention(m.r, o)
      const names = ['Окно A', 'Окно Б', ...(m.r ? ['Глобально'] : []), 'Sink']
      return s === 11
        ? pair(
            bar('Доли после нормировки', names, a.weights, { limit: 1 }),
            bar('Содержимое × доля', names, a.parts),
          )
        : pair(
            mat(
              'Смешивание строк · пример ¾ и ¼',
              n.map((i) => n.map((j) => (j === i ? 0.75 : j === (i + 1) % 4 ? 0.25 : 0))),
              n,
              n,
              { scale: 1 },
            ),
            mat('Четыре потока', [a.a, a.res, a.out], ['Начало', 'Смесь', 'Выход'], n),
          )
    }
    if (s === 13 || s === 14) {
      const a = ds.experts(o),
        ids = idx(3),
        w = ids.map((j) => a.w[a.ids.indexOf(j)] || 0)
      return s === 13
        ? pair(bar('Поправки к приоритетам', ids, a.bias), bar('Веса выбранных экспертов', ids, w))
        : pair(
            bar('Три условных выхода', ids, a.result),
            bar('После маршрутизации', ['0', '1', '2', 'Общий'], [...a.result.map((v, j) => v * w[j]), 1]),
          )
    }
    if (s === 15) {
      const a = deep(seq)
      return idx(3)
        .map((j) =>
          panel(
            'Поток ' + j + ' · все позиции макета',
            axes(
              idx(40),
              seq.map((_, pos) => ({
                name: '№ ' + pos,
                values: a.layers.map((v) => v[pos].out[j]),
                color: [blue, teal, rust, '#6d43b8', '#954863'][pos],
              })),
              { x: 'слой', y: 'координата', join: true, dots: false, ticks: [0, 10, 20, 30, 39], selected: [l] },
            ),
          ),
        )
        .join('')
    }
    if (s === 16)
      return pair(
        mat('Учебные строки W', ds.choose(0).weights, vocab, ['x', 'y', 'z'], { mark: (j) => j === o }),
        bar('Логиты', vocab, ds.choose(0).z, { focus: o }),
      )
    if (s === 17) {
      const d = ds.choose(o)
      return pair(
        bar('Логиты', vocab, d.z),
        bar(d.temp ? 'Доля / жребий' : 'Максимум логитов', vocab, d.metric, { focus: d.winner }),
      )
    }
    if (s === 18) {
      const layers = idx(o === 2 ? 1 : 3)
      return panel(
        'Чтение в слое 25',
        table(
          ['Вызов', 'Входов', 'В окне', 'Глобальных KV', 'Прочитано'],
          layers.map((j) => {
            const m = ds.memory(25, T + j)
            return [j ? 'Decode ' + j : 'Prefill', j ? 1 : T, m.local, m.g, m.seen]
          }),
          { scale: [1, 3], compact: true },
        ),
      )
    }
    if (s === 19)
      return (
        pair(
          bar(
            'Откуда берутся признаки',
            c.dspark_target_layer_ids.map((l) => 'слой ' + l),
            c.dspark_target_layer_ids.map(() => c.dim),
          ),
          bar('Ширина данных', ['Склейка', 'Проекция'], [c.dim * c.dspark_target_layer_ids.length, c.dim]),
        ) + draftRows(o)
      )
    if (s === 21) return totals()
    if (s === 20) {
      const a = ds.verify(o)
      return pair(
        mat(
          'Совпало и принято · индекс кандидата',
          [a.drafts.map((v, j) => +(v === a.main[j])), a.drafts.map((_, j) => +(j < a.n))],
          ['Совпало', 'Принято'],
          idx(5),
          { scale: 1 },
        ),
        bar(
          'Длина ответа с заменой или добавкой',
          ['Сбой 2', 'Сбой 1', 'Все верны'],
          [0, 1, 2].map((j) => ds.verify(j).output.length),
          { focus: o },
        ),
      )
    }
    return ''
  }
  return { stage, byNgram, activeFragment, draftSeed }
})()
