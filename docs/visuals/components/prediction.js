// The same exercise runs in the reader and in a standalone visual.html.
const prediction = (() => {
  const { esc } = courseUI
  // Preparation before a prediction. Each numbered lesson has its own explanation.
  const methods = {
    math: 'Отметь, что измеряем и в каких единицах.',
    algorithm: 'Запиши начальное состояние и правило следующего шага.',
    statistics: 'Уточни, какие наблюдения входят в расчёт.',
    optimization: 'Отдели цель от величины, которую меняем.',
    architecture: 'Проследи путь от выхода назад к доступным входам.',
    engineering: 'Уточни, что должно сохраниться при смене условий.',
    experiment: 'Зафиксируй остальные условия сравнения.',
    application: 'Реши, что будет считаться успешным ответом.',
  }
  const display = (x) => {
    if (Array.isArray(x)) return '[' + x.map(display).join(', ') + ']'
    if (typeof x === 'number') {
      const rounded = +x.toPrecision(7)
      return rounded && Math.abs(rounded) < 0.0001 ? rounded.toExponential() : String(rounded)
    }
    return String(x)
  }
  const input = (x) => typeof x === 'string' ? `«${x}»` : display(x)
  // Class IDs are labels: a larger number is not a stronger prediction.
  const choices = new Map()
  function offer(ids, values) {
    for (const id of ids) choices.set(id, values.map(display))
  }
  offer([22], [-1, 0, 1])
  offer([39], ['обучение', 'выбор', 'тест'])
  offer([41, 320], [0, 1, 2])
  offer([45, 60, 75, 84, 86, 87, 89, 119, 184, 243, 244], [0, 1])
  offer([53], [1, 3])
  offer([71, 72, 76, 79, 166, 278, 279], ['А', 'Б'])
  offer([85], ['A', 'B', 'C', 'нет'])
  offer([91], [0, 1, 2, 3])
  offer([107], ['X', 'Y'])
  offer([152], [1, 2, 3])
  offer([160], ['кот', 'пёс', 'мир'])
  offer([204], ['7 дней', '30 дней', 'неясно'])
  offer([218], ['←', '→'])
  offer([242], ['code', 'ml'])
  offer([252], ['a b', 'ab'])
  offer([258], ['Full', 'Reindex', 'Reuse'])
  function trial(id, variant) {
    const { labels, inputs, run } = labs[id]
    const base = run(inputs[0]), changed = run(inputs[variant])
    const a = base.at(-1), b = changed.at(-1)
    const numeric = typeof a === 'number' && typeof b === 'number'
    const direct = choices.get(id) ?? (['да', 'нет'].includes(a) && ['да', 'нет'].includes(b) ? ['да', 'нет'] : null)
    const options = direct ?? (numeric ? ['Уменьшится', 'Не изменится', 'Увеличится'] : ['Изменится', 'Не изменится'])
    const correct = direct ? options.indexOf(display(b)) : display(a) === display(b) ? 1 : numeric && b > a ? 2 : 0
    const first = labels.findIndex((_, j) => display(base[j]) !== display(changed[j]))
    return { base, changed, correct, options, first, direct: !!direct }
  }
  function prompt(id, variant) {
    const { given, inputs, labels } = labs[id]
    const { base, options, direct } = trial(id, variant)
    return `<p>${esc(methods[transferCases.get(id).kind])} ${esc(given)}</p>
      <div class="pr-input">При x = ${esc(input(inputs[0]))} <b>${esc(labels.at(-1))}: ${esc(display(base.at(-1)))}</b></div>
      <p>${direct ? 'Какой ответ получится' : 'Что произойдёт с этим результатом'} при <b>x = ${esc(input(inputs[variant]))}</b>?</p>
      <div class="pr-choices" role="group" aria-label="${esc(labels.at(-1))} при x = ${esc(input(inputs[variant]))}">${options.map((v, j) => `<button type="button" data-guess="${j}" aria-pressed="false">${esc(v)}</button>`).join('')}</div>
      <div role="status"></div>`
  }
  function intro(id) {
    if (!transferCases.has(id)) return ''
    return `<section class="pr" data-predict="${id}" data-case-index="1">
      <h3>Сначала предскажи</h3>
      <div class="pr-question">${prompt(id, 1)}</div>
      <button class="pr-other" type="button">Другой вход</button></section>`
  }
  function retry(id, variant, guess) {
    const { labels, inputs } = labs[id]
    const { base, changed, first, options } = trial(id, variant)
    const last = labels.length - 1
    // Reveal one intermediate result, never the requested final value.
    let clue
    if (first < 0) {
      clue = `Проверь, различает ли операция «${labels[0]}» входы ${input(inputs[0])} и ${input(inputs[variant])}.`
    } else if (first < last) {
      clue = `На шаге «${labels[first]}» было ${display(base[first])}, стало ${display(changed[first])}. ` +
        `Что с этими данными сделает следующий шаг «${labels[first + 1]}»?`
    } else {
      clue = (last ? 'До последней операции строки совпадают. ' : '') +
        `Подставь ${input(inputs[variant])} вместо ${input(inputs[0])} в «${labels[last]}».`
    }
    return `<p><b>Сверь прогноз «${esc(options[guess])}».</b> ${esc(clue)}</p>
      <p>Попробуй выбрать ещё раз или открой разбор.</p>
      <button type="button" data-reveal="${guess}">Показать расчёт</button>`
  }
  // Wrap between vector elements, never inside a signed number or exponent.
  const cell = value => esc(value).replace(/[−+-]?\d+(?:\.\d+)?(?:e[+-]?\d+)?/gi, '<span class="pr-value">$&</span>')
  function solve(id, variant, guess) {
    const { labels, inputs } = labs[id]
    const { base, changed, correct } = trial(id, variant)
    const rows = labels.map((label, j) => {
      const a = display(base[j]), b = display(changed[j])
      return `<tr><th scope="row">${cell(label)}</th><td>${cell(a)}</td><td>${a === b ? cell(b) : `<strong>${cell(b)}</strong>`}</td></tr>`
    }).join('')
    const explanation = inventory.course[id].forecast[variant - 1]
    const power = [...base, ...changed].map(display).join(' ').match(/(-?\d+(?:\.\d+)?)e-(\d+)/)
    const notation = power ? `<p>Как читать числа: ${power[0]} означает ${power[1]} × 10<sup>−${power[2]}</sup>. Число после минуса показывает, на сколько позиций сдвинуть десятичную запятую влево.</p>` : ''
    return `<p><b>${guess === correct ? 'Прогноз подтвердился.' : 'Сверь прогноз с расчётом.'}</b> ${esc(display(base.at(-1)))} → ${esc(display(changed.at(-1)))}</p>
      <table class="pr-comparison"><thead><tr><th scope="col">Шаг</th><th scope="col">x = ${cell(input(inputs[0]))}</th><th scope="col">x = ${cell(input(inputs[variant]))}</th></tr></thead><tbody>${rows}</tbody></table>
      ${notation}<p><b>Почему так.</b> ${esc(explanation)}</p>
      ${experiment(id, inputs[variant]) || ''}`
  }
  const challenges = [
    '', 'Найди x, при котором два ненулевых вклада гасят друг друга.',
    'Сравни x = −4 и 4. Как меняется путь, если двигаться на юг вместо севера?',
    'Найди x, при котором диагональ не даёт выигрыша.',
    'Подбери две высоты второй точки, дающие один квадрат расстояния.',
    'Найди наименьшее расстояние, двигая только вторую точку по вертикали.',
    'Пройди через ноль. Когда отношение теряет смысл?',
    'Удвой вторую стрелку, затем разверни её. Что различают три меры?',
  ]
  const lossComparison = {
    question: 'У модели A ошибки [0, 0, x], у Б — [3, 3, 3]. Найди x, при котором MAE и MSE выбирают разные модели.',
    label: 'Промах x', min: 0, max: 12, start: 6,
    draw(x) {
      function result(metric, sum, other) {
        const winner = sum === 3 * other ? 'ничья' : sum < 3 * other ? 'лучше A' : 'лучше Б'
        return `<p>${metric}: A — ${sum}/3 ≈ ${display(sum / 3)}, Б — ${other}. <b>${winner}</b></p>`
      }
      return result('MAE', x, 3) + result('MSE', x * x, 9) +
        '<p>По MAE сравниваем один промах с суммой 3 + 3 + 3. По MSE сравниваем его квадрат с 9 + 9 + 9.</p>'
    },
  }
  const decisionCost = {
    question: 'Ложная тревога стоит 1, пропуск — 4, верное решение бесплатно. При какой вероятности оба действия обходятся одинаково в среднем? Считай вероятности откалиброванными.',
    label: 'Вероятность класса 1, %', min: 0, max: 100, start: 30,
    draw(percent) {
      const alarm = 100 - percent, miss = 4 * percent
      const action = alarm === miss ? 'Цена одинакова' : alarm < miss ? 'Выгоднее поднять тревогу' : 'Выгоднее промолчать'
      return `<p>На 100 таких случаев ожидаем ${percent} положительных и ${100 - percent} отрицательных.</p>
        <p>Всегда поднимать тревогу: ${100 - percent} × 1 = ${alarm}. Всегда молчать: ${percent} × 4 = ${miss}.</p>
        <p><b>${action}.</b> В среднем на случай: ${display(alarm / 100)} против ${display(miss / 100)}.</p>`
    },
  }
  const experiments = new Map([[50, lossComparison], [51, lossComparison], [59, decisionCost], [60, decisionCost]])
  const thresholdLab = {
    question: 'Подними порог до 0,7, затем опусти до 0,4. Когда исчезнет ложная тревога? Когда вернётся пропущенный плюс?',
    label: 'Порог', min: 0, max: 1, step: 0.1, start: 0.5,
    draw(threshold) {
      const [, outcomes, [tp, fp, fn, tn]] = labs[62].run(threshold)
      const fraction = (numerator, denominator) => denominator
        ? `${numerator}/${denominator} ≈ ${display(numerator / denominator)}`
        : 'не определена: нет положительных прогнозов'
      const rows = outcomes.map((result, index) =>
        `<tr><td>${scores[index]}</td><td>${truth[index]}</td><td>${result}</td></tr>`).join('')
      return `<table><thead><tr><th>Оценка</th><th>Метка</th><th>Исход</th></tr></thead><tbody>${rows}</tbody></table>
        <p>Accuracy: ${fraction(tp + tn, outcomes.length)}. Precision: ${fraction(tp, tp + fp)}. Recall: ${fraction(tp, tp + fn)}.</p>
        <p>F1: ${tp ? fraction(2 * tp, 2 * tp + fp + fn) : 'не вычисляем: в этом примере нет срабатываний, precision не определена'}.</p>`
    },
  }
  for (let id = 62; id <= 67; id++) experiments.set(id, thresholdLab)
  // When the two trials preserve the result, change a different condition.
  experiments.set(70, {
    question: 'Из 100 сообщений только четыре опасны. Первый фильтр всегда молчит. Второй обнаруживает все четыре, но иногда отмечает обычные сообщения. Когда accuracy у фильтров одинакова?',
    label: 'Ложные тревоги второго фильтра', min: 0, max: 10, start: 6,
    draw(falseAlarms) {
      const accuracy = 100 - falseAlarms
      return `<p>Первый: 96 верных отказов, 4 пропуска. Accuracy 96%, recall 0%.</p>
        <p>Второй: 4 верные тревоги и ${96 - falseAlarms} верных отказов. Accuracy ${accuracy}%, recall 100%.</p>
        <p><b>${accuracy === 96 ? 'Точность совпала, но пропуски есть только у первого.' : `По accuracy выигрывает ${accuracy > 96 ? 'второй' : 'первый'} фильтр.`}</b> Сравни цену пропуска с ценой проверки лишнего сообщения.</p>`
    },
  })
  experiments.set(90, {
    question: 'Повтори три раунда из Rust. Аренда в тысячах рублей: до 55 м² включительно — [20, 24, 28, 32], выше — [48, 52, 56, 60]. Все деревья используют одну границу. При каком шаге второе дерево уже ничего не исправит?',
    label: 'Доля поправки', min: 0, max: 1, step: 0.25, start: 0.5,
    draw(rate) {
      const groups = [[20, 24, 28, 32], [48, 52, 56, 60]]
      const mean = values => values.reduce((a, b) => a + b) / values.length
      const start = mean(groups.flat())
      const predictions = [start, start]
      const rows = []
      for (let round = 0; round <= 3; round++) {
        const residuals = groups.map((rents, i) => rents.map(rent => rent - predictions[i]))
        const mse = mean(residuals.flat().map(error => error ** 2))
        rows.push(`<tr><th scope="row">${round}</th><td>${predictions.map(display).join('<br>')}</td><td>${display(mse)}</td></tr>`)
        if (round < 3) residuals.forEach((values, i) => { predictions[i] += rate * mean(values) })
      }
      const [left, right] = groups.map(mean)
      return `<p>Начинаем со среднего ${start}. Первый левый лист: ${start} + ${rate} × (${left} − ${start}) = ${display(start + rate * (left - start))}. Справа средняя аренда ${right}.</p>
        <table class="pr-rent"><caption>Прогнозы: сверху до 55 м² включительно, снизу — свыше 55 м². MSE в (тыс. руб.)².</caption><thead><tr><th>Раунд</th><th>Прогнозы</th><th>MSE</th></tr></thead><tbody>${rows.join('')}</tbody></table>
        <p>${rate === 1 ? 'После первого дерева средний остаток в каждом листе равен нулю. Но слева остаются ошибки −6, −2, 2, 6. Справа те же ошибки. Поэтому MSE = (36 + 4 + 4 + 36) / 4 = 20. Чтобы опуститься ниже, нужно другое разбиение.' : rate === 0 ? 'Остатки есть, но шаг обнуляет каждую поправку. Прогнозы застыли.' : 'После каждого раунда заново вычитаем прогнозы из цен. Расстояния до средних 26 и 54 сокращаются. Поставь шаг 1 и проверь, исчезнет ли ошибка.'}</p>`
    },
  })
  experiments.set(91, {
    question: 'Поставь x точно на каждый порог, затем сдвинь на единицу вправо. Когда меняется бит?',
    label: 'Вход x', min: 1, max: 5, start: 2,
    draw(x) {
      const [[a, b], leaf] = labs[91].run(x)
      return `<p>${x} > 2 → ${a}. ${x} > 4 → ${b}. Путь ${a}${b} ведёт в лист ${2 * a} + ${b} = ${leaf}.</p>
        <p>${x === 2 || x === 4 ? 'Равенство даёт ноль: проверка строгая.' : 'Единица появляется только после перехода через порог.'} Оба сравнения здесь используют один x. В Rust сравниваются два разных признака, поэтому там возможен и путь 01.</p>`
    },
  })
  experiments.set(92, {
    question: 'Как в Rust, начни с двух условных ответов по 0,5 для каждой категории. Измени метку третьей строки. Какой код изменится первым?',
    label: 'Метка строки 3 (категория A)', min: 0, max: 1, start: 0,
    draw(target) {
      const categories = ['A', 'B', 'A', 'A', 'B']
      const targets = [1, 0, target, 1, 1]
      const rows = categories.map((category, index) => {
        const past = targets.slice(0, index).filter((_, j) => categories[j] === category)
        const sum = past.reduce((a, b) => a + b, 1)
        const count = past.length + 2
        return `<tr><th scope="row">${index + 1} · ${category}</th><td>${targets[index]}</td><td>${sum}/${count}</td></tr>`
      }).join('')
      return `<table><thead><tr><th>Строка</th><th>Метка</th><th>Код до записи</th></tr></thead><tbody>${rows}</tbody></table>
        <p>Код строки 3 остаётся 2/3: у A была только одна настоящая метка, единица. Для строки 4 уже видны обе: (1 + 1 + ${target}) / 4 = ${display((2 + target) / 4)}. У B своя история, поэтому её код не меняется.</p>`
    },
  })
  experiments.set(93, {
    question: 'В модели из Rust все строки используют общую историю с одним условным ответом 0,5. Измени третью цель. Сравни прогноз и остаток в строках 3 и 4.',
    label: 'Цель строки 3', min: 0, max: 1, start: 1,
    draw(target) {
      let sum = 0.5
      const rows = [1, 0, target, 1].map((value, i) => {
        const prediction = sum / (i + 1)
        const residual = value - prediction
        sum += value
        return `<tr><th scope="row">${i + 1}</th><td>${prediction}</td><td>${value} − ${prediction}<br>= <span class="pr-value">${residual}</span></td></tr>`
      }).join('')
      return `<table class="pr-comparison"><thead><tr><th>№</th><th>Прогноз</th><th>Остаток</th></tr></thead><tbody>${rows}</tbody></table>
        <p>В строке 3 прогноз остаётся 0,5, но остаток сразу меняется вместе с целью. Только в строке 4 эта цель впервые участвует в прогнозе: (0,5 + 1 + 0 + ${target}) / 4 = ${(1.5 + target) / 4}.</p>`
    },
  })
  experiments.set(94, {
    question: 'Подбери прошлый ответ x так, чтобы код оказался ровно на пороге 0,6. В какую ветвь пойдёт объект?',
    label: 'Прошлый ответ x', min: 0, max: 1, step: 0.1, start: 0.3,
    draw(x) {
      const [code, right, prediction] = labs[94].run(x)
      return `<p>Код: (1,5 + ${x}) / 3 ≈ ${display(code)}. Строго больше 0,6? ${right}.</p>
        <p>${code === 0.6 ? 'Равенство оставляет объект слева.' : code > 0.6 ? 'Выбран правый лист.' : 'Выбран левый лист.'} Прогноз: 1 ${code > 0.6 ? '+' : '−'} 0,2 = ${prediction}.</p>`
    },
  })
  experiments.set(98, {
    question: 'Обучение неизменно: [1, 2, 3]. Меняй только проверочное число. Может ли из-за него измениться преобразование первой обучающей точки?',
    label: 'Проверочное число', min: 2, max: 100, start: 100,
    draw(x) {
      const training = [1, 2, 3]
      const total = training.reduce((a, b) => a + b, 0)
      const center = total / training.length
      const leaked = (total + x) / (training.length + 1)
      return `<p>Только обучение: центр ${total} / 3 = ${center}. Первая точка: 1 − ${center} = ${1 - center}. Проверка: ${x} − ${center} = ${x - center}.</p>
        <p>С утечкой: центр (${total} + ${x}) / 4 = ${leaked}. Первая точка: 1 − ${leaked} = ${1 - leaked}. Проверка: ${x} − ${leaked} = ${x - leaked}.</p>
        <p>${center === leaked ? 'Центры совпали случайно: проверочное число равно среднему обучения. Сдвинь его на единицу, чтобы обнаружить утечку.' : 'Только при утечке отложенное число меняет первую обучающую точку. Правильный центр остаётся равным 2.'}</p>`
    },
  })
  experiments.set(99, {
    question: 'Меняй число ошибок k = 1 на второй внутренней группе. Когда изменится выбор? Сначала сравни суммы. Внешние ошибки для выбора недоступны.',
    label: 'Ошибки на второй группе', min: 0, max: 4, start: 2,
    draw(x) {
      const [[first, second], k, error] = labs[99].run(x)
      return `<p>k = 1: 1 + ${x} = ${first}. Для k = 3: 2 + 1 = ${second}.</p>
        <p>${first === second ? 'Ничья. Оставляем первый вариант по заранее принятому правилу.' : 'Выбираем меньшую сумму.'} Фиксируем k = ${k}.</p>
        <p>Теперь открываем внешнюю проверку. Число ошибок: ${error}. ${k === 3 ? 'Даже если другой вариант на ней лучше, повторный выбор превратит эту проверку в часть настройки.' : 'Внешняя оценка относится к уже выбранной настройке.'}</p>`
    },
  })
  experiments.set(101, {
    question: 'Первый кандидат стоит в точке 1. Передвинь второй через ноль. Всегда ли точка с большей координатой дальше от нуля?',
    label: 'Второй кандидат', min: -5, max: 5, start: -3,
    draw(x) {
      const [[first, second], chosen] = labs[101].run(x)
      return `<p>Первый кандидат: 1² = ${first}. Второй: (${x})² = ${second}. Выбранная координата: ${chosen}.</p>
        <p>${first === second ? 'Расстояния равны. По условию остаётся первый кандидат.' : x < -1 ? 'Отрицательная координата меньше единицы, но по модулю больше. Сравнение самих координат выбрало бы не тот центр.' : 'Знак задаёт сторону, а расстояние до нуля определяется модулем.'}</p>`
    },
  })
  experiments.set(103, {
    question: 'К точкам 0 и 10 добавь третью. Доступны два центра. Найди положение, где даже лучшее разбиение оставит ненулевую ошибку.',
    label: 'Координата третьей точки', min: 0, max: 10, start: 0,
    draw(x) {
      const left = x ** 2 / 2, right = (10 - x) ** 2 / 2
      const gap = Math.min(x, 10 - x)
      return `<p>Объединим ${x} с 0: центр ${x / 2}, сумма квадратов ${left}. Объединим с 10: центр ${(x + 10) / 2}, сумма ${right}.</p>
        <p>Одиночная точка совпадает со своим центром. В ближайшей паре каждое расстояние равно ${gap / 2}.</p>
        <p><b>Минимум: 2 × ${gap / 2}² = ${Math.min(left, right)}.</b> ${left === right ? 'Оба разбиения равноценны.' : gap ? 'Три разных положения невозможно покрыть двумя центрами без ошибки.' : 'Два наблюдения совпали. Двух центров снова хватает.'}</p>`
    },
  })
  experiments.set(104, {
    question: 'Передвинь среднюю точку через границу 5. Как изменятся оба центра после одного раунда? Сравни сумму квадратов до и после переноса.',
    label: 'Координата x', min: 0, max: 10, start: 5,
    draw(x) {
      const [[a, b], side, [left, right]] = labs[104].run(x)
      const before = Math.min(a, b) ** 2
      const assigned = side === 'влево' ? left : right
      const after = left ** 2 + (x - assigned) ** 2 + (10 - right) ** 2
      return `<p>Расстояния до 0 и 10: ${a} и ${b}. ${a === b ? 'При ничьей выбираем первый центр.' : 'Выбираем ближайший центр.'} Точка идёт ${side}.</p>
        <p>Группы: ${side === 'влево' ? `[0, ${x}] и [10]` : `[0] и [${x}, 10]`}. Новые средние: ${left} и ${right}.</p>
        <p>Сумма квадратов: ${before} → ${after}. ${before ? 'Две точки одной группы теперь поровну делят расстояние между ними. Два квадрата половин дают половину прежней суммы.' : 'Одинаковые точки уже совпадали с центром. Перемещать его не нужно.'}</p>`
    },
  })
  experiments.set(107, {
    question: 'Возьми x = 2. У точек [±2, 0] и [0, ±2] одинаковый разброс по X и Y. Может ли поворот оси дать больше?',
    label: 'Угол оси в градусах', min: 0, max: 90, step: 5, start: 0,
    draw(angle) {
      const radians = angle * Math.PI / 180
      const horizontal = angle === 90 ? 0 : 2 * Math.cos(radians)
      const vertical = 2 * Math.sin(radians)
      const projections = [horizontal, -horizontal, vertical, -vertical]
      const spread = projections.reduce((sum, value) => sum + value ** 2, 0)
      return `<p>Проекции двух горизонтальных точек: ±${display(horizontal)}. Двух вертикальных: ±${display(vertical)}.</p>
        <p>Сумма квадратов: 2 × ${display(horizontal)}² + 2 × ${display(vertical)}² ≈ ${display(spread)}.</p>
        <p>При повороте одна пара теряет ровно столько, сколько получает другая: 8 × (cos² α + sin² α) = 8. Здесь любая ось подходит. Для наклонного облака одной ничьей по X и Y недостаточно: нужно проверить ещё и ковариацию.</p>`
    },
  })
  experiments.set(109, {
    question: 'Как в Rust, центр обучения [2,5; 2,5], ось — диагональ [1, 1] / √2. Сдвигай точку поперёк оси. Какие разные точки сожмутся в одну координату?',
    label: 'Сдвиг d для точки [3 + d, 3 − d]', min: -2, max: 2, step: 0.5, start: 1,
    draw(offset) {
      const { plot, line, dot, label } = courseUI.svg
      const point = [3 + offset, 3 - offset]
      const projection = (point[0] - 2.5 + point[1] - 2.5) / Math.SQRT2
      const restored = 2.5 + projection / Math.SQRT2
      const lost = point.map(value => value - restored)
      const error = lost[0] ** 2 + lost[1] ** 2
      const original = `Исходная ${display(point)}`
      const recovered = `Восстановленная ${display([restored, restored])}`
      const chart = plot(320, 254,
        line(60, 222, 260, 22, '#3047ac', 3) +
        line(160, 122, 160 + 40 * offset, 122 + 40 * offset, '#913412', 3, '5 3') +
        dot(160, 122, '#3047ac', 8) +
        dot(160 + 40 * offset, 122 + 40 * offset, '#913412', 5) +
        label(12, 18, original, '#913412', 'start', 15) +
        label(308, 245, recovered, '#3047ac', 'end', 15),
        '', `${original}. ${recovered}. Пунктир показывает потерянное смещение.`)
      return `${chart}<p>Координата: (${point[0]} − 2,5 + ${point[1]} − 2,5) / √2 ≈ ${display(projection)}. Возвращаем сдвиг вдоль оси и добавляем центр: ${display([restored, restored])}.</p>
        <p>Потерянный вектор: ${display(lost)}. Квадрат ошибки: ${error}. ${offset === 0 ? 'Точка лежит на оси и восстанавливается точно.' : 'Сдвиги по двум осям взаимно уничтожаются в сумме. По одной координате нельзя восстановить d.'}</p>`
    },
  })
  experiments.set(113, {
    question: 'Увеличь x с 2 до 4. Когда вычисление наклона через сохранённый выход даст ноль? Сравни с формулой через аргумент tanh.',
    label: 'Вход x', min: 0, max: 4, step: 0.25, start: 2,
    draw(x) {
      const [t, y, slope, gradient] = labs[113].run(x)
      const direct = 1 - y * y
      return `<p>t = 2x² = ${t}. Значение tanh(t) в памяти: ${y}.</p>
        <p>Через выход: 1 − y² = ${display(direct)}. Через аргумент: q = exp(−2t), наклон 4q/(1+q)² = ${display(slope)}.</p>
        <p><b>Производная по x: ${4 * x} × ${display(slope)} ≈ ${display(gradient)}.</b> ${direct === 0
          ? 'Выход округлился до 1. Вычитание потеряло малый наклон, вторая формула его сохранила.'
          : x === 0 ? 'Здесь ноль даёт множитель 4x, а наклон самой tanh равен 1.' : 'Оба способа пока дают ненулевой наклон. Сравни их при большем x.'}</p>`
    },
  })
  experiments.set(115, {
    question: 'Можно ли одной поправкой веса сдвинуть прогнозы для входов −2 и 2 на одну и ту же величину +1? Сравни с прибавлением единицы к смещению.',
    label: 'Поправка веса', min: -1, max: 1, step: 0.1, start: 0.5,
    draw(delta) {
      return `<p>Изменение прогноза равно входу, умноженному на поправку веса.</p>
        <p>Для −2: ${display(-2 * delta)}. Для 2: ${display(2 * delta)}.</p>
        <p><b>${delta ? 'Сдвиги противоположны.' : 'Оба сдвига нулевые.'}</b> При замене смещения 1 на 2 оба прогноза вырастут на 1 при любом входе.</p>`
    },
  })
  experiments.set(117, {
    question: 'У двух линейных нейронов одинаковые входные веса 1. Первый выходной вес равен 1, второй — b. Для примеров (вход, цель) = (1, 0) и (2, 1) сделай шаг 0,1. Когда входные веса разойдутся?',
    label: 'Второй выходной вес b', min: 0, max: 1, step: 0.1, start: 1,
    draw(b) {
      const predictions = [1 + b, 2 * (1 + b)]
      const contributions = [predictions[0], (predictions[1] - 1) * 2]
      const first = (contributions[0] + contributions[1]) / 2
      const second = b * first
      return `<p>Прогноз = вход × (1 + b). Получаем ${display(predictions)}. Для потери ½(прогноз − цель)² умножаем ошибку на вход и на выходной вес пути.</p>
        <p>Первый путь: (${display(contributions[0])} + ${display(contributions[1])}) / 2 = ${display(first)}. Второй: ${b} × ${display(first)} = ${display(second)}.</p>
        <p>Из единицы вычитаем 0,1 градиента. Новые веса: ${display([1 - 0.1 * first, 1 - 0.1 * second])}. ${b === 1 ? 'Пути симметричны: обновления совпали.' : b === 0 ? 'Выход второго нейрона отключён. К его входному весу не проходит градиент.' : 'Обратные сигналы различаются, хотя до шага оба нейрона давали одинаковые отклики.'}</p>`
    },
  })
  experiments.set(118, {
    question: 'При весе 1 два примера дают градиенты 2 и 4. Повтори эту пару несколько раз в одном пакете, затем сделай один шаг 0,1. Должно ли повторение менять шаг для средней потери?',
    label: 'Число копий пары', min: 1, max: 5, start: 1,
    draw(copies) {
      const count = 2 * copies
      const total = (2 + 4) * copies
      const mean = total / count
      return `<p>В пакете ${count} примеров. Сумма: ${copies} × (2 + 4) = ${total}. Среднее: ${total} / ${count} = ${mean}.</p>
        <p>По среднему: 1 − 0,1 × ${mean} = ${display(1 - 0.1 * mean)}. По сумме: 1 − 0,1 × ${total} = ${display(1 - 0.1 * total)}.</p>
        <p>Повторение не добавило информации. Для средней потери шаг остался прежним. Для суммы он растёт вместе с числом копий, если не уменьшить скорость обучения.</p>`
    },
  })
  experiments.set(122, {
    question: 'Первые координаты строк А и Б равны 1 и 3. К А прибавляем 2. Что нужно прибавить к Б, чтобы разность осталась прежней?',
    label: 'Прибавка к Б', min: -3, max: 4, start: 0,
    draw(delta) {
      return `<p>А: 1 + 2 = 3. Б: 3 + (${delta}) = ${3 + delta}.</p>
        <p>Новая разность Б − А: ${3 + delta} − 3 = ${delta}. Исходная: 3 − 1 = 2.</p>
        <p><b>${delta === 2 ? 'Сдвиг общий, он сократился.' : 'Прибавки различаются.'}</b> При broadcasting один вектор применяется ко всем строкам.</p>`
    },
  })
  experiments.set(123, {
    question: 'Для квадрата в точке 3 правильная производная равна 6. Уменьшай шаг h от 10⁻⁴. Всегда ли центральная разность становится точнее?',
    label: 'Показатель n в h = 10⁻ⁿ', min: 1, max: 18, start: 4,
    draw(n) {
      const step = Number(`1e-${n}`)
      const left = 3 - step, right = 3 + step
      const change = right * right - left * left
      const slope = change / (2 * step)
      const error = Math.abs(slope - 6)
      return `<p>h = ${step.toExponential()}. В памяти 3 − h = ${left}, 3 + h = ${right}.</p>
        <p>Разность квадратов ≈ ${display(change)}. Делим на 2h: наклон ≈ ${slope}. Модуль ошибки ≈ ${display(error)}.</p>
        <p>${left === right ? 'Обе пробы округлились до 3. Разность равна нулю, но производная не исчезла. Увеличь шаг.' : 'Для квадрата в точной арифметике разность равна 12h при любом h. В памяти близкие числа округляются, а деление на малое 2h усиливает ошибку.'}</p>`
    },
  })
  experiments.set(127, {
    question: 'На первом шаге Adam оставь ε = 10⁻⁸, как в Rust. Уменьшай положительный градиент g. Когда его величина начнёт заметно влиять на шаг?',
    label: 'Показатель n в g = 10⁻ⁿ', min: 0, max: 12, start: 4,
    draw(n) {
      const gradient = Number(`1e-${n}`)
      const direction = gradient / (gradient + 1e-8)
      return `<p>g = ${display(gradient)}. После поправки моментов направление равно g / (|g| + ε) ≈ ${display(direction)}. Вес после шага: 1 − 0,01 × ${display(direction)} ≈ ${display(1 - 0.01 * direction)}.</p>
        <p>${n === 8 ? 'Градиент равен ε. Знаменатель вдвое больше числителя, поэтому шаг уменьшился вдвое.' : n < 8 ? 'Градиент больше ε. Чем больше разрыв, тем ближе направление к единице.' : 'В знаменателе преобладает ε. Направление приближается к нулю вместе с градиентом.'} При g = 0 добавка защищает от деления 0 / 0.</p>`
    },
  })
  const schedule = {
    question: 'Соедини два расписания из Rust. За 2 интервала поднимаемся от 0 до 0,1. Затем за 4 интервала опускаемся до 0,02. Где начинается отсчёт для косинуса?',
    label: 'Общий номер шага', min: 0, max: 7, start: 2,
    draw(step) {
      const { plot, line, dot, label } = courseUI.svg
      const rates = Array.from({ length: 8 }, (_, i) =>
        i <= 2 ? 0.1 * i / 2 : 0.02 + 0.08 * (1 + Math.cos(Math.PI * Math.min(i - 2, 4) / 4)) / 2)
      const X = i => 56 + 35 * i
      const Y = rate => 160 - rate * 1300
      const ink = '#203354', blue = '#3047ac', teal = '#067364'
      const chart = plot(330, 200,
        [0, 0.02, 0.06, 0.1].map(rate =>
          line(52, Y(rate), 310, Y(rate), '#c3cbe3') + label(46, Y(rate) + 5, display(rate), ink, 'end', 15)).join('') +
        rates.map((rate, i) => {
          const color = i <= 2 ? blue : teal
          return (i ? line(X(i - 1), Y(rates[i - 1]), X(i), Y(rate), color, 3) : '') +
            dot(X(i), Y(rate), color, 4) + label(X(i), 186, String(i), ink, 'middle', 15)
        }).join('') + dot(X(step), Y(rates[step]), '#953c0b', 7),
        '', `Скорость обучения по шагам от 0 до 7: ${display(rates)}. Выбран шаг ${step}.`)
      const phase = step < 2 ? `Разогрев: 0,1 × ${step}/2.`
        : step === 2 ? 'Пик. Для косинуса это начало: прошло 0 интервалов.'
        : step >= 6 ? 'Достигнут минимум. Фиксируем долю пути на 1, иначе косинус снова начнёт расти.'
        : `После пика прошло ${step} − 2 = ${step - 2}. Доля пути ${step - 2}/4. К минимуму 0,02 прибавляем 0,08 × (1 + cos(π × ${step - 2}/4)) / 2.`
      return `${chart}<p>Шаг ${step}. ${phase}</p><p>Скорость обучения: ${display(rates[step])}. При градиенте 2 обычный SGD вычтет из веса ${display(2 * rates[step])}.</p>`
    },
  }
  experiments.set(330, schedule)
  experiments.set(293, { ...schedule, start: 4 })
  experiments.set(167, {
    question: 'Теперь меняй первую координату вместо второй. Посмотри на первый столбец матрицы [1, 0, 1]. Почему на одно изменение входа реагируют две координаты запроса?',
    label: 'Первая координата входа', min: -3, max: 5, start: 1,
    draw(first) {
      const input = [first, 2, 3], query = projectQuery(input)[2]
      return `<p>Вход ${display(input)} → Q = ${display(query)}.</p>
        <p>Первая строка копирует ${first}, вторая берёт половину от 2. Третья складывает ${first} и 3. Изменились бы только те строки, у которых первый коэффициент ненулевой.</p>
        <p>Для ключа [1, 1, −1] из Rust получаем ${query[0]} + ${query[1]} − ${query[2]} = ${dot(query, [1, 1, -1])}. Первый и третий вклады меняются в противоположные стороны и компенсируются.</p>`
    },
  })
  experiments.set(168, {
    question: 'Оставь Q = [1, 1, 4], меняй последнюю координату ключа [1, 2, 0]. При каком значении сумма станет нулевой, хотя ни один вектор не нулевой?',
    label: 'Третья координата ключа', min: -2, max: 2, step: 0.25, start: 0,
    draw(last) {
      const q = labs[167].run(2)[2], score = dot(q, [1, 2, last])
      return `<p>Оценка: 1 + 2 + (${4 * last}) = ${score}.</p>
        <p>${score === 0 ? 'Последний вклад −3 погасил первые два. Нулевая оценка до softmax не исключает ключ.' : `Чтобы погасить сумму 3, нужно 4 × x = −3. ${last === 0 ? 'Сейчас самая большая координата Q ничего не добавляет.' : 'Изменение ключа на ¼ меняет оценку на единицу.'}`}</p>`
    },
  })
  experiments.set(169, {
    question: 'Верни значения из Rust: [1, 0, 0], [0, 2, 0], [0, 0, 4]. Меняй долю средней позиции, оставшуюся массу дели поровну между крайними. Когда контекст совпадёт со вторым значением?',
    label: 'Доля второй позиции', min: 0, max: 1, step: 0.05, start: 0.5,
    draw(middle) {
      const side = (1 - middle) / 2, weights = [side, middle, side]
      const context = mix([[1, 0, 0], [0, 2, 0], [0, 0, 4]], weights)
      return `<p>Доли: ${display(weights)}. Контекст: ${display(context)}.</p>
        <p>${middle === 1 ? 'Весь вес отдали второй позиции. Остальные значения больше не участвуют.' : 'У крайних позиций равные доли. Но справа число 4 вместо 1, поэтому третья координата вчетверо больше первой.'} В прогнозе выше менялось само значение, здесь — только веса.</p>`
    },
  })
  experiments.set(170, {
    question: 'Сравни две сырые оценки 0 и 4. При ширине 2 это соответствует ключам [0, 0] и [2, 2] для запроса [1, 1] из Rust. Добавляй нулевые координаты. Что изменит делитель √d при прежней сумме?',
    label: 'Ширина ключа d', min: 2, max: 64, start: 2,
    draw(width) {
      const scaled = 4 / Math.sqrt(width)
      return `<p>Оценка второго ключа: 4 / √${width} ≈ ${scaled.toFixed(4)}.</p>
        <p>Его вес без деления: ${soft([0, 4])[1].toFixed(4)}. После деления: ${soft([0, scaled])[1].toFixed(4)}.</p>
        <p>Ключей по-прежнему два. Лидер тот же, его доля приблизилась к ½. Здесь новые произведения равны нулю специально, чтобы увидеть действие одного делителя.</p>`
    },
  })
  experiments.set(171, {
    question: 'К оценкам [0, 1] прибавь один и тот же сдвиг. Сравни прямой расчёт и вычитание максимума. Что происходит при сдвигах +1000 и −1000?',
    label: 'Общий сдвиг', min: -1000, max: 1000, step: 10, start: 1000,
    draw(shift) {
      const scores = [shift, shift + 1], raw = scores.map(value => Math.exp(value))
      const denominator = raw[0] + raw[1]
      const direct = !Number.isFinite(denominator) ? 'переполнение экспоненты или суммы' : !denominator ? 'обе экспоненты округлились до нуля, делить нельзя' : display(raw.map(value => value / denominator))
      return `<p>Оценки ${display(scores)}. Напрямую: ${direct}.</p>
        <p>Вычитаем ${scores[1]} из обеих оценок: [−1, 0]. Устойчивые доли: ${display(soft(scores))}.</p>
        <p>Одна экспонента теперь точно равна 1, другая не больше 1. Разность оценок сохранилась, поэтому не меняется и отношение долей.</p>`
    },
  })
  experiments.set(300, {
    question: 'Для логитов 0 и ln 3 зафиксируй пробу 0,2. Первый вариант выбираем, только если проба меньше его вероятности. Может ли выбор измениться при том же лидере?',
    label: 'Температура T', min: 0.1, max: 3, step: 0.1, start: 1,
    draw(temperature) {
      const probabilities = labs[300].run(temperature)[2]
      return `<p>Доли: ${display(probabilities)}. Проба 0,2 → ${0.2 < probabilities[0] ? 'первый' : 'второй'} вариант.</p>
        <p>Второй вариант вероятнее при каждой из этих температур. ${probabilities[0] > 0.2 ? 'Но проба попала в первый интервал.' : 'При охлаждении первый интервал стал слишком коротким для этой пробы.'} Жадный выбор всегда вернул бы второй вариант.</p>`
    },
  })
  experiments.set(324, {
    question: 'Оставь k = 2 в двух наборах Rust. Сдвигай одну и ту же пробу по интервалам. Почему при 0,75 получаются разные ранги? Нумерация с нуля.',
    label: 'Проба', min: 0, max: 0.99, step: 0.01, start: 0.75,
    draw(probe) {
      const row = masses => {
        const [first, second] = renorm(2, masses)
        return `<p>${display(masses.map(value => value / 100))} → ${display([first, second])}. Ранг: ${probe < first ? 0 : 1}.</p>`
      }
      return row([60, 30, 10]) + row([85, 10, 5]) +
        '<p>Первый интервал заканчивается на 60/90 или 85/95. Правая граница принадлежит следующему интервалу. Ранг 2 недоступен: третий кандидат уже исключён.</p>'
    },
  })
  experiments.set(301, {
    question: 'Сравни два набора Rust при одном пороге top-p. Перейди с 0,90 на 0,91 и с 0,95 на 0,96. В какой момент к выбору подключается третий кандидат?',
    label: 'Порог p', min: 0.01, max: 1, step: 0.01, start: 0.9,
    draw(p) {
      const row = masses => {
        const cumulative = masses.map((_, i) => masses.slice(0, i + 1).reduce((a, b) => a + b, 0))
        const count = 1 + cumulative.findIndex(total => total >= Math.round(100 * p))
        return `<p>Доли в сотых: ${display(masses)}. Накоплено: ${display(cumulative)}. Кандидатов: ${count}. После нормировки: ${display(renorm(count, masses))}.</p>`
      }
      return row([60, 30, 10]) + row([85, 10, 5]) +
        '<p>Равенства достаточно. В этих примерах суммируем целые сотые: 60 + 30 = 90. Сложение 0,6 и 0,3 в f64 дало бы 0,8999999999999999 и могло бы ошибочно расширить набор.</p>'
    },
  })
  experiments.set(172, {
    question: 'У позиции 1 видны оценки 0 и 1. Третья оценка относится к будущему. Увеличь её до 1000. Почему опасно вычитать максимум по всей строке, а затем исключать будущее?',
    label: 'Оценка будущей позиции', min: 0, max: 1000, step: 10, start: 10,
    draw(future) {
      const visible = [0, 1], maximum = Math.max(...visible, future)
      const terms = visible.map(score => Math.exp(score - maximum))
      const total = terms[0] + terms[1]
      return `<p>Общий максимум: ${maximum}. Разрешённые экспоненты: ${terms.map(v => v.toExponential(3)).join(' и ')}.</p>
        <p>${total === 0 ? 'Обе округлились до нуля. Перенормировка невозможна: пришлось бы делить на ноль.' : `После удаления будущего и деления на оставшуюся сумму: ${display(terms.map(v => v / total))}.`}</p>
        <p>Если сначала исключить будущее, максимум равен 1. Доли: ${display([...soft(visible), 0])}. При любом положении ползунка одна разрешённая экспонента равна 1.</p>`
    },
  })
  experiments.set(173, {
    question: 'Во втором примере Rust запрос [1, 0] сравнивается с ключами [1, 0] и [x, 1]. Они передают значения [2, 0, 4] и [0, 6, 4]. Меняй только x. Почему третья координата контекста не меняется?',
    label: 'Первая координата второго ключа', min: -3, max: 5, step: 0.25, start: 1,
    draw(x) {
      const [raw, scaled, weights, context] = attention([1, 0], [[1, 0], [x, 1]], [[2, 0, 4], [0, 6, 4]])
      return `<p>Суммы произведений: ${display(raw)}. После деления на √2: ${display(scaled)}. Доли: ${display(weights)}.</p>
        <p>Контекст: ${display(context)}. ${x === 1 ? 'Ключи разные, но запрос не замечает вторую координату. Получилось среднее двух значений.' : `Больше веса у ${x > 1 ? 'второй' : 'первой'} позиции.`}</p>
        <p>Оба источника передают 4 в третьей координате. Получаем 4 × (w₁ + w₂) = 4. Ширина ключа определила делитель, а ширина значения — длину ответа.</p>`
    },
  })
  experiments.set(174, {
    question: 'У значений [1, 3, 5] измени только среднее. Прочитай второй столбец весов сверху вниз. Как изменится каждый выход? Затем запрети смотреть в будущее.',
    label: 'Изменение среднего значения', min: -6, max: 6, start: 1,
    draw(delta) {
      const values = [1, 3 + delta, 5]
      const column = contextRows.map(row => row[1])
      const masked = contextRows.map((row, i) => {
        const prefix = row.slice(0, i + 1)
        return dot(prefix, values) / sum(prefix)
      })
      return `<p>Значения: ${display(values)}. Второй столбец: ${display(column)}. Изменения выходов: ${display(scale(column, delta))}.</p>
        <p>Без маски: ${display(labs[174].run(values[1])[2])}. С причинной маской: ${display(masked)}.</p>
        <p>Первой позиции теперь доступно только значение 1. После перенормировки его вес равен 1. У остальных строк справа от диагонали уже стояли нули или строка закончилась.</p>`
    },
  })
  experiments.set(337, {
    question: 'Зафиксируй веса [0,9; 0,1] и второе значение 10. Меняй первое значение. Сравни три действия: оставить его, заменить нулём или исключить позицию до softmax.',
    label: 'Первое значение', min: -10, max: 10, start: 0,
    draw(first) {
      const contributions = [9 * first / 10, 1]
      return `<p>Вклады: ${display(contributions)}. Сумма: ${display(sum(contributions))}.</p>
        <p>При замене нулём: 0,9 × 0 + 0,1 × 10 = 1. При исключении: у второго источника весь вес, результат 10.</p>
        <p>${first === 10 ? 'Оба значения одинаковы. Удаление первой позиции не меняет сумму, хотя её прямой вклад равен 9.' : first === 0 ? 'Прямой вклад равен нулю, но удаление позиции меняет результат на 9.' : 'Изменение первого значения на единицу сдвигает сумму на 0,9. При удалении меняются и сами веса.'}</p>`
    },
  })
  experiments.set(175, {
    question: 'Возьми вход [1, 2] и поправку [0,2; −0,5] из Rust. Умножь поправку на коэффициент. Сравни сложение с заменой входа. Что останется при коэффициенте 0?',
    label: 'Коэффициент поправки', min: -2, max: 4, step: 0.25, start: 1,
    draw(factor) {
      const update = scale([0.2, -0.5], factor), output = add([1, 2], update)
      return `<p>При замене: ${display(update)}. При сложении: ${display(output)}.</p>
        <p>${factor === 0 ? 'Ветвь отключена. Замена стёрла вход, а сложение сохранило его.' : factor === 4 ? 'Вторая поправка равна −2 и компенсирует исходную двойку. Прямой путь не гарантирует, что каждое число сохранится.' : 'Вычти результат замены из суммы по координатам. Разность равна [1, 2] при любом коэффициенте.'}</p>`
    },
  })
  experiments.set(275, {
    question: 'В Rust внимание к входу [1, 2] добавляет [1, −1]. Ослабь эту поправку. Сравни пересчёт MLP с попыткой сохранить её старый вклад [−0,5; 1].',
    label: 'Коэффициент внимания', min: 0, max: 2, step: 0.1, start: 1,
    draw(factor) {
      const intermediate = add([1, 2], [factor, -factor])
      const update = [-0.25 * intermediate[0], relu(intermediate[1])]
      return `<p>После внимания: ${display(intermediate)}. MLP берёт −¼ первой координаты и ReLU второй: ${display(update)}.</p>
        <p>С пересчётом: ${display(add(intermediate, update))}. Со старой поправкой: ${display(add(intermediate, [-0.5, 1]))}.</p>
        <p>${factor === 1 ? 'Пока вход MLP прежний, оба способа совпадают. Сдвинь ползунок влево до нуля.' : 'Изменение внимания дошло до выхода дважды: по прямому пути и через новый вход MLP.'}</p>`
    },
  })
  experiments.set(176, {
    question: 'Сближай координаты [1, 1 + Δ]. Сравни нормировку с ε = 0,00001 и без ε. Почему при Δ = 0,002 результат уже далёк от [−1, 1]?',
    label: 'Разность Δ в тысячных', min: 0, max: 20, start: 2,
    draw(thousandths) {
      const gap = thousandths / 1000, variance = (gap / 2) ** 2
      const [, , divisor, result] = labs[176].run(1 + gap)
      return `<p>Δ = ${display(gap)}. Дисперсия (Δ/2)² = ${variance.toFixed(8)}. Делитель с ε: ${divisor.toFixed(7)}.</p>
        <p>С ε: ${display(result)}. Без ε: ${gap ? '[−1, 1]' : 'деление 0/0 не определено'}.</p>
        <p>${!gap ? 'Оба отклонения равны нулю. С ε делитель положителен, поэтому выход нулевой.' : variance < 1e-5 ? 'Дисперсия меньше ε. Добавка под корнем заметно увеличивает делитель и уменьшает оба отклонения по модулю.' : 'Дисперсия больше ε. При дальнейшем увеличении разности влияние добавки ослабевает.'}</p>`
    },
  })
  experiments.set(322, {
    question: 'Прибавь одно число к обеим координатам [1, 3]. Ветвь всегда возвращает нули. Какой из двух блоков передаст общий сдвиг дальше?',
    label: 'Общий сдвиг', min: -10, max: 10, start: 0,
    draw(shift) {
      const input = [1 + shift, 3 + shift], normalized = ln(input)
      return `<p>Вход: ${display(input)}. Среднее: ${mean(input)}. После центрирования: [−1, 1].</p>
        <p>Pre-norm: ветвь читает ${display(normalized)}, но к исходной строке прибавляет нули. Выход: ${display(input)}.</p>
        <p>Post-norm: нормализуем всю сумму. Выход: ${display(normalized)}. Среднее сдвинулось вместе с входом, поэтому отклонения не изменились.</p>`
    },
  })
  experiments.set(177, {
    question: 'В Rust две позиции [1, 2] и [1, x] проходят одну сеть. Она считает 0,5 − 0,2x и 0,3 + 0,4x для второй позиции, затем применяет ReLU. Когда отключится первый нейрон?',
    label: 'Второй признак второй позиции', min: -3, max: 5, step: 0.25, start: 2,
    draw(x) {
      const linear = value => [(5 - 2 * value) / 10, (3 + 4 * value) / 10]
      const row = linear(x)
      return `<p>Первая позиция после ReLU: ${display(linear(2).map(relu))}. Вторая до ReLU: ${display(row)}. После: ${display(row.map(relu))}.</p>
        <p>${x === 2.5 ? 'При x = 2,5 первая сумма точно равна нулю.' : 'Первый отклик положителен только при x < 2,5.'} Веса общие, но изменения второй строки не передаются первой. Для обмена между позициями нужно внимание или другая операция смешивания.</p>`
    },
  })
  experiments.set(178, {
    question: 'Пройди трёхмерный блок Rust для каждой позиции из 173. Сравни выход FFN с суммой перед второй нормализацией. Где сохранилось отрицательное число?',
    label: 'Позиция с нуля', min: 0, max: 2, start: 0,
    draw(position) {
      const input = states[position], context = causal(position)[3]
      const [first, normalized, update, second, output] = postNormBlock(input, context)
      const rounded = row => display(row.map(value => +value.toFixed(3)))
      const negative = normalized.findIndex(value => value < -0.001)
      return `<p>Вход ${rounded(input)} + контекст ${rounded(context)} → ${rounded(first)}.</p>
        <p>LayerNorm: ${rounded(normalized)}. FFN: ${rounded(update)}. Вторая сумма: ${rounded(second)}.</p>
        <p>Выход после LayerNorm: ${rounded(output)}.</p>
        <p>В координате ${negative} (с нуля) ReLU вернула 0, а прямой путь передал ${normalized[negative].toFixed(3)}. Это число участвует в расчёте среднего всей строки. Округление только для вывода.</p>`
    },
  })
  experiments.set(204, {
    question: 'Чем собирают проекты Rust? Проверь четыре фразы. Программа узнаёт только обороты «Cargo для сборки» и «Сборщик Cargo». Когда она пропустит подходящий ответ?',
    label: 'Номер фрагмента', min: 1, max: 4, start: 1,
    draw(index) {
      const text = ['Rust использует Cargo для сборки проектов.', 'Cargo скачивает зависимости.', 'Сборщик Cargo', 'Проекты собирают через Cargo.'][index - 1]
      const found = text.includes('Cargo для сборки') || text.includes('Сборщик Cargo')
      return `<p>Контекст: «${text}»</p><p>Ответ программы: ${found ? 'Cargo' : 'нет ответа'}.</p>
        <p>${found ? 'Нашёлся один из двух заданных оборотов. Проверь теперь фрагменты 2 и 4.' : index === 2 ? 'Название инструмента есть, но фраза говорит о зависимостях. Отказ уместен.' : 'Фраза говорит о сборке, но другими словами. Точное совпадение пропустило подтверждение.'}</p>`
    },
  })
  experiments.set(205, {
    question: 'Три фрагмента по убыванию оценки занимают 90, 40 и 10 токенов. Берём подряд, целиком, до первого непоместившегося. Почему при бюджете 100 остаётся свободное место?',
    label: 'Токенов на источники', min: 0, max: 150, start: 100,
    draw(budget) {
      const sizes = [90, 40, 10]
      let remaining = budget, taken = 0
      for (const size of sizes) {
        if (size > remaining) break
        remaining -= size
        taken++
      }
      return `<p>Взяли фрагментов: ${taken}. Занято ${budget - remaining} из ${budget} токенов. Осталось: ${remaining}.</p>
        <p>${taken === sizes.length ? 'Все три фрагмента помещаются.' : `Следующему фрагменту нужно ${sizes[taken]} токенов. ${remaining >= 10 ? 'Последний фрагмент поместился бы, но для этого пришлось бы пропустить более высокий результат. Наше правило не допускает пропусков.' : 'Даже самый короткий из оставшихся фрагментов не помещается.'}`}</p>
        <p>Ограничение «взять два фрагмента» потребовало бы 90 + 40 = 130 токенов. Число фрагментов само по себе не гарантирует соблюдение бюджета.</p>`
    },
  })
  experiments.set(206, {
    question: 'Источник docs/rust/cargo: «Cargo собирает проект». Приложим один и тот же ID к трём ответам. В каком из них ссылка подтверждает только часть утверждений?',
    label: 'Вариант ответа', min: 1, max: 3, start: 1,
    draw(index) {
      const statements = ['Cargo собирает проект.', 'Cargo собирает проект. Cargo всегда быстрее.', 'Cargo появился вчера.'][index - 1]
      const claims = statements.split('.').filter(Boolean)
      const supported = claims.filter(s => s.trim() === 'Cargo собирает проект').length
      return `<p>«${statements}» [источник: docs/rust/cargo]</p>
        <p>Ссылка приложена. Подтверждено утверждений: ${supported} из ${claims.length}.</p>
        <p>${index === 1 ? 'Единственное утверждение повторяет текст источника.' : index === 2 ? 'Сборка подтверждена, сравнения скорости нет. Удали вторую фразу или найди для неё отдельное подтверждение.' : 'В источнике нет даты. Наличие ID не заменяет проверку содержания.'}</p>`
    },
  })
  experiments.set(207, {
    question: 'Запрос о редкой книге. Фрагмент А про общий срок получил 0,9, Б про исключение — 0,6. Передай на проверку все фрагменты с баллом не ниже порога. Какой порог отсекает подтверждение?',
    label: 'Порог', min: 0, max: 1, step: 0.05, start: 0.6,
    draw(threshold) {
      const selected = corpus.filter((_, i) => [0.9, 0.6][i] >= threshold)
      return `<p>На проверке: ${selected.join(' ') || 'нет фрагментов'}.</p>
        <p>${selected.includes(corpus[1]) ? 'Срок для редких книг подтверждён: 7 дней. На границе 0,6 исключение ещё проходит.' : selected.length ? 'Остался только общий срок. Высокая оценка А не подтверждает условие для редких книг. Отказываемся назвать срок.' : 'Порог выше обоих баллов. Проверять нечего.'}</p>`
    },
  })
  experiments.set(208, {
    type: 'text', label: 'Вопрос к документам Rust', start: 'Как проверяют модель на данных?',
    question: 'Попробуй добавить «зимой», затем спроси «Модель не проверяют на данных?». Берём разные слова длиннее трёх букв. Для цитаты все они должны встретиться в одном документе.',
    draw(text) {
      const docs = [
        ['rust.md', 'Rust использует владение для управления памятью.'],
        ['ml.md', 'Модель обучают на примерах и проверяют на отложенных данных.'],
        ['math.md', 'Градиент указывает направление роста функции.'],
      ]
      const words = s => (s.match(/\p{Alphabetic}+/gu) ?? []).filter(w => [...w].length > 3).map(w => w.toLowerCase())
      const query = [...new Set(words(text))].sort()
      if (!query.length) return '<p>После фильтрации не осталось слов для поиска. Нет подтверждения в локальных документах.</p>'
      const hits = docs.map(([name, body]) => {
        const terms = new Set(words(body))
        return { name, body, missing: query.filter(word => !terms.has(word)) }
      })
      const best = hits.reduce((a, b) => a.missing.length < b.missing.length ? a : b)
      const matched = query.length - best.missing.length
      return `<p>Учитываем: ${esc(query.join(', '))}. Совпало ${matched} из ${query.length}.</p>
        ${best.missing.length ? `<p>Не хватает: ${esc(best.missing.join(', '))}. Нет подтверждения в локальных документах.</p>`
          : `<p>Цитата [${best.name}]: «${best.body}»</p>
            <p>${(text.toLowerCase().match(/\p{Alphabetic}+/gu) ?? []).includes('не') ? 'Слово «не» исчезло при фильтрации. Найденная цитата не доказывает отрицание.' : 'Совпали все учитываемые слова. Прочитай цитату: совпадение слов не проверяет смысл вопроса.'}</p>`}`
    },
  })
  experiments.set(209, {
    question: 'Сигнал 2 и шум −1 имеют разные знаки. Найди долю, при которой смесь равна нулю. Проверь соседние значения: какой вклад меняет знак суммы?',
    label: 'Доля дисперсии сигнала', min: 0, max: 1, step: 0.01, start: 0.2,
    draw(share) {
      const [[a, b], [signal, noise], mixed] = labs[209].run(share)
      return `<p>Множители: ${a.toFixed(4)} и ${b.toFixed(4)}. Сумма квадратов до округления: ${display(a * a + b * b)}.</p>
        <p>Смесь: ${signal.toFixed(4)} − ${Math.abs(noise).toFixed(4)} = ${mixed.toFixed(4)}.</p>
        <p>${mixed === 0 ? 'Вклады погасили друг друга. Из 2√x = √(1 − x) получаем 4x = 1 − x, поэтому x = 0,2.' : mixed < 0 ? 'По модулю сильнее шум. Увеличь долю сигнала, чтобы приблизиться к нулю.' : 'Сильнее сигнал. Уменьши его долю, чтобы приблизиться к нулю.'}</p>`
    },
  })
  experiments.set(210, {
    question: 'Повтори обучение из Rust. Девять пар получаем, независимо перебирая сигнал и шум из [−1, 0, 1]. Проверяем на четырёх других парах из [−0,5; 0,5]. Когда модель начинает выигрывать у прогноза 0?',
    label: 'Шагов обучения', min: 0, max: 200, start: 200,
    draw(steps) {
      const pairs = values => values.flatMap(clean => values.map(noise => [diffusionMix(0.64, clean, noise)[2], noise]))
      const training = pairs([-1, 0, 1]), test = pairs([-0.5, 0.5])
      let weight = 0
      for (let i = 0; i < steps; i++) {
        const gradient = training.reduce((sum, [x, noise]) => sum + 2 * (weight * x - noise) * x, 0) / training.length
        weight -= 0.1 * gradient
      }
      const error = ([x, noise]) => (weight * x - noise) ** 2
      const mse = test.reduce((sum, pair) => sum + error(pair), 0) / test.length
      const rows = test.map(([x, noise]) => `<tr><td>${x.toFixed(1)}</td><td>${noise}</td><td>${(weight * x).toFixed(3)}</td><td>${error([x, noise]).toFixed(4)}</td></tr>`)
      return `<p>Вес: ${weight.toFixed(6)}. На каждом шаге вычитаем 0,1 × среднюю производную квадрата ошибки по весу.</p>
        <table class="pr-pool"><caption>Проверочные пары Rust. x — вход, ε — шум, e — разность прогноза и шума.</caption><thead><tr><th>x</th><th>ε</th><th>Прогноз</th><th>e²</th></tr></thead><tbody>${rows.join('')}</tbody></table>
        <p>MSE: ${mse.toFixed(4)}. У нулевого прогноза 0,2500. ${steps ? 'В среднем стало лучше. Сравни ошибки на входах ±0,1 с исходными 0,25: там стало хуже.' : 'Пока вес равен нулю, оба правила совпадают.'}</p>
        <p>Один вход −0,7 допускает разные цели. В первой строке −0,5 × 0,8 − 0,5 × 0,6 = −0,7. В задаче выше можно взять сигнал −0,125 и шум −1: −0,125 × 0,8 − 1 × 0,6 = −0,7. При том же весе квадрат ошибки для этой пары равен ${error([-0.7, -1]).toFixed(4)}.</p>`
    },
  })
  experiments.set(211, {
    question: 'Сигнал 2, шум −1, как в двух последних примерах Rust. Всегда завышаем оценку шума на 0,2. Сравни доли 0,64 и 0,04. Почему одна и та же ошибка даёт разные результаты?',
    label: 'Доля дисперсии сигнала', min: 0, max: 1, step: 0.01, start: 0.64,
    draw(share) {
      const [[a, b], , mixed] = diffusionMix(share, 2, -1)
      if (!a) return '<p>Смесь равна −1 при любом исходном сигнале. Делить на 0 нельзя. Даже точное знание шума не поможет восстановить сигнал.</p>'
      const recovered = (mixed - b * (-0.8)) / a
      return `<p>Смесь: ${mixed.toFixed(4)}. С точным шумом получаем ${display((mixed + b) / a)}. С оценкой −0,8 получаем ${recovered.toFixed(4)}.</p>
        <p>Ошибка сигнала: ${(recovered - 2).toFixed(4)}. Вычли лишние 0,2 × ${b.toFixed(4)}, затем разделили на ${a.toFixed(4)}.</p>
        <p>${b ? `Модуль ошибки шума умножается на ${b.toFixed(4)} / ${a.toFixed(4)} ≈ ${(b / a).toFixed(4)}. Чем меньше доля сигнала, тем сильнее влияет ошибка.` : 'Шум не попал в смесь. Его оценка не влияет на результат.'}</p>`
    },
  })
  experiments.set(299, {
    question: 'Сохрани семь позиций и один факт X. Сравни полный просмотр и просмотр только краёв. Меняется ли состав контекста при перестановке X?',
    label: 'Индекс X с нуля', min: 0, max: 6, start: 3,
    draw(index) {
      const cells = Array.from({ length: 7 }, (_, i) => i === index ? 'X' : '·')
      const edges = cells.map((value, i) => i < 2 || i > 4 ? value : '—')
      const row = values => `<tr>${values.map(v => `<td>${v}</td>`).join('')}</tr>`
      return `<table class="pr-pool"><caption>Сверху весь вход, снизу видимые позиции. Тире — пропуск.</caption>
        <thead><tr>${cells.map((_, i) => `<th scope="col">${i}</th>`).join('')}</tr></thead><tbody>${row(cells)}${row(edges)}</tbody></table>
        <p>Полный просмотр: ${cells.includes('X') ? 'нашли' : 'пропустили'}. Только края: ${edges.includes('X') ? 'нашли' : 'пропустили'}.</p>
        <p>Все семь записей поместились. ${edges.includes('X') ? 'Факт оказался в одной из четырёх проверяемых позиций.' : 'Факт не потерян при передаче: его пропустило правило чтения.'} Это искусственный читатель, у реальной модели эффект нужно измерять.</p>`
    },
  })
  experiments.set(243, {
    question: 'У вертикальной черты три белых пикселя по центру. Сдвинь её на один столбец. Останется ли она ближе к вертикальному прототипу, чем к горизонтальному?',
    label: 'Столбец черты с нуля', min: 0, max: 2, start: 1,
    draw(column) {
      const { plot, label } = courseUI.svg
      const cells = Array.from({ length: 9 }, (_, i) => i)
      const vertical = col => cells.map(i => +(i % 3 === col))
      const image = vertical(column)
      const prototypes = [vertical(1), cells.map(i => +(Math.floor(i / 3) === 1))]
      const distances = prototypes.map(pattern => pattern.reduce((sum, pixel, i) => sum + (pixel - image[i]) ** 2, 0))
      const grids = [image, ...prototypes].map((pixels, j) =>
        pixels.map((pixel, i) => `<rect x="${12 + 108 * j + 29 * (i % 3)}" y="${7 + 29 * Math.floor(i / 3)}" width="27" height="27" fill="${pixel ? 'white' : '#203354'}" stroke="#647ba9"/>`).join('') +
        label(54 + 108 * j, 114, ['Вход', 'Образец А', 'Образец Б'][j], '#203354', 'middle', 15)).join('')
      return plot(324, 127, grids, '', `Вертикальная черта в столбце ${column}. А — вертикаль по центру, Б — горизонталь по центру.`) +
        `<p>Каждое несовпадение даёт (1 − 0)² = 1. Сумма квадратов до А: ${distances[0]}, до Б: ${distances[1]}.</p>
        <p>${distances[0] < distances[1] ? 'Выбран А. Белые пиксели совпали во всех трёх строках.' : 'Выбран Б, хотя черта осталась вертикальной. По сравнению с А исчезли три пикселя и появились три новых. С Б один белый пиксель совпал.'}</p>`
    },
  })
  experiments.set(244, {
    question: 'Все десять цифр получили одинаковую оценку M. Вероятность правильной цифры равна 1/10. Увеличивай M и сравни два порядка действий при вычислении потери в f32.',
    label: 'Показатель n в M = 10ⁿ', min: 0, max: 9, start: 0,
    draw(n) {
      const round = Math.fround
      const score = round(10 ** n)
      const logSum = round(Math.log(10))
      const added = round(score + logSum)
      const unstable = round(added - score)
      const stable = round(round(score - score) + logSum)
      return `<p>После вычитания максимума все оценки равны нулю. Сумма экспонент равна 10, её логарифм ≈ ${display(logSum)}.</p>
        <p>Сначала сложение: M + ln(10) округляется до ${added}. Вычитаем ${score} и получаем ${display(unstable)}.</p>
        <p>Как в Rust: (M − M) + ln(10) ≈ ${display(stable)}. ${unstable === 0 ? 'Прибавка целиком потерялась при округлении. Нулевая потеря здесь ошибочна: правильная цифра не стала вероятнее.' : 'Общий сдвиг не меняет вероятности. Если меняется потеря, это следствие округления.'}</p>`
    },
  })
  experiments.set(245, {
    question: 'Вход — 784 яркости, выход — 10 оценок. Меняй ширину скрытого слоя. Сколько весов и смещений добавляет один новый нейрон?',
    label: 'Скрытые нейроны', min: 1, max: 256, start: 128,
    draw(width) {
      const hidden = (784 + 1) * width
      const output = (width + 1) * 10
      return `<p>Первый слой: (784 + 1) × ${width} = ${hidden}. Второй: (${width} + 1) × 10 = ${output}. Единица в каждой скобке учитывает смещение.</p>
        <p>Всего параметров: ${hidden + output}. Один новый нейрон добавляет 784 входных веса, одно смещение и 10 связей с выходом. Итого 795. У ReLU своих параметров нет.</p>`
    },
  })
  experiments.set(246, {
    question: 'Окно pooling 2 × 2 просматриваем по строкам. При равенстве сохраняем первый максимум, как в Rust. В какую ячейку вернётся градиент 6, если изменить правый нижний отклик?',
    label: 'Правый нижний отклик', min: 0, max: 6, start: 4,
    draw(value) {
      const inputs = [1, 4, 2, value]
      const maximum = Math.max(...inputs)
      const winner = inputs.indexOf(maximum)
      const gradients = inputs.map((_, i) => i === winner ? 6 : 0)
      const grid = (title, values) => {
        const cells = values.map((number, i) => `<td>${i === winner ? `<strong><u>${number}</u></strong>` : number}</td>`)
        return `<table><caption>${title}</caption><tbody><tr>${cells[0]}${cells[1]}</tr><tr>${cells[2]}${cells[3]}</tr></tbody></table>`
      }
      return `${grid('Прямой проход: четыре отклика', inputs)}
        <p>Максимум ${maximum}. Индекс внутри окна с нуля: ${winner}. ${value === 4 ? 'Ничья. Строгое сравнение оставляет первый максимум.' : 'Сохраняем адрес единственного победителя.'}</p>
        ${grid('Обратный проход: градиенты по входам окна', gradients)}
        <p>Весь сигнал получает ${winner === 1 ? 'правая верхняя' : 'правая нижняя'} ячейка. В Rust адрес хранится относительно всей карты с учётом канала, а не только окна.</p>`
    },
  })
  experiments.set(251, {
    question: 'Пройди слияния banana из Rust. Ранги: an — 256, ana — 257, ban — 258, banana — 259. Почему после первого слияния нельзя сразу собрать ban?',
    label: 'Выполнено слияний', min: 0, max: 5, start: 1,
    draw(step) {
      const ranks = new Map([['an', 256], ['ana', 257], ['ban', 258], ['banana', 259]])
      const pieces = [...'banana']
      const candidates = () => pieces.slice(1).map((right, i) => {
        const joined = pieces[i] + right
        return { i, joined, rank: ranks.get(joined) }
      }).filter(pair => pair.rank !== undefined).sort((a, b) => a.rank - b.rank || a.i - b.i)
      for (let j = 0; j < step; j++) {
        const { i, joined } = candidates()[0]
        pieces.splice(i, 2, joined)
      }
      const options = candidates()
      const ids = pieces.map(piece => ranks.get(piece) ?? piece.charCodeAt(0))
      const state = `<p>Части: ${pieces.join(' · ')}. ID: ${display(ids)}.</p>`
      if (!options.length) return `${state}<p>Соседних пар больше нет. Для пяти слияний хватило четырёх правил: an применили дважды.</p>`
      const next = options[0]
      return `${state}<p>Кандидаты по приоритету, позиции с нуля:</p><ul>${options.map(({ i, rank }) =>
        `<li>${i}: ${pieces[i]} + ${pieces[i + 1]}, ранг ${rank}</li>`).join('')}</ul>
        <p>Дальше объединяем «${next.joined}» в позиции ${next.i}. ${step === 0 ? 'Два одинаковых ранга. Сначала берём левое вхождение.' : step === 1 ? 'Пара b + an уже доступна, но ранг 258 уступает второму an с рангом 256.' : 'После слияния заново проверяем соседей: состав частей изменился.'}</p>`
    },
  })
  experiments.set(252, {
    question: 'Сдвинь вероятности от первого словаря Rust ко второму. На середине берём полусумму соответствующих вероятностей. Когда путь из трёх токенов обойдёт целый ▁ab?',
    label: 'Доля второго словаря, %', min: 0, max: 100, start: 0,
    draw(percent) {
      const mix = (a, b) => ((100 - percent) * a + percent * b) / 10000
      const p = { '▁': 0.1, a: mix(35, 44), b: mix(35, 44), ab: mix(5, 1), '▁ab': mix(15, 1) }
      const paths = [['▁ab'], ['▁', 'ab'], ['▁', 'a', 'b']].map(parts => {
        const score = parts.reduce((total, part) => total + Math.log(p[part]), 0)
        return { parts, score }
      })
      const best = paths.reduce((a, b) => b.score > a.score ? b : a)
      const rows = paths.map(({ parts, score }) =>
        `<li>${parts.join(' + ')}: ${parts.map(part => display(p[part])).join(' × ')} ≈ ${display(Math.exp(score))}. Сумма ln(p): ${score.toFixed(5)}.</li>`).join('')
      const boundaries = [5]
      for (const piece of [...best.parts].reverse()) boundaries.push(boundaries.at(-1) - new TextEncoder().encode(piece).length)
      return `<p>Все пути покрывают одну строку. Маркер ▁ занимает три байта, a и b — по одному.</p><ul>${rows}</ul>
        <p>Лучший путь: ${best.parts.join(' + ')}. Назад по байтовым границам: ${boundaries.join(' → ')}.</p>
        <p>${best.parts.length === 1 ? 'Прямая запись остаётся выгоднее произведения весов частей.' : 'Три части вместе вероятнее целой записи. Прямой путь проиграл, хотя по-прежнему есть в словаре.'} Для выбора сравниваем суммы логарифмов до округления.</p>`
    },
  })
  experiments.set(267, {
    question: 'Страницы закреплены за узлами [0, 0, 1, 1]. Переноси читателей на противоположный узел, начиная с первого. Достаточно ли один раз правильно разместить страницы?',
    label: 'Чтений после смены узла', min: 0, max: 4, start: 0,
    draw(moved) {
      const pages = [0, 0, 1, 1]
      const workers = pages.map((node, i) => i < moved ? 1 - node : node)
      const remote = workers.filter((node, i) => node !== pages[i]).length
      return `<p>Узлы страниц: ${display(pages)}. Узлы читателей: ${display(workers)}.</p>
        <p>Локальных чтений: ${pages.length - remote}. Удалённых: ${remote}.</p>
        <p>${remote ? 'Поток сменил узел, а данные остались на месте. Для доступа к ним теперь нужна связь между узлами.' : 'У каждой страницы и её читателя один и тот же узел.'} Считаем обращения, а не время ожидания.</p>`
    },
  })
  experiments.set(268, {
    question: 'Для входа [−3, −1, 0, 2] меняй смещение b. Сравни два прохода и один объединённый. Зависит ли экономия от числа нулей после ReLU?',
    label: 'Смещение b', min: -3, max: 4, start: 1,
    draw(bias) {
      const input = [-3, -1, 0, 2]
      const temporary = input.map(x => x + bias)
      const separate = temporary.map(x => Math.max(0, x))
      const fused = input.map(x => Math.max(0, x + bias))
      const [before, after, saved] = labs[268].run(input.length)
      return `<p>Два прохода: сначала записываем ${display(temporary)}, затем читаем эти суммы и заменяем отрицательные нулями: ${display(separate)}.</p>
        <p>Один проход сразу пишет ${display(fused)}. Нулей на выходе: ${fused.filter(x => x === 0).length}.</p>
        <p>Обращений к массивам: ${before} − ${after} = ${saved} сэкономлено. Для f32 это ${saved} × 4 = ${saved * 4} байта. Даже нулевой ответ надо записать. Это подсчёт по алгоритму, а не измерение трафика памяти.</p>`
    },
  })
  experiments.set(315, {
    question: 'Раздели градиенты [1, 3, 5, 7] между двумя репликами с одинаковым весом 1. Как получить один и тот же шаг при разной нагрузке устройств?',
    label: 'Примеров на первой реплике', min: 1, max: 3, start: 2,
    draw(size) {
      const gradients = [1, 3, 5, 7]
      const groups = [gradients.slice(0, size), gradients.slice(size)]
      const means = groups.map(group => group.reduce((a, b) => a + b, 0) / group.length)
      const naive = (means[0] + means[1]) / 2
      const weighted = means.reduce((sum, m, i) => sum + m * groups[i].length, 0) / gradients.length
      return `<p>Группы ${display(groups[0])} и ${display(groups[1])}. Средние: ${means[0]} и ${means[1]}.</p>
        <p>Поровну между репликами: (${means[0]} + ${means[1]}) / 2 = ${naive}. Вес: ${display(1 - 0.1 * naive)}.</p>
        <p>Поровну между примерами: (${size} × ${means[0]} + ${groups[1].length} × ${means[1]}) / 4 = ${weighted}. Вес обеих копий: ${display(1 - 0.1 * weighted)}.</p>
        <p>${size === 2 ? 'Сейчас каждому примеру достаётся четверть в обоих расчётах.' : 'Если дать репликам равный вес, одиночный пример получит половину вместо четверти. Синхронизация сама по себе эту ошибку не исправит.'}</p>`
    },
  })
  experiments.set(316, {
    question: 'Матрица и вход [5, 6, 2] те же, что в Rust. Выбирай строку результата. Что возвращает одно устройство при делении по строкам и при делении по столбцам?',
    label: 'Индекс строки с нуля', min: 0, max: 2, start: 1,
    draw(row) {
      const parts = labs[316].run(5)
      const values = parts.slice(0, 3).map(part => part[row])
      const input = [5, 6, 2]
      const terms = tensorColumns.map((column, i) => `${column[row]} × ${input[i]}`)
      return `<p>По строкам: одно устройство получает весь вход и вычисляет ${terms.join(' + ')} = ${parts[3][row]}. Это готовая координата.</p>
        <p>По столбцам: каждое устройство получает одно число входа. Для строки ${row} приходят три вклада: ${values.join(' + ')} = ${parts[3][row]}.</p>
        <p>В первом варианте готовые координаты ставим рядом. Во втором складываем частичные векторы. Оба способа дают ${display(parts[3])}.</p>`
    },
  })
  experiments.set(317, {
    question: 'Оставь три микробатча А, Б и В. Как в Rust, меняй число стадий. Каждая занимает один такт. Когда выйдет первый результат и сколько ячеек останутся пустыми?',
    label: 'Стадий конвейера', min: 2, max: 4, start: 2,
    draw(stages) {
      const batches = ['А', 'Б', 'В']
      const ticks = batches.length + stages - 1
      let busy = 0
      const rows = Array.from({ length: ticks }, (_, tick) => {
        const cells = Array.from({ length: stages }, (_, stage) => {
          const batch = batches[tick - stage]
          if (batch) busy++
          return batch ? `<td class="in-window">${batch}</td>` : '<td>·</td>'
        })
        return `<tr><th scope="row">${tick + 1}</th>${cells.join('')}</tr>`
      })
      const capacity = ticks * stages
      const headers = Array.from({ length: stages }, (_, i) => `<th scope="col">${i + 1}</th>`)
      return `<table class="pr-pool"><caption>По столбцам — стадии, точка — простой.</caption>
        <thead><tr><th>Такт</th>${headers.join('')}</tr></thead><tbody>${rows.join('')}</tbody></table>
        <p>А выходит в конце такта ${stages}, Б — через такт, В — в конце такта ${ticks}. Пустых ячеек: ${capacity - busy}. Загрузка: ${busy}/${capacity} = ${display(100 * busy / capacity)}%.</p>
        <p>Чем больше стадий, тем больше тактов уходит на заполнение и завершение. После заполнения по-прежнему выходит одна группа за такт. Длительность такта в этой модели фиксирована.</p>`
    },
  })
  experiments.set(345, {
    question: 'Пересылка длится 3 мс, вычисление — 5 мс. Меняй время готовности данных. Когда каждый миллисекундный сдвиг начинает задерживать общий результат?',
    label: 'Готовность данных, мс', min: 0, max: 5, start: 2,
    draw(ready) {
      const [transferEnd, end, saved] = labs[345].run(ready)
      return `<p>Счёт: 0…5 мс. Обмен: ${ready}…${transferEnd} мс. Позднейшее завершение: ${end} мс.</p>
        <p>Скрыто: ${saved} мс из 3. После вычисления ждём ещё ${end - 5} мс.</p>
        <p>${ready <= 2 ? 'Пересылка целиком помещается в вычисление. Последний старт без задержки — в 2 мс.' : ready === 5 ? 'Обмен начинается после вычисления. Совмещения нет.' : 'После 2 мс каждый такт задержки старта на 1 мс отодвигает и общий результат на 1 мс.'}</p>`
    },
  })
  experiments.set(269, {
    question: 'Пройди два отсортированных списка из Rust: «кот» [0, 1, 3] и «спит» [1, 2, 3]. Какой указатель можно сдвинуть, не потеряв совпадений?',
    label: 'Выполнено сравнений', min: 0, max: 4, start: 0,
    draw(steps) {
      const left = [0, 1, 3], right = [1, 2, 3], matches = []
      let i = 0, j = 0
      for (let step = 0; step < steps; step++) {
        const a = left[i], b = right[j]
        if (a === b) matches.push(a)
        if (a <= b) i++
        if (b <= a) j++
      }
      const a = left[i], b = right[j]
      const next = a === undefined || b === undefined ? 'Дошли до конца. Оба слова есть в документах 1 и 3.'
        : a === b ? `Оба указателя показывают ${a}. Записываем ID один раз и сдвигаем оба указателя.`
        : `${Math.min(a, b)} меньше ${Math.max(a, b)}. В списке «${a < b ? 'спит' : 'кот'}» остались только ID от ${Math.max(a, b)} и выше. Сдвигаем указатель списка «${a < b ? 'кот' : 'спит'}».`
      return `<p>Осталось проверить: «кот» ${display(left.slice(i))}, «спит» ${display(right.slice(j))}.</p>
        <p>Уже совпали: ${display(matches)}.</p><p>${next}</p>`
    },
  })
  experiments.set(270, {
    question: 'Первый файл добавляет пару (кот, 1), второй её удаляет. В третьем добавляем пару снова. Читай файлы от нового к старому. Когда можно прекратить поиск?',
    label: 'Сколько файлов уже записано', min: 1, max: 3, start: 2,
    draw(count) {
      const files = [true, false, true].slice(0, count)
      const operations = files.map((present, i) => `${i + 1}: ${present ? 'добавить' : 'удалить'}`)
      const visible = files.at(-1)
      return `<p>От старого к новому: ${operations.join(' → ')}.</p>
        <p>Начинаем с файла ${count}. ${visible ? 'Найдена запись добавления. Пара видна.' : 'Найдена метка удаления. Пара скрыта.'}</p>
        <p>${count === 2 ? 'Если пропустить метку, старое добавление ошибочно вернёт удалённый документ в выдачу.' : count === 3 ? 'Повторное добавление новее удаления. Документ возвращается один раз.' : 'Других версий ключа пока нет.'} Отсутствие ключа в файле заставило бы продолжить поиск.</p>`
    },
  })
  experiments.set(271, {
    question: 'Сдвинь запрос от 4,9 через границу 5. Сравни nprobe = 1 и nprobe = 2. Где выбор только одного списка теряет ближайшую точку?',
    label: 'Координата запроса', min: 0, max: 10, step: 0.1, start: 4.9,
    draw(x) {
      const [distances, group, local] = labs[271].run(x)
      const { ids } = rankedPoints(x)
      const points = ids.map(i => searchPoints[i])
      const exact = points[0]
      const result = point => `ID ${searchPoints.indexOf(point)}, точка ${point}, квадрат расстояния ${display((point - x) ** 2)}`
      return `<p>До центров 0 и 10: ${display(distances)}. ${distances[0] === distances[1] ? 'Ничья: первым открываем список центра 0.' : ''}</p>
        <p>Один список ${display(group)}: ${result(local)}.</p>
        <p>Оба списка: ${result(exact)}.</p>
        <p>${local === exact ? 'Ближайшая точка уже в первом списке. Дополнительные сравнения не изменили ответ.' : 'Пропуск на этапе выбора списка. Даже если вернуть обе точки первого списка, правильного соседа среди них нет.'}</p>`
    },
  })
  experiments.set(272, {
    question: 'На нижнем слое Rust путь идёт через значения 0 ↔ 4 ↔ 8 ↔ 5. Начинаем в 4, ищем 5. Измени ширину списка лучших кандидатов. Удастся ли пройти через 8?',
    label: 'Ширина efSearch', min: 1, max: 4, start: 1,
    draw(width) {
      const values = [0, 4, 8, 5], links = [[1], [0, 2], [1, 3], [2]]
      const distance = id => (values[id] - 5) ** 2
      const compare = (a, b) => distance(a) - distance(b)
      const seen = new Set([1]), queue = [1], best = [1], rows = []
      while (queue.length) {
        const id = queue.sort(compare).shift()
        if (distance(id) > distance(best.at(-1))) break
        for (const neighbor of links[id]) {
          if (seen.has(neighbor)) continue
          seen.add(neighbor)
          if (best.length < width || distance(neighbor) < distance(best.at(-1))) {
            queue.push(neighbor)
            best.push(neighbor)
            best.sort(compare).splice(width)
          }
        }
        rows.push(`<li>Раскрыли ID ${id} (точка ${values[id]}). Лучшие ID: ${display(best)}.</li>`)
      }
      return `<p>ID 0…3 соответствуют точкам ${display(values)}. Квадраты расстояний: ${display(values.map((_, i) => distance(i)))}.</p>
        <ol>${rows.join('')}</ol><p>Ответ: точка ${values[best[0]]}. ${width === 1 ? 'Оба соседа хуже стартовой точки. Свободного места нет, поэтому путь к 5 закрыт.' : 'Точка 8 хуже точки 4, но лучше точки 0. Сохранив 8, можно раскрыть её соседей и найти 5.'} Возвращаем один ответ при любой ширине.</p>`
    },
  })
  experiments.set(273, {
    question: 'База [0; 3; 5,1; 10]. Сравни обычное расстояние и квадрат расстояния из Rust. Меняются ли три ближайших ID, если поменять шкалу?',
    label: 'Координата первого запроса', min: 0, max: 10, step: 0.1, start: 4.9,
    draw(x) {
      const { distances, ids } = rankedPoints(x)
      const rows = ids.map(id => `<tr><th scope="row">${id}</th><td>${searchPoints[id]}</td><td>${display(distances[id])}</td><td>${display(distances[id] ** 2)}</td></tr>`)
      return `<table class="pr-pool"><caption>Все четыре точки в порядке близости</caption><thead><tr><th>ID</th><th>Точка</th><th>d</th><th>d²</th></tr></thead><tbody>${rows.join('')}</tbody></table>
        <p>Первые три ID: ${display(ids.slice(0, 3))}. Последний ID ${ids[3]} не попадает в тройку.</p>
        <p>Расстояния неотрицательны, поэтому квадрат сохраняет порядок. При равенстве берём меньший ID. Числа d и d² различаются: прежде чем сравнивать результаты, проверь шкалу.</p>`
    },
  })
  experiments.set(289, {
    question: 'На 40 позиций есть пять фрагментов кода с индексами 0…4. Обходи их по кругу. При какой квоте появится первый повтор и какой фрагмент покажут дважды?',
    label: 'Мест для кода из 40', min: 0, max: 40, start: 8,
    draw(slots) {
      const visits = [0, 0, 0, 0, 0]
      for (let i = 0; i < slots; i++) visits[i % visits.length]++
      const unique = visits.filter(Boolean).length
      return `<p>Код: ${slots} из 40 (${slots * 2.5}%). Текст: ${40 - slots}. Число показов по индексам 0…4: ${display(visits)}.</p>
        <p>Разных позиций: ${unique}. Повторных показов: ${slots} − ${unique} = ${slots - unique}.</p>
        <p>${slots < 5 ? 'Часть источника кода ещё не прочитана.' : slots === 5 ? 'Каждая позиция показана ровно раз. Следующее место потребует вернуться к индексу 0.' : 'Начиная с шестого места каждый показ вытесняет текст, но не добавляет нового индекса кода.'}</p>`
    },
  })
  experiments.set(265, {
    question: 'У двух тензоров градиенты [3, 0] и [4]. Сравни ограничение общей длины и ограничение каждой координаты по отдельности. Когда второй способ нарушает предел общей длины?',
    label: 'Предел длины', min: 0.5, max: 6, step: 0.5, start: 2.5,
    draw(limit) {
      const [norm, factor, [first, last]] = labs[265].run(limit)
      const separate = [3, 0, 4].map(value => Math.min(limit, value))
      const length = Math.hypot(...separate)
      return `<p>Общая длина ${norm}. Единый множитель ${display(factor)} даёт ${display([first, 0, last])}. Длина ${display(Math.hypot(first, last))}, отношение ненулевых координат 3 : 4.</p>
        <p>Покоординатно: ${display(separate)}. Длина ≈ ${display(length)}. ${length > limit ? 'Предел общей длины превышен, хотя каждая координата укладывается в него.' : 'Исходный вектор уже укладывается в предел. Оба способа оставляют его без изменений.'}</p>`
    },
  })
  experiments.set(266, {
    question: 'На первом шаге вес равен 2, скорость 0,1, коэффициент затухания 0,2. Поставь градиент данных g равным нулю. Что произойдёт с весом при двух способах учёта штрафа?',
    label: 'Градиент данных g после ограничения', min: -3, max: 3, step: 0.2, start: 3,
    draw(g) {
      const direction = gradient => gradient / (Math.abs(gradient) + 1e-8)
      const coupled = 2 - 0.1 * direction(g + 0.4)
      const separate = 2 - 0.04 - 0.1 * direction(g)
      return `<p>Первое направление Adam: d(t) = t / (|t| + 10⁻⁸). Для L2 прибавляем к градиенту 0,2 × 2 = 0,4 до нормировки. Вес: 2 − 0,1 × d(${display(g + 0.4)}) ≈ ${display(coupled)}.</p>
        <p>AdamW вычитает 0,04 отдельно. Вес: 1,96 − 0,1 × d(${g}) ≈ ${display(separate)}.</p>
        <p>${g === 0 ? 'Данные не дают поправки. В AdamW остаётся только затухание, а в первом варианте Adam нормирует сам штраф.' : g === -0.4 ? 'В первом варианте градиент и штраф погасили друг друга. В AdamW градиент данных по-прежнему отрицателен.' : 'Различается место штрафа: внутри нормировки или после неё. Сравни g = 0 и g = −0,4.'}</p>`
    },
  })
  experiments.set(327, {
    question: 'Раздели градиенты [2, 4, 6, 8] на два микропакета в разных местах. Вес между пакетами не меняй. Какой способ усреднения не зависит от разбиения?',
    label: 'Размер первого пакета', min: 1, max: 3, start: 1,
    draw(size) {
      const gradients = [2, 4, 6, 8]
      const groups = [gradients.slice(0, size), gradients.slice(size)]
      const sums = groups.map(group => group.reduce((a, b) => a + b, 0))
      const means = groups.map((group, i) => sums[i] / group.length)
      const correct = (sums[0] + sums[1]) / gradients.length
      const unweighted = (means[0] + means[1]) / groups.length
      return `<p>Пакеты ${display(groups[0])} и ${display(groups[1])}. По примерам: (${sums[0]} + ${sums[1]}) / 4 = ${correct}. По пакетам: (${means[0]} + ${means[1]}) / 2 = ${unweighted}.</p>
        <p>${size === 2 ? 'Размеры совпали. В обоих расчётах у каждого примера вес 1/4.' : `Одинокий пример ${size === 1 ? 2 : 8} получил половину веса вместо четверти. Он тянет среднее ${size === 1 ? 'вниз' : 'вверх'}.`}</p>
        <p>Один шаг от веса 1 по среднему всех примеров: 1 − 0,1 × ${correct} = ${1 - 0.1 * correct}.</p>`
    },
  })
  experiments.set(133, {
    question: 'Теперь возьми окно ширины 2, как в Rust. На полосе из пяти позиций меняй шаг. При каком шаге одна позиция участвует сразу в двух окнах?',
    label: 'Шаг окна', min: 1, max: 4, start: 1,
    draw(step) {
      const visits = [0, 0, 0, 0, 0], windows = []
      for (let start = 0; start + 2 <= visits.length; start += step) {
        windows.push([start, start + 1])
        visits[start]++
        visits[start + 1]++
      }
      return `<p>Пары индексов: ${windows.map(display).join(', ')}. Число окон: ⌊(5 − 2) / ${step}⌋ + 1 = ${windows.length}. Скобки ⌊ ⌋ означают округление вниз.</p>
        <p>Число попаданий для позиций от 0 до 4: ${display(visits)}. ${step === 1 ? 'Соседние окна перекрываются.' : `Пропущенные индексы: ${visits.flatMap((count, i) => count ? [] : [i]).join(', ')}. За границу выходить нельзя.`}</p>`
    },
  })
  experiments.set(135, {
    question: 'Передвинь единственный пик со значением 4 по полосе из четырёх ячеек. Берём максимум каждой пары с шагом 2. Где сдвиг на одну позицию меняет ответ?',
    label: 'Индекс пика с нуля', min: 0, max: 3, start: 0,
    draw(index) {
      const signal = [0, 0, 0, 0]
      signal[index] = 4
      const pairs = [signal.slice(0, 2), signal.slice(2)]
      const pooled = pairs.map(pair => Math.max(...pair))
      return `<p>Окна: ${pairs.map(display).join(' и ')}. Максимумы: ${display(pooled)}.</p>
        <p>Пик в ${index < 2 ? 'первой' : 'второй'} паре. По результату можно назвать пару, но нельзя различить её левую и правую позиции. Сравни индексы 1 и 2: между ними проходит граница окон.</p>`
    },
  })
  experiments.set(137, {
    question: 'Возьми карту откликов из Rust. Выбирай окно 3 × 3 с шагом 1. Какое число попадёт в итоговую карту? Найди окно, где все девять значений одинаковы.',
    label: 'Номер окна по строкам, начиная с нуля', min: 0, max: 8, start: 0,
    draw(index) {
      const top = Math.floor(index / 3), left = index % 3
      const pixel = (row, column) => row < 1 || row > 5 || column < 1 || column > 5 ? 0 : (row - 1) * 5 + column
      const responses = Array.from({ length: 5 }, (_, row) =>
        Array.from({ length: 5 }, (_, col) => pixel(row, col) - pixel(row + 2, col + 2)))
      const window = responses.slice(top, top + 3).flatMap(row => row.slice(left, left + 3))
      const strongest = Math.max(...window)
      const winners = window.filter(value => value === strongest).length
      const rows = responses.map((row, i) => `<tr><th scope="row">${i}</th>${row.map((value, j) => {
        const inside = i >= top && i < top + 3 && j >= left && j < left + 3
        const winner = inside && value === strongest
        return `<td class="${inside ? 'in-window' : ''}">${winner ? `<strong>${value}</strong>` : value}</td>`
      }).join('')}</tr>`).join('')
      return `<table class="pr-pool"><caption>Отклики 5 × 5. Окно начинается в строке ${top}, столбце ${left}. Максимумы подчёркнуты.</caption>
        <thead><tr><th>№</th>${[0, 1, 2, 3, 4].map(j => `<th scope="col">${j}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table>
        <p>Первый отклик окна: ${pixel(top, left)} − ${pixel(top + 2, left + 2)} = ${responses[top][left]}. В выходную ячейку [${top}, ${left}] записываем максимум ${strongest}.</p>
        <p>${winners === 9 ? 'Все девять значений совпали. Внутри изображения разность противоположных углов всегда равна −12.' : winners > 1 ? `Максимум встречается ${winners} раз. Записываем его один раз.` : strongest < 0 ? 'Все отклики отрицательны. Если начать поиск с нуля, он ошибочно победит, хотя в окне его нет.' : 'На краю нижний правый угол фильтра попадает в нулевую рамку. Поэтому положительный отклик равен верхнему левому пикселю.'}</p>`
    },
  })
  experiments.set(138, {
    question: 'После первого входа идут три нуля. Сравни веса памяти 0,7 и 3. Означает ли большой остаток сигнала, что по нему легко различить два близких первых состояния?',
    label: 'Вес памяти', min: -3, max: 3, step: 0.1, start: 0.7,
    draw(weight) {
      let state = Math.tanh(0.8), sensitivity = 1
      const states = [state]
      for (let step = 2; step <= 4; step++) {
        state = Math.tanh(weight * state)
        states.push(state)
        sensitivity *= weight * (1 - state ** 2)
      }
      return `<p>Первое состояние tanh(0,8). Затем трижды применяем tanh(вес × состояние). Получаем ${states.map(h => h.toFixed(4)).join(' → ')}.</p>
        <p>На каждом переходе умножаем чувствительность на вес × (1 − новое состояние²). Производная четвёртого состояния по первому: ${sensitivity.toFixed(6)}.</p>
        <p>${weight === 0 ? 'Связи с прошлым нет. Уже второе состояние не зависит от первого.' : Math.abs(state) > 0.95 ? 'Сигнал велик, но tanh почти насыщен. Близкие входы дают почти одинаковый выход.' : 'Состояние показывает оставшийся сигнал, а производная — отклик на малое изменение первого состояния.'} ${weight < 0 ? 'Отрицательный вес меняет знак на каждом переходе.' : ''}</p>`
    },
  })
  experiments.set(139, {
    question: 'В программе Rust три входа: 1, 0,5 и −0,2. Оставь в обратном проходе только последний шаг, затем подключи предыдущие. Когда сумма совпадёт с численной проверкой?',
    label: 'Число шагов назад', min: 1, max: 3, start: 1,
    draw(depth) {
      const forward = weight => {
        const states = [0]
        for (const input of [1, 0.5, -0.2]) states.push(Math.tanh(0.3 * input + weight * states.at(-1)))
        return states
      }
      const loss = weight => 0.5 * (forward(weight).at(-1) - 0.7) ** 2
      const weight = 0.4, epsilon = 1e-5
      const estimate = (loss(weight + epsilon) - loss(weight - epsilon)) / (2 * epsilon)
      const states = forward(weight), parts = []
      let slope = states[3] - 0.7
      for (let i = 3; i > 3 - depth; i--) {
        const local = slope * (1 - states[i] ** 2)
        parts.push(local * states[i - 1])
        slope = local * weight
      }
      const total = parts.reduce((a, b) => a + b, 0)
      return `<p>Ошибку ½(h₃ − 0,7)² считаем в конце. На каждом шаге умножаем пришедший градиент на 1 − h². Для вклада в вес умножаем результат на прошлое состояние, для передачи назад — на вес 0,4.</p>
        <p>${parts.map((part, i) => `Шаг ${3 - i}: ${part.toFixed(6)}`).join('; ')}. Сумма: ${total.toFixed(6)}.</p>
        <p>Меняем общий вес на ±0,00001 сразу во всех переходах. Разность потерь, делённая на 0,00002: ${estimate.toFixed(6)}.</p>
        <p>${depth === 1 ? 'Не хватает вклада второго шага. Само последнее состояние зависит от веса и через прошлое.' : depth === 2 ? 'Сумма уже совпала. На первом шаге вес умножался на нулевое начальное состояние.' : 'Вклад первого шага равен нулю из-за начального состояния. При ненулевом старте этот шаг тоже мог бы изменить сумму.'}</p>`
    },
  })
  experiments.set(140, {
    question: 'Оставь запись и забывание как в запуске Rust с оценками +5. Прикрой только чтение. Исчезнет ли содержимое ячейки вместе с выходом?',
    label: 'Оценка вентиля чтения', min: -5, max: 5, start: 5,
    draw(score) {
      const gate = x => 1 / (1 + Math.exp(-x))
      const retained = gate(5), written = gate(5) * Math.tanh(1)
      const cell = retained + written, output = gate(score) * Math.tanh(cell)
      return `<p>Сохраняем σ(5) × 1 ≈ ${retained.toFixed(4)} и добавляем σ(5) × tanh(1) ≈ ${written.toFixed(4)}. Память: ${cell.toFixed(4)}.</p>
        <p>Выход σ(${score}) × tanh(${cell.toFixed(4)}) ≈ ${output.toFixed(4)}. ${score === 0 ? 'При нулевой оценке читаем половину ограниченного сигнала.' : 'Чтение меняет видимый сигнал, но не перезаписывает память этого шага.'}</p>`
    },
  })
  experiments.set(143, {
    question: 'Три слоя складывают текущее значение с прошлым. Первые два отступа равны 1 и 2. Меняй третий отступ. Когда между копиями импульса возникнет пробел?',
    label: 'Отступ третьего слоя', min: 1, max: 6, start: 4,
    draw(distance) {
      let signal = [1, 0, 0, 0, 0, 0, 0, 0, 0, 0]
      const stages = [1, 2, distance].map(gap => {
        signal = signal.map((value, i) => value + (signal[i - gap] ?? 0))
        return `<p>Отступ ${gap}: ${display(signal)}.</p>`
      })
      const count = signal.filter(Boolean).length
      return `${stages.join('')}<p>От начала до последнего отклика: ${distance + 4} позиций. Ненулевых: ${count}.</p>
        <p>${distance < 4 ? 'Копии перекрылись. Двойка означает, что исходный импульс дошёл двумя путями.' : distance === 4 ? 'Копии стыкуются без пропусков. Все восемь позиций получают по единице.' : 'Между копиями остались нули. Длина охвата выросла, но новых ненулевых позиций не прибавилось.'}</p>`
    },
  })
  experiments.set(145, {
    question: 'Сравни две цепочки из Rust с начальным состоянием 0,5 и весами 0,2, x и 0,8. Поставь средний вес равным нулю. Через какую цепочку пройдёт сигнал?',
    label: 'Вес второго слоя x', min: -1, max: 1, step: 0.1, start: -0.4,
    draw(x) {
      let state = 0.5, plain = state, sum = 0
      const rows = [0.2, x, 0.8].map((weight, i) => {
        const correction = Math.tanh(state * weight)
        state += correction
        sum += correction
        plain = Math.tanh(plain * weight)
        return `<tr><th scope="row">${i + 1}</th><td>${state.toFixed(4)}</td><td>${plain.toFixed(4)}</td></tr>`
      }).join('')
      return `<p>С остаточной связью к входу прибавляем tanh(вход × вес). Без связи передаём только tanh(вход × вес). У каждой цепочки свой вход следующего слоя.</p>
        <table><thead><tr><th>Слой</th><th>Со связью</th><th>Без связи</th></tr></thead><tbody>${rows}</tbody></table>
        <p>Сумма поправок первой цепочки: ${sum.toFixed(5)}. Состояние с исходным входом: ${state.toFixed(5)}. Без связи: ${plain.toFixed(5)}.</p>
        <p>${x === 0 ? 'Во втором слое поправка нулевая. Первая цепочка сохраняет вход, во второй остаётся ноль. У третьего слоя нет смещения, поэтому и на выходе ноль.' : 'Сумма поправок не равна выходу второй цепочки: уже после первого слоя преобразования получают разные входы.'}</p>`
    },
  })
  experiments.set(146, {
    type: 'text', label: 'История из нулей и единиц', start: '1011',
    question: 'Введи не меньше четырёх битов. Как в Rust, дописываем 1 при вероятности от 0,5 и 0 иначе. Сравни 1011 и 001011. Почему у них одинаковое продолжение?',
    draw(text) {
      const bits = text.replace(/\s/g, '')
      if (/[^01]/.test(bits)) return '<p>Допустимы только 0 и 1. Пробелы между битами можно оставить.</p>'
      if (bits.length < 4) return '<p>Введи хотя бы четыре бита, например 1011, чтобы заполнить оба окна первого слоя.</p>'
      const gate = score => 1 / (1 + Math.exp(-score))
      const first = (now, past) => Math.tanh(0.8 * now + 0.4 * past) * gate(0.2 * now - 0.3 * past)
      let history = bits
      const rows = []
      for (let step = 0; step < 4; step++) {
        const tail = history.slice(-4)
        const [a, b, c, d] = [...tail].map(bit => 2 * Number(bit) - 1)
        const earlier = first(b, a), latest = first(d, c)
        const signal = Math.tanh(latest + 0.5 * earlier) * gate(0.1 * latest + 0.6 * earlier)
        const probability = gate(2 * signal)
        const next = +(probability >= 0.5)
        rows.push(`<tr><th scope="row">${history.length}</th><td>${tail}</td><td>${probability.toFixed(4)}</td><td>${next}</td></tr>`)
        history += next
      }
      return `<p>Первый слой обрабатывает две соседние пары, второй соединяет их с отступом 2. До более ранних битов нет пути. После выбора бита окно сдвигается на одну позицию.</p>
        <table class="pr-pool"><caption>Индексы с нуля. P(1) — вероятность единицы.</caption><thead><tr><th>Индекс</th><th>Окно</th><th>P(1)</th><th>Бит</th></tr></thead><tbody>${rows.join('')}</tbody></table>
        <p>Продолжение: ${history.slice(-4)}. Порог задаёт однозначный выбор. При случайной выборке из тех же вероятностей продолжение могло бы отличаться.</p>`
    },
  })
  experiments.set(147, {
    type: 'text', label: 'Текст для разбора', start: 'кот 🐈',
    question: 'Сравни две записи одной буквы: «ё» и «ё». Скопируй их по очереди. Почему одинаковый вид не гарантирует одинаковые байты?',
    draw(text) {
      const encoder = new TextEncoder()
      let offset = 0
      const rows = [...text].map(char => {
        const bytes = encoder.encode(char)
        const start = offset
        offset += bytes.length
        const code = char.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')
        return `<tr><th scope="row">U+${code}</th><td>${start}..${offset}</td><td>${bytes.join(' ')}</td></tr>`
      })
      if (!rows.length) return '<p>Пустая строка: 0 значений char и 0 байтов.</p>'
      return `<p>Значений char: ${rows.length}. Байтов UTF-8: ${offset}. Диапазон включает начало, но не конец.</p>
        <table class="pr-pool pr-utf"><caption>Кодовые точки и их байты по порядку</caption><thead><tr><th>Код</th><th>От..до</th><th>Байты</th></tr></thead><tbody>${rows.join('')}</tbody></table>
        <p>Один char в Rust — одно скалярное значение Unicode. Букву ё можно записать одним U+0451 или двумя значениями: е (U+0435) и знаком двух точек (U+0308). ${text !== text.normalize('NFC') ? 'Нормализация NFC изменит введённую строку. В таблице показан исходный ввод.' : 'Таблица не объединяет кодовые точки по внешнему виду.'}</p>`
    },
  })
  experiments.set(148, {
    type: 'text', label: 'Строчные латинские буквы', start: 'bab',
    question: 'Сравни bab и aaa. Что определяет победителя при ничьей? Почему частота победителя может быть больше числа замен?',
    draw(text) {
      if (!/^[a-z]*$/.test(text)) return '<p>Для этого опыта используй только буквы a…z без пробелов: одна буква соответствует одному байту.</p>'
      if (text.length < 2) return '<p>Пары пока нет. Введи хотя бы две буквы.</p>'
      const [pairs, counts, winner, result] = labs[148].run(text)
      const frequency = counts[[...new Set(pairs)].indexOf(winner)]
      const merges = result.split('[').length - 1
      return `<p>Соседние пары: ${pairs.join(', ')}. Победитель: ${winner} с ID байтов ${display([...new TextEncoder().encode(winner)])}. Частота: ${frequency}.</p>
        <p>${counts.filter(n => n === frequency).length > 1 ? 'Ничья. Сравниваем первые ID, затем вторые. Выбираем меньшую пару, независимо от порядка появления.' : 'У этой пары самая высокая частота.'}</p>
        <p>Результат: ${result}. Замен: ${merges}. Осталось токенов: ${text.length - merges}. ${merges < frequency ? 'Вхождения перекрылись. Уже занятый байт нельзя использовать дважды.' : 'Все вхождения победителя поместились без перекрытий.'}</p>`
    },
  })
  let trainedPairs
  const bpeInput = {
    type: 'text', label: 'Своя строка', start: 'кот 🐈 спит',
    question: 'Как в Rust, обучаем BPE на «кот спит», «кот ест» и «пёс спит». Замени кошку другим эмодзи. Удастся ли восстановить текст, если новых правил не добавлять?',
    draw(text) {
      const model = trainedPairs ??= atlas.trainPairs(['кот спит', 'кот ест', 'пёс спит'], 30)
      const ids = model.encode(text)
      const bytes = ids.flatMap(id => model.parts[id])
      const restored = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(Uint8Array.from(bytes))
      const saved = bytes.length - ids.length
      return `<p>Байтов UTF-8: ${bytes.length}. Токенов BPE: ${ids.length}. Экономия позиций: ${saved}.</p>
        <p>ID: ${display(ids)}. Каждый ID до 256 обозначает один байт, остальные разворачиваются по выученным правилам.</p>
        <p>После объединения байтов: «<bdi>${esc(restored.replaceAll(' ', '␣'))}</bdi>». ${restored === text ? 'Исходная строка восстановлена точно.' : 'Строки различаются.'} Знак ␣ показывает пробел.</p>
        <p>${saved ? 'Слияния сокращают последовательность ID, но число байтов восстановленной строки остаётся прежним.' : 'Слияний нет. Для восстановления достаточно исходных байтов.'}</p>`
    },
  }
  experiments.set(149, bpeInput)
  experiments.set(151, {
    ...bpeInput, start: 'кот спит',
    question: 'Словарь обучен на «кот спит», «кот ест» и «пёс спит». Вставь второй пробел в «кот спит», затем сравни с «🐈 спит». Какая строка требует меньше токенов?',
  })
  experiments.set(153, {
    question: 'Последовательность [начало, кот, незнакомое слово, конец] имеет ID [1, 3, 0, 2]. Добавь справа PAD с ID 4. Почему нельзя просто игнорировать все нули?',
    label: 'Длина с дополнением', min: 4, max: 8, start: 6,
    draw(length) {
      const ids = [1, 3, 0, 2, ...Array(length - 4).fill(4)]
      const mask = ids.map(id => +(id !== 4))
      const wrong = ids.map(id => +(id !== 0))
      return `<p>ID: ${display(ids)}. Единица в маске означает «учитывать».</p>
        <p>Исключаем PAD: ${display(mask)}. Учитываем четыре позиции, включая неизвестное слово.</p>
        <p>Ошибка при исключении ID 0: ${display(wrong)}. Теряем настоящее слово${length > 4 ? ' и учитываем добавленные позиции' : ''}. Номер токена и значение маски выполняют разные задачи.</p>`
    },
  })
  experiments.set(156, {
    question: 'Повтори обучение из Rust с шагом 0,2. Один проход обновляет «кот», «пёс» и «спит» по одному разу. Сравни строки после первого и сотого проходов. Что происходит с неизвестным словом?',
    label: 'Полных проходов', min: 0, max: 100, start: 1,
    draw(epochs) {
      const weights = [0.7, -0.4, 0.2]
      const examples = [['кот', 1], ['пёс', 1], ['спит', 0], ['UNK', null]]
      let loss = 0
      const rows = examples.map(([word, target]) => {
        const row = [0, 0, 0]
        const predict = () => 1 / (1 + Math.exp(-row.reduce((total, v, j) => total + v * weights[j], 0)))
        if (target !== null) {
          for (let i = 0; i < epochs; i++) {
            const slope = predict() - target
            for (let j = 0; j < weights.length; j++) row[j] -= 0.2 * slope * weights[j]
          }
        }
        const p = predict()
        if (target !== null) loss -= Math.log(target ? p : 1 - p)
        return `<tr><th scope="row">${word}</th><td>${display(row.map(v => +v.toFixed(4)))}</td><td>${p.toFixed(4)}</td></tr>`
      }).join('')
      return `<table><caption>Строки таблицы и вероятность класса «животное»</caption><thead><tr><th>Слово</th><th>Вектор</th><th>P(1)</th></tr></thead><tbody>${rows}</tbody></table>
        <p>Средняя потеря на трёх обучающих словах: ${(loss / 3).toFixed(6)}. ${epochs === 0 ? 'Пока все строки нулевые. Скалярное произведение равно 0, а sigmoid(0) = 0,5.' : 'У «кот» и «пёс» одни и те же старт, цель и веса классификатора. Поэтому совпадают все обновления. У «спит» цель противоположная.'}</p>
        <p>UNK не встречается при обучении. Вероятность 0,5 получается из нулевой строки, а не из наблюдений о неизвестных словах.</p>`
    },
  })
  const lossAndPerplexity = {
    question: 'На первой позиции вероятность правильного ответа 1/2, на второй — 1/2ⁿ. Сравни perplexity и обычное среднее обратных вероятностей. Когда ответы совпадут?',
    label: 'Показатель n', min: 0, max: 10, start: 3,
    draw(n) {
      const second = 2 ** n
      const [losses, mean] = labs[158].run(1 / second)
      const perplexity = Math.exp(mean)
      return `<p>Потери для 1/2 и 1/${second}: ${losses[0].toFixed(4)} и ${losses[1].toFixed(4)}. Средняя потеря: ${mean.toFixed(4)}.</p>
        <p>Perplexity = exp(средняя потеря) = √(2 × ${second}) ≈ ${display(perplexity)}.</p>
        <p>Среднее обратных: (2 + ${second}) / 2 = ${(2 + second) / 2}. ${n === 1 ? 'Вероятности одинаковы, поэтому оба средних совпали.' : 'Обычное среднее больше. В perplexity сначала усредняют логарифмы, поэтому получается геометрическое среднее.'}</p>`
    },
  }
  experiments.set(158, { ...lossAndPerplexity, start: 1 })
  experiments.set(159, lossAndPerplexity)
  experiments.set(160, {
    question: 'Передвигай пробу по отрезку от 0 до 1, не включая 1. Сравни 0,49 и 0,50, затем 0,79 и 0,80. Какая сторона границы входит в интервал?',
    label: 'Проба x', min: 0, max: 0.99, step: 0.01, start: 0.49,
    draw(x) {
      const [ends, tests, word] = labs[160].run(x)
      const i = tests.indexOf('да')
      const start = ends[i - 1] ?? 0
      const { plot, line, dot, label } = courseUI.svg
      const X = p => 15 + 300 * p
      const chart = plot(330, 100, ends.map((end, j) => {
        const left = ends[j - 1] ?? 0
        return line(X(left), 42, X(end), 42, ['#3047ac', '#067364', '#953c0b'][j], 8) +
          label(X((left + end) / 2), 22, ['кот', 'пёс', 'мир'][j], '#203354', 'middle', 16)
      }).join('') + [0, ...ends].map(p => label(X(p), 87, String(p), '#203354', 'middle', 15)).join('') +
        line(X(x), 30, X(x), 65, '#141d33', 2) + dot(X(x), 60, '#141d33', 4), '',
      `Проба ${x} в интервале от ${start} включительно до ${ends[i]} не включительно: ${word}.`)
      return `${chart}<p>${start} ≤ ${x.toFixed(2)} &lt; ${ends[i]}. Выбор: «${word}».</p>
        <p>${x === start && i > 0 ? 'Проба равна прошлой правой границе. Строгое сравнение переводит нас к следующему слову.' : 'Левая граница входит в интервал, правая — нет. Ширина участка равна вероятности слова.'}</p>`
    },
  })
  experiments.set(161, {
    type: 'text', label: 'Проверочная фраза', start: 'пёс ест',
    question: 'Обучение: «кот спит», «кот ест», «пёс спит». Сравни «пёс ест» и «пёс играет». Сглаживание добавляет единицу каждому из пяти продолжений. Когда этого недостаточно?',
    draw(text) {
      if (!text.trim()) return '<p>Введи проверочную фразу. Например, «пёс ест».</p>'
      const words = [...text.trim().split(/\s+/), '</s>']
      let previous = '<s>', total = 0
      const rows = []
      for (const word of words) {
        const { count, denominator, probability } = smoothedTransition(previous, word)
        if (!probability) return `<p>Слово «${esc(word)}» вне словаря. В Rust вероятность равна 0. Конечной perplexity нет: нельзя получить конечную потерю −ln(0).</p>
          <p>Замени слово на «ест». Пара «пёс ест» не встречалась, но оба слова входят в словарь.</p>`
        const loss = -Math.log(probability)
        total += loss
        rows.push(`<tr><td>${previous === '<s>' ? 'Начало' : esc(previous)} → ${word === '</s>' ? 'конец' : esc(word)}</td><td>${count + 1}/${denominator}</td><td>${loss.toFixed(4)}</td></tr>`)
        previous = word
      }
      const mean = total / words.length
      return `<table><caption>Считаем каждый переход, включая конец фразы</caption><thead><tr><th>Переход</th><th>Доля</th><th>−ln p</th></tr></thead><tbody>${rows.join('')}</tbody></table>
        <p>Сумма потерь ≈ ${total.toFixed(4)}. Делим на число переходов ${words.length}, получаем ${mean.toFixed(4)}. Perplexity ≈ ${Math.exp(mean).toFixed(3)}.</p>
        <p>В числителе счётчик пары плюс 1. В знаменателе число наблюдений после предыдущего слова плюс 5. Проверочная фраза не меняет счётчики.</p>`
    },
  })
  experiments.set(162, {
    type: 'text', label: 'Одно слово запроса', start: 'cargo',
    question: 'В guide дважды написано cargo, в notes один раз: «cargo build cargo» и «модель cargo». Сравни запросы cargo, car и Cargo. Почему число вхождений отличается от числа найденных документов?',
    draw(text) {
      const query = text.trim()
      if (!query || /\s/.test(query)) return '<p>Введи одно слово без внутренних пробелов.</p>'
      const docs = [['guide', 'cargo build cargo'], ['notes', 'модель cargo']]
      const counts = docs.map(([, body]) => body.split(' ').filter(word => word === query).length)
      const hits = docs.filter((_, i) => counts[i]).map(([id]) => id)
      return `<p>Вхождения в guide и notes: ${display(counts)}. Список документов: ${display(hits)}.</p>
        <p>${hits.length ? 'Документ записываем один раз, даже если слово повторилось. Число повторов пригодится для TF, но не удлиняет список ID.' : 'Сравниваем целые слова с учётом регистра. Частичное совпадение и другая заглавная буква не подходят.'}</p>`
    },
  })
  experiments.set(163, {
    question: 'Слово встречается трижды в выбранном документе. Сравни два варианта IDF: из этого урока и с дополнительной единицей после логарифма, как в 166. Что произойдёт при охвате всех документов?',
    label: 'Документов со словом из 10', min: 1, max: 10, start: 2,
    draw(df) {
      const [, rarity, weight] = labs[163].run(df)
      return `<p>IDF = ln(11/${df + 1}) ≈ ${rarity.toFixed(4)}. Вес: 3 × IDF ≈ ${weight.toFixed(4)}.</p>
        <p>С единицей снаружи: 3 × (1 + IDF) ≈ ${(3 * (1 + rarity)).toFixed(4)}. Разница всегда равна частоте 3.</p>
        <p>${df === 10 ? 'При ln(1) = 0 первый вариант полностью убирает слово, второй сохраняет его частоту.' : 'Чем больше охват, тем меньше вклад редкости в обоих вариантах.'} Для сравнения меняем только IDF. В уроке 166 частоту ещё делят на длину текста.</p>`
    },
  })
  experiments.set(165, {
    question: 'Добавим к А (0,8), Б (0,3) и В (0,9) четвёртый документ Г. У кого останется второе место при ничьей? Сравни сначала сортировку и сначала отсечение.',
    label: 'Оценка Г', min: 0, max: 1, step: 0.05, start: 0.8,
    draw(score) {
      const docs = [['А', 0.8], ['Б', 0.3], ['В', 0.9], ['Г', score]]
      const rank = rows => rows.slice().sort((a, b) => b[1] - a[1]).map(([id]) => id)
      const order = rank(docs)
      return `<p>Сортировка всех: ${order.join(' → ')}. Первая двойка: ${display(order.slice(0, 2))}.</p>
        <p>Если сначала взять две первые записи: ${display(rank(docs.slice(0, 2)))}. Документ В с баллом 0,9 уже потерян.</p>
        <p>${score === 0.8 ? 'А и Г делят второе место по баллу. Стабильная сортировка оставляет А раньше Г, как во входном списке.' : score === 0.9 ? 'В и Г делят первое место. В стоял раньше, поэтому порядок сохраняется.' : score > 0.8 ? 'Г опередил А и вытеснил его из первой двойки.' : 'Г не набрал достаточно баллов, чтобы вытеснить А.'}</p>`
    },
  })
  experiments.set(166, {
    type: 'text', label: 'Поисковый запрос', start: 'модель данные cargo матрица числа строки',
    question: 'Документы из Rust: rust — «rust cargo память», ml — «модель данные обучение», math — «матрица числа строки». Проверь «матрица модель», «cargo cargo память» и «пирог». Почему иногда пропадает третий результат, а иногда нет ни одного?',
    draw(query) {
      const { docs, dictionary, words, norms, names, score, results } = atlas.searchDocuments(query)
      if (!words.length) return '<p>Введи слова запроса. Для начала попробуй «модель данные».</p>'
      if (!norms[3]) return '<p>В словаре нет слов запроса. Длина вектора равна 0, косинус не определён. Нет совпадений — не возвращаем случайный фрагмент. Сравниваем слова целиком, с учётом регистра.</p>'
      const known = words.filter(word => dictionary.includes(word))
      const hits = results.slice(0, 2)
      const ranked = results.map(i => `${names[i]} (${score[i].toFixed(3)})`).join(' → ')
      return `<p>Известных слов с повторами: ${known.length} из ${words.length}. Длина запроса: ${norms[3].toFixed(3)}. В каждом документе три слова; каждому из них соответствует своя ось.</p>
        <p>Положительные косинусы до ограничения: ${ranked}.</p>
        <p>После top-2:</p><ol>${hits.map(i => `<li>${names[i]}: «${docs[i]}»</li>`).join('')}</ol>
        <p>${results.length > 2 ? `У ${names[results[2]]} есть совпадение, но оба места заняты более высокими или равными оценками.` : 'Оставляем только положительные оценки. Если подходит один документ, второе место остаётся пустым.'} При ничьей сохраняем исходный порядок.</p>`
    },
  })
  experiments.set(150, {
    question: 'В тексте одного сообщения три раза написано «End». Сколько служебных границ получится, если разбить тот же текст на несколько сообщений?',
    label: 'Число сообщений', min: 1, max: 4, start: 1,
    draw(count) {
      return `<p>На каждое сообщение приходится один набор Start, Role, Text, End. Внутри Text по-прежнему три упоминания «End» на весь диалог.</p>
        <p><b>Служебных End: ${count}.</b> Если смешать поля и посчитать ещё и слова в тексте, получится ${count + 3}. Проверять нужно тип элемента.</p>`
    },
  })
  const imagePixels = Array.from({ length: 36 }, (_, i) => i + 1)
  experiments.set(179, {
    question: 'Найди пиксель 22 на изображении Rust. Какой у него номер патча и индекс внутри патча? Оба индекса считаем с нуля.',
    label: 'Число в пикселе', min: 1, max: 36, start: 22,
    draw(pixel) {
      const { plot, label } = courseUI.svg
      const patches = imagePatches(imagePixels)
      const patch = patches.findIndex(values => values.includes(pixel))
      const index = patches[patch].indexOf(pixel)
      const grid = imagePixels.map((value, i) => {
        const col = i % 6, row = Math.floor(i / 6)
        const x = 8 + 43 * col + (col >= 3 ? 6 : 0), y = 5 + 32 * row + (row >= 3 ? 6 : 0)
        const fill = value === pixel ? '#3047ac' : patches[patch].includes(value) ? '#c8d6ff' : '#eef1f7'
        return `<rect x="${x}" y="${y}" width="41" height="30" fill="${fill}"/>` +
          label(x + 20, y + 21, String(value), value === pixel ? 'white' : '#203354', 'middle', 17)
      }).join('')
      return plot(278, 208, grid, '', `Пиксель ${pixel}, патч ${patch}, индекс ${index}.`) +
        `<p>Строка ${Math.floor((pixel - 1) / 6)}, столбец ${(pixel - 1) % 6}. Патч ${patch}, индекс ${index}.</p>
        <p>Патч по строкам: ${display(patches[patch])}. Через каждые три числа переходим ниже, пропуская часть соседнего квадрата.</p>`
    },
  })
  experiments.set(180, {
    question: 'Меняй яркость нижнего правого пикселя 36 на изображении из 179. Первый патч остаётся запросом. Как изменение в дальнем углу доходит до него?',
    label: 'Яркость последнего пикселя', min: 0, max: 72, start: 36,
    draw(brightness) {
      const patches = imagePatches([...imagePixels.slice(0, -1), brightness])
      const totals = patches.map(patch => [0, 3, 6].map(i => sum(patch.slice(i, i + 3))))
      const rows = totals.map(parts => scale(parts, 1 / sum(parts)))
      const weights = soft(rows.map(key => dot(rows[0], key)))
      const context = mix(rows, weights)
      const show = row => `[${row.map(v => v.toFixed(5)).join(', ')}]`
      return `<p>Суммы строк последнего патча: ${display(totals[3])}. Делим на ${sum(totals[3])}: ${show(rows[3])}.</p>
        <p>Запрос: ${show(rows[0])}. Как в Rust, применяем softmax к скалярным произведениям без деления на √3. Веса: ${show(weights)}.</p>
        <p>Контекст первого патча: ${show(context)}.</p>
        <p>Последний патч служит и ключом, и значением. Его нижняя строка влияет и на долю внимания, и на то, что передаётся с этой долей.</p>`
    },
  })
  experiments.set(181, {
    question: 'В Rust один участок светлый (1), другой тёмный (0). Сравни верхнее и нижнее расположение светлого участка при разных весах мест. Когда перестановка незаметна?',
    label: 'Вес верхнего места', min: 0, max: 1, step: 0.05, start: 0.75,
    draw(top) {
      const weights = [top, 1 - top]
      return `<p>Средняя яркость в обоих случаях 0,5. Веса мест: ${display(weights)}.</p>
        <p>Светлый сверху: ${display(dot([1, 0], weights))}. Светлый снизу: ${display(dot([0, 1], weights))}.</p>
        <p>${top === 0.5 ? 'Равные веса скрыли перестановку.' : `Сильнее влияет ${top > 0.5 ? 'верхнее' : 'нижнее'} место.`} Коэффициенты остались на местах, а яркости поменялись. В 180 ключи перемещались вместе со значениями.</p>`
    },
  })
  experiments.set(182, {
    question: 'Оставь первые две строки из Rust. Последнюю замени на [x, x, ½]. Сравни первый выход при трёх правилах доступа. Чем исключение последнего ключа отличается от причинной маски?',
    label: 'Число x в последней строке', min: -2, max: 9, start: 1,
    draw(x) {
      const rows = [states[0], states[1], [x, x, 0.5]]
      const context = count => {
        const visible = rows.slice(0, count)
        return display(attention(rows[0], visible, visible)[3].map(value => +value.toFixed(4)))
      }
      return `<p>Все три источника: ${context(3)}. Без последнего: ${context(2)}. Причинная маска: ${context(1)}.</p>
        <p>Закрытие последнего ключа оставляет второй источник. При генерации первая позиция ещё не видит даже его. В обоих ограниченных вариантах изменение третьей строки не доходит до первого выхода.</p>`
    },
  })
  experiments.set(321, {
    question: 'Два ключа изображения [0, ln 3] и значения [2, 6] остаются прежними. Меняй текстовый запрос q. Если при q = 1 результат 5, даст ли q = 2 результат 6?',
    label: 'Запрос q', min: -4, max: 4, step: 0.25, start: 1,
    draw(q) {
      const [, weights, parts, result] = cross(q)
      return `<p>Отношение второго веса к первому: exp(q × ln 3) = 3^(${q}) ≈ ${display(3 ** q)}. Доли: ${display(weights)}.</p>
        <p>Вклады: ${display(parts)}. Контекст: ${display(result)}.</p>
        <p>${q === 0 ? 'Обе оценки равны нулю, поэтому получаем среднее.' : 'Оба веса положительны. Результат лежит строго между 2 и 6.'} При q = 2 отношение равно 9, поэтому второму источнику достаётся 9/10.</p>`
    },
  })
  experiments.set(184, {
    question: 'В Rust видим ID [0, MASK, 2]. Меняй только правильный ID, скрытый под MASK. Что должно остаться неизменным, если ответ не просочился во вход?',
    label: 'Скрытый ID', min: 0, max: 2, start: 1,
    draw(target) {
      const masked = [states[0], [0, 0, 0], states[2]]
      const [, , weights, context] = attention(masked[1], masked, masked)
      const scores = states.map(row => dot(row, context)), probabilities = soft(scores)
      const best = scores.indexOf(Math.max(...scores))
      return `<p>Нулевой запрос MASK даёт одинаковые веса позиций: ${display(weights)}. Контекст: ${display(context)}.</p>
        <p>Второй softmax работает по ID словаря. Оценки: ${display(scores)}. Вероятности: ${display(probabilities)}. Прогноз: ID ${best}.</p>
        <p>Цель: ID ${target}. Вероятность цели: ${probabilities[target].toFixed(4)}. Потеря −ln p: ${(-Math.log(probabilities[target])).toFixed(4)}.</p>
        <p>Цель выбирает число для расчёта потери. Она не участвует ни в вычислении контекста, ни в выборе самого вероятного ID.</p>`
    },
  })
  experiments.set(183, {
    question: 'К двум словам со значениями 1 и 3 добавляй PAD со значением 0. Все логиты одинаковы. Проверь, достаточно ли занулить значения без маски.',
    label: 'Число PAD', min: 0, max: 6, start: 1,
    draw(count) {
      return `<p>Без маски у каждого слова вес 1/${2 + count}. Выход (1 + 3)/${2 + count} ≈ ${display(4 / (2 + count))}.</p>
        <p>С маской: (1 + 3)/2 = 2. <b>${count ? 'Нулевые значения отняли часть веса у слов.' : 'Без дополнения оба расчёта совпали.'}</b></p>`
    },
  })
  experiments.set(185, {
    question: 'В Rust история начинается с ID 0 и 1. Замени третий ID, оставляя его на месте 2. Сравни, какую строку читаем из словаря и какую — из таблицы позиций.',
    label: 'ID в позиции 2', min: 0, max: 2, start: 0,
    draw(id) {
      const dictionary = [[1, 0, 0.5], [0, 1, 0.5], [0.5, 0.5, 0.5]]
      const offsets = [[0, 0, 0], [0.1, 0, 0.5], [0.2, 0, 0.5]]
      const ids = [0, 1, id]
      return ids.map((token, i) => `<p>Место ${i}, ID ${token}: ${display(dictionary[token])} + ${display(offsets[i])} = ${display(add(dictionary[token], offsets[i]))}.</p>`).join('') +
        `<p>${id === 2 ? 'Сейчас все ID разные. Выбери 0 или 1, чтобы получить повтор.' : `У мест ${id} и 2 совпадает словарная часть, но различаются позиционные добавки.`} Третья строка таблицы позиций всегда одна и та же.</p>`
    },
  })
  experiments.set(341, {
    question: 'Оставь логиты Rust [0, 10, 30]. Меняй предел C. Сравни жёсткую обрезку и C × tanh(x/C). Когда жёсткая граница создаёт ничью?',
    label: 'Предел C', min: 5, max: 30, start: 10,
    draw(limit) {
      const logits = [0, 10, 30]
      const hard = logits.map(value => Math.min(limit, value))
      const smooth = logits.map(value => limit * Math.tanh(value / limit))
      const row = (name, values) => `<p>${name}: ${display(values.map(value => +value.toFixed(3)))}. Вероятность последнего: ${soft(values)[2].toFixed(10)}.</p>`
      return row('Без ограничения', logits) + row('Жёстко', hard) + row('Плавно', smooth) +
        `<p>${hard[1] === hard[2] ? 'После обрезки два лидера равны.' : 'После обрезки лидер сохранился.'} При плавном ограничении разрыв между ними ${display(smooth[2] - smooth[1])}. Вероятности считаем до округления оценок.</p>`
    },
  })
  experiments.set(187, {
    question: 'Замени последнюю строку на [x, x, ½], как в 182. Теперь включи причинную маску для всех трёх запросов. Какие выходы можно использовать повторно?',
    label: 'Значение x', min: -2, max: 9, start: 1,
    draw(x) {
      const rows = [states[0], states[1], [x, x, 0.5]]
      const outputs = rows.map((query, i) => {
        const prefix = rows.slice(0, i + 1)
        const context = attention(query, prefix, prefix)[3]
        return `<p>Позиция ${i}, источники 0…${i}: ${display(context.map(value => +value.toFixed(5)))}.</p>`
      })
      return outputs.join('') + '<p>Первые два результата можно сохранить: последний ключ не попал даже в их знаменатели. У третьей позиции изменяются и запрос, и последний источник.</p>'
    },
  })
  experiments.set(277, {
    question: 'Оценки [0, 0, ln 2], значения [2, 4, 6]. Меняй размер блока, не меняя данные. После какого блока приходится корректировать старые суммы?',
    label: 'Позиций в блоке', min: 1, max: 3, start: 2,
    draw(size) {
      const pairs = [[0, 2], [0, 4], [Math.log(2), 6]]
      const blocks = []
      for (let i = 0; i < pairs.length; i += size) blocks.push(pairs.slice(i, i + size))
      const trace = onlineAttention(blocks)
      return trace.map(({ maximum, correction, carried, totals }, i) =>
        `<p>Блок ${i + 1}, максимум ${display(maximum)}. ${i ? `Старые суммы × ${display(correction)} → ${display(carried)}.` : 'Начинаем с двух нулей.'} После добавления: знаменатель ${display(totals[0])}, числитель ${display(totals[1])}.</p>`).join('') +
        `<p>Ответ: ${display(trace.at(-1).output)}. ${size === 3 ? 'Весь ряд поместился в один блок. Старых сумм нет.' : 'Перед последним блоком максимум вырос. Без поправки получились бы одинаковые веса и ответ 4.'}</p>`
    },
  })
  experiments.set(343, {
    question: 'Проведи один запрос через блоки 0 и 1 в обоих порядках. У них ключи 0 и ln 3, значения 2 и 6. Что зависит от порядка, а что только от запроса?',
    label: 'Запрос q', min: -3, max: 3, step: 0.25, start: 1,
    draw(q) {
      const blocks = [[[0, 2]], [[q * Math.log(3), 6]]]
      const route = order => {
        const [first, last] = onlineAttention(order.map(owner => blocks[owner]))
        const [denominator, numerator] = last.totals
        return `<p>Путь ${order.join(' → ')}. Первый ответ: ${first.output}. Поправка старых сумм: × ${display(last.correction)}. Итог: ${display(numerator)} / ${display(denominator)} ≈ ${display(last.output)}.</p>`
      }
      return route([0, 1]) + route([1, 0]) +
        `<p>Обычное внимание: ${display(cross(q)[3])}. Среднее локальных ответов: 4. ${q === 0 ? 'При равных оценках оба способа совпали.' : 'Простое среднее потеряло различие весов. В кольце сохраняем обе суммы до конца обхода.'}</p>`
    },
  })
  experiments.set(186, {
    question: 'Первый логит зафиксирован на 1000. Меняй только разность второго и первого. При каком разрыве доли сравняются?',
    label: 'Разность логитов', min: -4, max: 4, start: 1,
    draw(gap) {
      const logits = [1000, 1000 + gap]
      const shifted = logits.map(value => value - Math.max(...logits))
      return `<p>Логиты ${display(logits)}. После вычитания максимума ${display(shifted)}.</p>
        <p><b>Доли: ${display(soft(logits))}.</b> ${gap ? `Выше вероятность ${gap > 0 ? 'второго' : 'первого'} кандидата.` : 'Экспоненты одинаковы: 1 и 1.'} Общий сдвиг не меняет разность логитов.</p>`
    },
  })
  const vectorAt = (row, places = 4) => display(row.map(value => +value.toFixed(places)))
  experiments.set(188, {
    question: 'На входе Rust [1, 2, ½], [3, 1, ½], [2, 4, ½]. Первая голова оставляет координаты 0 и 2, вторая — только 1. Остальные зануляются. Совпадает ли самый весомый источник у обеих голов?',
    label: 'Позиция запроса с нуля', min: 0, max: 2, start: 1,
    draw(position) {
      const rows = [[1, 2, 0.5], [3, 1, 0.5], [2, 4, 0.5]].slice(0, position + 1)
      const head = mask => {
        const projected = rows.map(row => row.map((value, i) => value * mask[i]))
        const [, , weights, output] = attention(projected.at(-1), projected, projected)
        return { weights, output, best: weights.indexOf(Math.max(...weights)) }
      }
      const a = head([1, 0, 1]), b = head([0, 1, 0])
      return [a, b].map((h, i) => `<p>Голова ${i + 1}: доли ${vectorAt(h.weights)}, лидер ${h.best}. Выход ${vectorAt(h.output, 3)}.</p>`).join('') +
        `<p>Итог: ${vectorAt([a.output[0], b.output[1], a.output[2]], 3)}. ${a.best === b.best ? 'Доступен один источник, поэтому выбора нет.' : 'Головы выбрали разных лидеров.'} В обоих случаях делитель √3: нулевые координаты остались в массиве.</p>`
    },
  })
  experiments.set(189, {
    question: 'Сравни три позиции pre-norm блока Rust. В отличие от короткого прогноза, у строки три координаты, а выход ReLU умножаем на 0,2. Что именно проходит по прямому пути?',
    label: 'Позиция с нуля', min: 0, max: 2, start: 0,
    draw(position) {
      const input = states[position], prefix = states.slice(0, position + 1).map(ln)
      const context = attention(prefix.at(-1), prefix, prefix)[3]
      const intermediate = add(input, context)
      const update = scale(ln(intermediate).map(relu), 0.2)
      return `<p>Запрос после LayerNorm: ${vectorAt(prefix.at(-1))}. Внимание: ${vectorAt(context)}.</p>
        <p>Прибавляем внимание к исходной строке ${display(input)}. Сумма: ${vectorAt(intermediate)}.</p>
        <p>Поправка 0,2 × ReLU нормализованной суммы: ${vectorAt(update)}. Выход: ${vectorAt(add(intermediate, update))}.</p>
        <p>Второй прямой путь сохраняет первую сумму. После последнего сложения в этом блоке нет LayerNorm.</p>`
    },
  })
  experiments.set(190, {
    question: 'У двух токенов оценки 0 и −d. Правильный токен второй. Увеличь отставание d до 2000. Что будет с −ln(p), если сначала округлить вероятность до точности f64?',
    label: 'Отставание цели d', min: 0, max: 2000, step: 10, start: 10,
    draw(gap) {
      const probability = soft([0, -gap])[1]
      const loss = gap + Math.log1p(Math.exp(-gap))
      return `<p>Вероятность цели: ${probability.toExponential(4)}. ${probability ? `Через вероятность: ${display(-Math.log(probability))}.` : 'После округления p = 0, поэтому −ln(p) даёт бесконечность.'}</p>
        <p>Из логитов: d + ln(1 + exp(−d)) = ${display(loss)}.</p>
        <p>Разность максимума и оценки цели равна ${gap}. Она остаётся в сумме, даже если малая экспонента уже не представима.</p>`
    },
  })
  experiments.set(191, {
    question: 'Оставь на втором месте ID 1, меняй первый ID. Вектор второй позиции до внимания равен [0,1; 1; 0]. Почему итог зависит от первого токена?',
    label: 'Первый ID', min: 0, max: 2, start: 0,
    draw(id) {
      const { input, weights, context, hidden } = decoderLast([id, 1])
      return `<p>История [${id}, 1]. Доли источников: ${vectorAt(weights)}. Контекст: ${vectorAt(context)}.</p>
        <p>Вход ${display(input)} + контекст → ${vectorAt(hidden)}.</p>
        <p>${id === 2 ? 'Третью координату принёс первый токен: только у ID 2 она равна 1.' : 'Оба словарных вектора заканчиваются нулём. Выбери ID 2 и проследи за третьей координатой.'}</p>`
    },
  })
  experiments.set(192, {
    type: 'text', label: 'История ID', start: '01',
    question: 'Введи от 1 до 8 цифр 0, 1 или 2 без пробелов. Сравни 01 и 2. На каждом из трёх шагов берём последнюю строку, при ничьей выбираем меньший ID.',
    draw(text) {
      if (!/^[012]{1,8}$/.test(text)) return '<p>Нужно от 1 до 8 цифр из словаря 0, 1, 2.</p>'
      const ids = [...text].map(Number), steps = []
      for (let step = 1; step <= 3; step++) {
        const { scores, chosen } = decoderLast(ids)
        const tie = scores.filter(score => score === scores[chosen]).length > 1
        steps.push(`<p>Шаг ${step}, строка ${ids.length - 1}: ${vectorAt(scores)} → ID ${chosen}.${tie ? ' Ничья: берём меньший ID.' : ''}</p>`)
        ids.push(chosen)
      }
      return steps.join('') + `<p>История после трёх шагов: ${display(ids)}. Оценка ID 2 равна среднему первых двух. Она не может оказаться строго выше обеих.</p>`
    },
  })
  experiments.set(193, {
    question: 'В Rust обучаем только выходные веса на [0] → 1 и [1] → 0 с шагом 0,2. Сравни шаги 0, 1, 10 и 100. Почему третий вес не растёт?',
    label: 'Число шагов обучения', min: 0, max: 100, start: 1,
    draw(steps) {
      const { weights, losses, loss } = fitFrozenHead(steps)
      return `<p>Веса: ${vectorAt(weights)}. Проверочные потери для [0, 0] и [1, 1]: ${vectorAt(losses)}. Среднее: ${loss.toFixed(4)}.</p>
        <p>Учебные признаки [2, 0, 0] и [0, 2, 0] вычислены до обучения. На каждом шаге градиент третьего веса умножается на ноль. Проверочные примеры в обновление не входят.</p>`
    },
  })
  experiments.set(320, {
    question: 'Поменяй среднюю координату строки ID 1. Сравни фиксированное состояние [1, 2, 1] с пересчитанным [1, x, 1] из Rust. Почему при x = 3 получаются 6 и 9?',
    label: 'Координата x общей таблицы', min: -3, max: 4, start: 3,
    draw(x) {
      const [embedding, fixed] = labs[320].run(x)
      const state = [1, embedding[1], 1]
      return `<p>Вход ID 1: ${display(embedding)}. При фиксированном состоянии оценка ID 1: ${x} × 2 = ${fixed[1]}.</p>
        <p>Новое состояние: ${display(state)}. Оценка ID 1: ${x} × (${x}) = ${dot(embedding, state)}.</p>
        <p>При пересчёте меняются оба множителя. Квадрат получился из-за конкретного правила построения состояния, а не из-за одного только связывания весов.</p>`
    },
  })
  experiments.set(253, {
    question: 'В полной истории 5 символов hello. Меняй длину окна генерации. Какие символы попадут в модель и из какой строки нужно взять оценки следующего символа?',
    label: 'Максимальная длина окна', min: 1, max: 6, start: 3,
    draw(size) {
      const history = [...'hello'], context = history.slice(-size)
      return `<p>История: hello. Вход: ${context.join('')}. Исключено слева: ${history.length - context.length}.</p>
        <p>Внутри окна последняя строка имеет индекс ${context.length - 1} с нуля. Она соответствует символу o на месте 4 полной истории.</p>
        <p>${size > history.length ? 'Окно длиннее истории. Пустую строку справа не добавляем.' : 'После выбора символа допишем его к полной истории и снова возьмём её конец.'} Здесь показываем только выбор строки, без запуска обученной модели.</p>`
    },
  })
  experiments.set(287, {
    type: 'text', label: 'Корпус из букв А, Б и В', start: 'АБАБАВ',
    question: 'Введи до 16 кириллических букв без пробелов. Сравни ААБ, АВ и БА. Когда вероятность Б после А равна нулю, а когда данных для расчёта нет?',
    draw(text) {
      const tokens = [...text.toUpperCase()]
      if (!/^[АБВ]{1,16}$/.test(tokens.join(''))) return '<p>Используй от 1 до 16 букв А, Б, В без пробелов.</p>'
      const targets = tokens.slice(1).filter((_, i) => tokens[i] === 'А')
      const counts = [...'АБВ'].map(letter => targets.filter(token => token === letter).length)
      return `<p>Пар во всём тексте: ${tokens.length - 1}. Продолжения А: ${display(targets)}. Счётчики А, Б, В: ${display(counts)}.</p>
        <p>${targets.length ? `Доля Б после А: ${counts[1]}/${targets.length} ≈ ${display(counts[1] / targets.length)}.` : 'Доля Б после А не определена: нет пар с первым символом А.'}</p>
        <p>${tokens.at(-1) === 'А' ? 'Последняя А пока не имеет продолжения. Допиши Б.' : 'В знаменатель входят все продолжения А, включая ещё одну А.'}</p>`
    },
  })
  experiments.set(291, {
    question: 'Оставь бюджет N × D = 16. Меняй коэффициент c в потере 1/√N + c/√D. Какая из пяти моделей Rust окажется лучшей, если нехватка данных станет дороже?',
    label: 'Коэффициент c', min: 0.25, max: 4, step: 0.25, start: 1,
    draw(penalty) {
      const rows = [1, 2, 4, 8, 16].map(size => {
        const [tokens, , loss] = scalingTradeoff(size, penalty)
        return { size, tokens, loss }
      })
      const best = rows.reduce((a, b) => a.loss <= b.loss ? a : b)
      return `<p>Размеры N: ${display(rows.map(row => row.size))}. Объёмы D: ${display(rows.map(row => row.tokens))}.</p>
        <p>Потери в том же порядке: ${vectorAt(rows.map(row => row.loss))}.</p>
        <p>Минимум среди пяти: N = ${best.size}, D = ${best.tokens}. ${penalty === 1 ? 'Оба штрафа симметричны.' : penalty > 1 ? 'Больший штраф за нехватку данных делает более длинное обучение выгоднее.' : 'Штраф за нехватку данных уменьшился, поэтому можно рассмотреть более крупную модель.'} Сравнение сделано до округления.</p>`
    },
  })
  experiments.set(278, {
    question: 'А «уснула» стоит 0,6 за один токен. У Б «включила чайник» три потери: 0,2; 0,2 и меняемая третья. Когда сумма и среднее выберут разные ответы? При ничьей оставляем А.',
    label: 'Потеря третьего токена Б', min: 0, max: 2, step: 0.1, start: 0.3,
    draw(last) {
      const tenths = 4 + Math.round(10 * last)
      const totalWinner = tenths < 6 ? 'Б' : 'А', meanWinner = tenths < 18 ? 'Б' : 'А'
      return `<p>Б: сумма ${tenths / 10}, среднее ${display(tenths / 30)}. У А оба числа 0,6.</p>
        <p>По сумме: ${totalWinner}. По среднему: ${meanWinner}.</p>
        <p>${tenths === 6 ? 'Суммы равны.' : tenths === 18 ? 'Средние равны.' : totalWinner !== meanWinner ? 'Потеря Б больше в целом, но меньше на один токен.' : 'Оба правила выбрали одно продолжение.'} Для победы Б по среднему его сумма должна быть меньше 3 × 0,6 = 1,8. Единица длины здесь токен, а не слово.</p>`
    },
  })
  experiments.set(292, {
    type: 'text', label: 'Одна фраза из обучения', start: 'кот спит',
    question: 'Тест Rust: «Кот спит!» и «Пёс бежит» решены верно, «Снег идёт» — неверно. Замени учебную фразу на «СНЕГ, идёт!» или «котспит». Как изменится оценка после исключения совпадений?',
    draw(text) {
      const normalize = value => value.toLowerCase().split(/[^\p{Alphabetic}\p{Number}]+/u).filter(Boolean).join(' ')
      const training = normalize(text)
      if (!training) return '<p>Нужна фраза с буквами или цифрами.</p>'
      const test = [['Кот спит!', true], ['Пёс бежит', true], ['Снег идёт', false]]
      const clean = test.filter(([phrase]) => normalize(phrase) !== training)
      const removed = test.find(([phrase]) => normalize(phrase) === training)
      return `<p>После обработки: «${esc(training)}». ${removed ? `Исключаем «${removed[0]}».` : 'Точного совпадения нет.'}</p>
        <p>До очистки: 2/3. После: ${clean.filter(([, correct]) => correct).length}/${clean.length}.</p>
        <p>${removed ? 'Состав теста изменился, ответы модели остались прежними. Удаление ошибки повышает долю верных, удаление попадания снижает.' : 'Границы слов сохраняются. Перефразировки и замена ё на е тоже могут пройти такой фильтр.'}</p>`
    },
  })
  experiments.set(311, {
    question: 'Из десяти архивных решений два верны. Сравни k разных записей с k независимыми запусками при вероятности успеха 0,2. Что произойдёт при переходе от 8 к 9?',
    label: 'Число попыток k', min: 1, max: 10, start: 2,
    draw(k) {
      const choose = (n, count) => {
        if (count > n) return 0
        let ways = 1
        for (let i = 1; i <= count; i++) ways = ways * (n - i + 1) / i
        return ways
      }
      const all = choose(10, k), misses = choose(8, k)
      return `<p>Наборов: ${all}. Только из ошибок: ${misses}. С успехом: ${all - misses}/${all} ≈ ${((all - misses) / all).toFixed(5)}.</p>
        <p>Независимо: 1 − 0,8^${k} ≈ ${(1 - 0.8 ** k).toFixed(5)}.</p>
        <p>${k > 8 ? 'В архиве нельзя набрать столько разных ошибок. У новых запусков такой гарантии нет.' : k === 1 ? 'При одном выборе вероятности совпали.' : 'После первой архивной ошибки среди девяти оставшихся записей по-прежнему два успеха. Для независимого запуска шанс остаётся 0,2.'}</p>`
    },
  })
  experiments.set(194, {
    question: 'Возьми [3, 4] из Rust, ε = 10⁻⁸ и единичные веса. Умножь вход на 10 в выбранной степени. Сравни очень маленькие и очень большие координаты.',
    label: 'Показатель степени', min: -200, max: 200, start: 0,
    draw(power) {
      const input = scale([3, 4], 10 ** power)
      const direct = mean(input.map(sq))
      return `<p>Вход: ${display(input)}. Среднее квадратов напрямую: ${Number.isFinite(direct) ? display(direct) : 'переполнение'}.</p>
        <p>RMSNorm с предварительным делением: ${display(unitRms(input, 1e-8))}.</p>
        <p>${direct === 0 ? 'Квадраты округлились до нуля, хотя вход ненулевой.' : direct < 1e-8 ? 'В знаменателе преобладает ε, поэтому масштаб входа теперь важен.' : 'Среднее квадратов больше ε.'} В Rust делим и вход, и √ε на максимум из |x₁|, |x₂| и √ε. Тогда перед возведением в квадрат ни одно число по модулю не больше 1.</p>`
    },
  })
  experiments.set(195, {
    question: 'Сдвинь обе позиции 3 и 8 на одно число. За позицию поворачиваем каждую пару на 0,2 радиана. Что произойдёт со скалярным произведением, если передвигать только ключ?',
    label: 'Сдвиг позиций', min: 0, max: 30, start: 0,
    draw(offset) {
      const { plot, line, label } = courseUI.svg
      const pair = position => rotate([1, 0], position * 0.2)
      const query = pair(3 + offset), key = pair(8 + offset)
      const ray = ([x, y], color, mark) => line(140, 113, 140 + 80 * x, 113 - 80 * y, color, 3) +
        label(140 + 96 * x, 119 - 96 * y, mark, color, 'middle', 17)
      const chart = plot(280, 226, '<circle cx="140" cy="113" r="80" fill="none" stroke="#8595af"/>' +
        line(60, 113, 220, 113, '#aeb9d9') + line(140, 33, 140, 193, '#aeb9d9') +
        ray(query, '#3047ac', 'Q') + ray(key, '#913412', 'K'), '',
        `Запрос в позиции ${3 + offset}, ключ в позиции ${8 + offset}. Разность углов один радиан.`)
      return `${chart}<p>Позиции ${3 + offset} и ${8 + offset}. Разность углов 5 × 0,2 = 1 рад. Q·K = ${dot(query, key).toFixed(4)}.</p>
        <p>Если сдвинуть только ключ: позиции 3 и ${8 + offset}, Q·K = ${dot(pair(3), key).toFixed(4)}. Общий поворот сохраняет угол между векторами, одиночный меняет его.</p>`
    },
  })
  experiments.set(298, {
    question: 'Сравни три частоты Rust: 1, 0,1 и 0,01 рад за позицию. Оставляем соответственно всю исходную частоту, половину и ноль. Оставшуюся долю берём от частоты, делённой на 4.',
    label: 'Номер позиции', min: 0, max: 32, start: 4,
    draw(position) {
      const original = scale([1, 0.1, 0.01], position)
      const adjusted = original.map((angle, i) => angle * labs[298].run([1, 0.5, 0][i])[0])
      return `<p>Исходные углы: ${display(original)} рад. Если замедлить все пары: ${display(scale(original, 0.25))} рад.</p>
        <p>При разном замедлении: ${display(adjusted)} рад. ${position === 0 ? 'На позиции 0 все углы нулевые. Сдвинь ползунок вправо.' : 'Первая пара не замедлилась, последняя вращается вчетверо медленнее. Средняя сохраняет 62,5% исходной частоты.'}</p>`
    },
  })
  experiments.set(196, {
    question: 'Две группы K/V из Rust обслуживают четыре головы. Сравни головы 0 и 1, затем 2 и 3. Одинаковы ли ответы при общей таблице?',
    label: 'Номер головы с нуля', min: 0, max: 3, start: 0,
    draw(head) {
      const queries = [[1, 0, 0], [0, 1, 0], [1, 1, 1], [-1, 1, 0]]
      const [a, b, c] = [[1, 0, 0], [0, 1, 0], [0, 0, 1]]
      const [, groups, size] = labs[196].run(2), group = groups[head]
      const keys = group ? [b, a, c] : [a, b, c]
      const values = group ? [[0.2, 0.8, 0], [0.8, 0.2, 0], c] : keys
      const [raw, , weights, context] = attention(queries[head], keys, values)
      return `<p>Группа ${group}. Запрос ${display(queries[head])}. Произведения с ключами: ${display(raw)}.</p>
        <p>После деления на √3 и softmax: ${vectorAt(weights)}. Контекст: ${vectorAt(context)}.</p>
        <p>${head === 2 ? 'Оценки равны, поэтому усреднили все три значения.' : 'Соседняя голова в группе использует те же K и V, но другой запрос.'} В кэше ${size} чисел вместо ${labs[196].run(4)[2]}. Число запросов осталось равным четырём.</p>`
    },
  })
  experiments.set(197, {
    question: 'Масштабируй запрос [2, 1], сохраняя ключ [1, 3]. В обоих расчётах поворачиваем Q на 0,2 рад, K на 0,1 рад и делим произведение на √2. Что меняет RMSNorm до поворота?',
    label: 'Множитель запроса', min: -10, max: 10, step: 0.5, start: 1,
    draw(factor) {
      const q = scale([2, 1], factor), k = [1, 3]
      const score = (a, b) => dot(rotate(a, 0.2), rotate(b, 0.1)) / Math.SQRT2
      return `<p>Без нормировки: ${score(q, k).toFixed(6)}. С RMSNorm обеих пар (ε = 10⁻⁶): ${score(unitRms(q, 1e-6), unitRms(k, 1e-6)).toFixed(6)}.</p>
        <p>${factor === 0 ? 'Нулевой запрос остаётся нулевым благодаря ε.' : factor < 0 ? 'Отрицательный множитель развернул запрос. Нормализация не отменяет смену направления.' : 'Положительный множитель почти не влияет на нормализованную оценку. Она может превышать 1: это не вероятность.'}</p>`
    },
  })
  experiments.set(198, {
    question: 'У входа [1, y] из Rust управление равно 1 − y, основная ветвь равна 1 + y. При каких двух значениях y результат станет нулевым по разным причинам?',
    label: 'Вторая координата y', min: -4, max: 4, step: 0.25, start: -2,
    draw(y) {
      const gate = 1 - y, up = 1 + y, silu = labs[198].run(gate)[1]
      return `<p>SiLU(${gate}) ≈ ${display(silu)}. Основная ветвь: ${up}. Выход с весом 0,5: ${display(0.5 * silu * up)}.</p>
        <p>${gate === 0 ? 'Ноль поступил на управление. SiLU(0) = 0.' : up === 0 ? 'Управление ненулевое, но основная ветвь передала ноль.' : 'В этой версии обе ветви зависят от одного входа. Проверь y = −1 и y = 1.'}</p>`
    },
  })
  experiments.set(336, {
    question: 'Значения 6 и 10 смешаны поровну. Меняй вход вентиля в единицах ln 3. Может ли обычное перераспределение весов внимания дать такой же результат?',
    label: 'Коэффициент перед ln 3', min: -4, max: 4, start: -1,
    draw(power) {
      const gate = 1 / (1 + 3 ** -power)
      const [, output] = labs[336].run(gate)
      return `<p>Вентиль σ(${power} × ln 3) = ${display(gate)}. Выход: 8 × ${display(gate)} ≈ ${display(output)}.</p>
        <p>${output < 6 ? 'Выход ниже 6. Ни одна смесь этих двух значений с неотрицательными долями суммы 1 его не даст.' : `Такой же результат без вентиля дали бы доли ${display([(10 - output) / 4, (output - 6) / 4])}.`} В самом опыте веса остаются равными.</p>`
    },
  })
  experiments.set(199, {
    question: 'Возьми третий запрос Rust. Измени первую координату старого V₀, сохранив все ключи. Сравни правильный пересчёт с чтением устаревшей пары из кэша.',
    label: 'Первая координата V₀', min: -4, max: 8, start: 2,
    draw(first) {
      const stale = cached(2)[2][3]
      const updated = [[first, 0, 0.5], ...values.slice(1)]
      const [, , weights, fresh] = attention(states[2], keys, updated)
      return `<p>Доли: ${vectorAt(weights)}. Старая запись: ${vectorAt(stale)}. После обновления: ${vectorAt(fresh)}.</p>
        <p>Изменение первой координаты: ${weights[0].toFixed(4)} × (${first} − 2) ≈ ${(fresh[0] - stale[0]).toFixed(4)}.</p>
        <p>${first === 2 ? 'Кэш соответствует источникам. Измени значение.' : 'Старый кэш уже даёт неверный ответ.'} Здесь меняем только одно V. При редактировании токена могут измениться также ключи и последующие состояния.</p>`
    },
  })
  experiments.set(338, {
    question: 'В памяти [4, 0] первый ключ [1, 0] читает 4. Запиши цель 6 по второму единичному ключу с шагом 1. Поверни его от совпадения с первым ключом до прямого угла.',
    label: 'Угол между ключами, градусы', min: 0, max: 90, start: 0,
    draw(angle) {
      const key = rotate([1, 0], angle * Math.PI / 180), state = [4, 0]
      const prediction = dot(state, key), next = add(state, scale(key, 6 - prediction))
      return `<p>Второй ключ: ${vectorAt(key)}. До записи он читает ${display(prediction)}. Прибавляем (6 − ${display(prediction)}) × ключ.</p>
        <p>Память: ${vectorAt(next)}. Второй ключ читает ${display(dot(next, key))}. Первый теперь читает ${display(next[0])}.</p>
        <p>${angle === 90 ? 'Ключи перпендикулярны. Новая запись не затронула первую координату.' : 'Поправка направлена вдоль второго ключа, но имеет проекцию и на первый. Прежний ответ изменился.'}</p>`
    },
  })
  experiments.set(200, {
    question: 'В Rust четыре оценки [x, 0,2, −x, −0,2]. Эксперты умножают x на 1, 2, −1 и ½ соответственно. Меняй x. Совпадает ли лидер по весу с лидером по модулю вклада?',
    label: 'Первый признак x', min: -1, max: 1, step: 0.1, start: 0.8,
    draw(x) {
      const scores = [x, 0.2, -x, -0.2]
      const { chosen, weights, outputs, parts, result } = topTwoExperts(scores, i => x * [1, 2, -1, 0.5][i])
      return `<p>Оценки: ${display(scores)}. Выбраны ID ${display(chosen)}. При равенстве первым идёт меньший ID.</p>
        <p>Доли: ${vectorAt(weights)}. Ответы экспертов: ${display(outputs)}. Вклады: ${vectorAt(parts)}. Сумма: ${result.toFixed(4)}.</p>
        <p>${weights[0] === weights[1] ? 'Оба веса одинаковы.' : Math.abs(parts[1]) > Math.abs(parts[0]) ? 'Второй эксперт получил меньший вес, но его вклад по модулю больше.' : 'Первый эксперт получил больший вес.'} Для вклада важны и доля, и ответ.</p>`
    },
  })
  experiments.set(295, {
    question: 'Из восьми входов часть равна +1, остальные −1. По знаку первая ветвь получает положительные входы, вторая отрицательные. Что изменится при перекосе нагрузки?',
    label: 'Число положительных входов', min: 0, max: 8, start: 4,
    draw(count) {
      const load = [count, 8 - count]
      return `<p>Плотный вариант: по 8 вызовов каждой ветви, всего 16. После выбора: ${display(load)}, всего ${sum(load)}.</p>
        <p>Пусть ветви работают параллельно и каждая обрабатывает один вход за такт. Число тактов без учёта пересылок: ${Math.max(...load)}.</p>
        <p>${count === 4 ? 'Обе ветви закончат одновременно.' : 'Одна ветвь закончит раньше. Общее время задаёт более загруженная ветвь.'} Количество умножений одинаково для всех разбиений после выбора.</p>`
    },
  })
  experiments.set(201, {
    question: 'Проследи полный четырёхмерный пример Rust. Сравни первую позицию с двумя следующими. Почему при первом запросе SwiGLU не даёт поправки?',
    label: 'Позиция с нуля', min: 0, max: 2, start: 0,
    draw(position) {
      const { weights, context, residual, update, output } = sequenceBlock(position)
      return `<p>Общие K и V, разные запросы. Доли первой головы: ${vectorAt(weights[0])}. Второй: ${vectorAt(weights[1])}.</p>
        <p>Среднее контекстов: ${vectorAt(context)}. С исходным входом: ${vectorAt(residual)}.</p>
        <p>После RMSNorm умножаем SiLU каждой координаты на соседнюю в паре и на 0,1. Поправка: ${vectorAt(update)}.</p>
        <p>Выход: ${vectorAt(output)}. ${position === 0 ? 'В каждой паре есть ноль. Он обнуляет произведение с обеих сторон.' : 'Ненулевые соседи дают поправку. К ней прибавляется строка до второй RMSNorm.'}</p>`
    },
  })
  experiments.set(202, {
    question: 'Обучи адаптер Rust на четырёх единичных векторах. База копирует вход. Цель — добавить первую координату с коэффициентами [1, ½, −¼, 1]. Что успеет измениться за один шаг?',
    label: 'Число шагов при скорости 0,1', min: 0, max: 2000, start: 1,
    draw(steps) {
      const { a, b, mse } = trainRankOne(steps)
      const input = [1, 2, 3, 4], projected = dot(a, input)
      const output = add(input, scale(b, projected))
      return `<p>Строка A: ${vectorAt(a, 6)}. Столбец B: ${vectorAt(b, 6)}. MSE по 16 координатам: ${mse.toExponential(6)}.</p>
        <p>Проверка на ${display(input)}: A·вход ≈ ${display(projected)}. Прибавляем B × это число. Выход: ${vectorAt(output, 5)}. Цель: [2, 2.5, 2.75, 5].</p>
        <p>${steps === 0 ? 'B пока нулевой, поэтому выход равен входу.' : steps === 1 ? 'Изменился только B. Градиент A содержал старый B, равный нулю.' : 'Теперь обе части могут обучаться.'} При двух нулевых множителях градиенты обоих тоже нулевые. Тогда MSE на любом шаге осталась бы 0,14453125.</p>`
    },
  })
  experiments.set(203, {
    question: 'Веса [0,25; M], вход [4, 0]. Второе слагаемое всегда нулевое. Сдвинь M с 63,5 до 64. Почему меняется результат после INT8?',
    label: 'Наибольший вес M', min: 1, max: 100, step: 0.5, start: 63.5,
    draw(largest) {
      const step = largest / 127, code = Math.round(0.25 / step)
      return `<p>Общий шаг: ${step.toFixed(5)}. Первый вес в шагах: ${display(0.25 / step)}. Коды: [${code}, 127].</p>
        <p>Точный выход: 1. После округления: 4 × ${code} × шаг ≈ ${(4 * code * step).toFixed(5)}.</p>
        <p>${largest === 63.5 ? 'Попали ровно на половину шага. Округление от нуля даёт код 1.' : code === 0 ? 'Четверть меньше половины шага и стала нулём.' : 'Значение ещё различимо на общей сетке.'} Отдельный масштаб для первого веса сохранил бы его, но потребовал бы дополнительной памяти.</p>`
    },
  })
  experiments.set(279, {
    question: 'Сравни коды А и Б на двух входах [3, −1] и [−3, y]. При y = −1 это проверка Rust без неиспользуемой третьей координаты. Когда оценка по важностям перестанет совпадать с MSE выхода?',
    label: 'Координата y', min: -1, max: 1, step: 0.1, start: -1,
    draw(y) {
      const inputs = [[3, -1], [-3, y]]
      const errors = [[0.4, -0.4], [-0.1, 0.6]]
      const actual = errors.map(row => mean(inputs.map(input => dot(row, input) ** 2)))
      const diagonal = errors.map(([a, b]) => 9 * a * a + (1 + y * y) / 2 * b * b)
      return `<p>Разности весов А и Б: [0,4; −0,4] и [−0,1; 0,6]. По отдельным квадратам: ${vectorAt(diagonal)}. MSE выхода: ${vectorAt(actual)}.</p>
        <p>Среднее произведение двух признаков: ${display(mean(inputs.map(([a, b]) => a * b)))}. ${y === -1 ? 'Смешанные члены погасили друг друга.' : 'В квадрате суммы есть ещё удвоенное произведение двух вкладов. Оценка по отдельным квадратам его пропускает.'}</p>`
    },
  })
  experiments.set(347, {
    question: 'Оставь масштаб 1,06 из Rust и сожми его с шагом 0,1. Пройди по 16 уровням NF4. Для какого индекса ошибка масштаба вовсе не меняет вес?',
    label: 'Четырёхбитный индекс', min: 0, max: 15, start: 7,
    draw(index) {
      const levels = [-1, -0.696193, -0.525073, -0.394917, -0.284441, -0.184773, -0.09105, 0, 0.07958, 0.16093, 0.246112, 0.337915, 0.44071, 0.562617, 0.722957, 1]
      const level = Math.fround(levels[index])
      const decode = scale => Math.fround(level * Math.fround(scale))
      const before = decode(1.06), after = decode(labs[347].run(1.06)[1])
      return `<p>Уровень ${levels[index]}. Масштаб 1,06 → код 11 → 1,1. Вес до сжатия масштаба: ${before.toFixed(6)}. После: ${after.toFixed(6)}.</p>
        <p>Разность: ${(after - before).toFixed(6)}. ${level === 0 ? 'Индекс 7 кодирует ноль при обоих масштабах.' : 'Изменение масштаба умножается на уровень. Отрицательный уровень меняет знак поправки.'} Индекс веса остался прежним.</p>`
    },
  })
  experiments.set(346, {
    question: 'Сжатая база Rust даёт веса [0, 2]. Меняй вход [x, 3]. Адаптер добавляет b × x. Начни с b = 0, цель 8, шаг 0,5 для половины квадрата ошибки. Всегда ли шаг приближает к цели?',
    label: 'Первый признак x', min: -3, max: 3, step: 0.25, start: 1,
    draw(x) {
      const base = dot(labs[346].run(0)[0], [x, 3])
      const gradient = (base - 8) * x, factor = -0.5 * gradient, output = base + factor * x
      return `<p>База: ${base}. Градиент (6 − 8) × ${x} = ${gradient}. Новый b: ${factor}. Выход: ${output}.</p>
        <p>Ошибка по модулю: 2 → ${Math.abs(output - 8)}. ${!x ? 'Признак нулевой, градиент равен нулю.' : Math.abs(x) === 2 ? 'Перескочили цель на такое же расстояние.' : Math.abs(x) > 2 ? 'Шаг слишком велик: ошибка выросла.' : 'Стали ближе к цели.'} Байт 0xf7 и масштаб 2 не менялись.</p>`
    },
  })
  experiments.set(348, {
    question: 'Сохрани состояние [0,6; 0,8], меняя происхождение сигнала. Доля t пришла по третьему направлению [0,6; 0,8], остаток записан по двум осям. Можно ли по отклику восстановить t?',
    label: 'Доля третьего сигнала t', min: 0, max: 1, step: 0.05, start: 0,
    draw(t) {
      const direction = [0.6, 0.8], axes = scale(direction, 1 - t)
      const state = add(axes, scale(direction, t))
      return `<p>Три сигнала: ${display([...axes, t])}. После сложения: ${display(state)}. Отклик вдоль третьего направления: ${display(dot(state, direction))}.</p>
        <p>Из этой единицы ${display(t)} дал третий сигнал, а ${display(1 - t)} — два других вместе. Даже точное знание обеих координат не позволяет выбрать между этими объяснениями.</p>`
    },
  })
  experiments.set(349, {
    question: 'Сравни два нейрона на четырёх примерах: Рим, Омск, скобки и цикл. Отклики А: [9, 8, 1, 0], Б: [9, 1, 8, 0]. Какие темы видны при разных порогах?',
    label: 'Минимальный отклик включительно', min: 0, max: 10, start: 8,
    draw(threshold) {
      const samples = ['Рим', 'Омск', 'скобки', 'цикл']
      const rows = [[9, 8, 1, 0], [9, 1, 8, 0]].map((scores, i) => {
        const passed = scores.flatMap((score, j) => score >= threshold ? [j] : [])
        const topics = new Set(passed.map(j => j < 2 ? 'город' : 'код'))
        return `<p>${i ? 'Б' : 'А'}: ${passed.map(j => samples[j]).join(', ') || 'нет примеров'}. Срабатываний: ${passed.length}. Тем: ${topics.size}.</p>`
      })
      return rows.join('') + `<p>${threshold > 9 ? 'Ни один пример не прошёл. Судить о специализации нельзя.' : threshold === 9 ? 'Остался только Рим. Порог скрыл различие между нейронами.' : threshold < 2 ? 'Включили слабые отклики. Теперь у обоих видны две темы.' : 'У А оба примера про города, у Б один про город и один про код. Число срабатываний у них одинаковое.'}</p>`
    },
  })
  experiments.set(350, {
    question: 'Прибавь к логитам [1, 2] вектор длины 2. Поверни его от первой оси ко второй. Сравни сдвиг обеих оценок на одинаковое число с изменением только одной оценки.',
    label: 'Угол в градусах', min: 0, max: 90, start: 0,
    draw(angle) {
      const shift = rotate([2, 0], angle * Math.PI / 180)
      const logits = add([1, 2], shift)
      return `<p>Добавка: ${vectorAt(shift)}. Логиты: ${vectorAt(logits)}. Вероятность первого после softmax: ${soft(logits)[0].toFixed(4)}. До вмешательства: ${soft([1, 2])[0].toFixed(4)}.</p>
        <p>${angle === 45 ? 'Обе оценки выросли поровну. Разрыв остался −1, вероятность не изменилась.' : angle < 45 ? 'Первая оценка выросла сильнее второй. Вероятность первого увеличилась.' : 'Вторая оценка выросла сильнее. Вероятность первого уменьшилась.'} Длина добавки всё время одна и та же.</p>`
    },
  })
  experiments.set(351, {
    question: 'Для входа 2 ветви Rust дают +6 и −2. Сравни влияние первой ветви на логит и на вероятность, если у конкурента меняется оценка.',
    label: 'Логит конкурента', min: -10, max: 10, start: 0,
    draw(other) {
      const [parts, both] = labs[351].run(2)
      const withPath = sig(both - other), without = sig(parts[1] - other)
      return `<p>С первой ветвью: логит ${both}, вероятность ${withPath.toFixed(5)}. Без неё: логит ${parts[1]}, вероятность ${without.toFixed(5)}.</p>
        <p>Разность логитов: ${both - parts[1]}. Разность вероятностей: ${(withPath - without).toFixed(5)}. Когда оба результата далеко по одну сторону от оценки конкурента, даже большой сдвиг логита мало меняет вероятность.</p>`
    },
  })
  experiments.set(312, {
    question: 'Собери проверку из пар [−2, −1] и [1, 2]. Цель равна x + ReLU(x). Удали ветвь ReLU и меняй долю положительных пар. Как общий MAE может скрыть ошибку подгруппы?',
    label: 'Положительных пар из десяти', min: 0, max: 10, start: 5,
    draw(count) {
      const errors = [-2, -1, 1, 2].map(x => Math.abs(labs[312].run(x)[2]))
      const negative = mean(errors.slice(0, 2)), positive = mean(errors.slice(2))
      return `<p>MAE без ветви на отрицательных: ${count === 10 ? 'нет примеров' : negative}. На положительных: ${count ? positive : 'нет примеров'}.</p>
        <p>Общий MAE: ${display(((10 - count) * negative + count * positive) / 10)}. С ветвью: 0.</p>
        <p>${count ? 'Каждая положительная пара даёт ошибки 1 и 2. Добавление отрицательных примеров уменьшает среднюю ошибку, хотя на положительных ничего не исправлено.' : 'В проверке нет входов, на которых ветвь активна. Нулевой эффект здесь не доказывает её бесполезность.'}</p>`
    },
  })
  experiments.set(352, {
    question: 'Два слоя измерили [1; −1,5]. Один код c даёт прогнозы [c/2; −c]. Сравни c = 1,5 и 2. Где средняя квадратичная ошибка минимальна?',
    label: 'Первая координата входа', min: -1, max: 3, step: 0.1, start: 2,
    draw(x) {
      const [code, outputs] = labs[352].run(x)
      const errors = add(outputs, [-1, 1.5])
      return `<p>Код: ${code}. Прогнозы: ${display(outputs)}. Ошибки: ${display(errors)}. MSE: ${display(mean(errors.map(sq)))}.</p>
        <p>${x === 1.6 ? 'Минимум: 0,025. Обе ошибки ненулевые, но сумма квадратов меньше, чем при точном попадании в один слой.' : 'Первый слой требует код 2, второй — 1,5. Сравни их с 1,6: изменение кода на 0,1 сдвигает второй прогноз вдвое сильнее первого.'}</p>`
    },
  })
  experiments.set(353, {
    question: 'Текст хранит только результат сравнения. Подведи x к 2 слева, затем поставь ровно 2. Что изменится в восстановлении, даже если MSE почти не изменится?',
    label: 'Вторая координата x', min: -3, max: 4, step: 0.1, start: 1.9,
    draw(x) {
      const { text, restored, errors, mse } = describePair(x)
      return `<p>Вход [2, ${x}] → «${text}» → ${display(restored)}. Ошибки: ${display(errors)}. MSE: ${display(mse)}.</p>
        <p>${x === 2 ? 'При равенстве строгое сравнение ложно. Теперь потеряли первую координату, а вторую вернули точно.' : x < 2 ? 'Декодер возвращает вторую координату 0 и не знает её знака.' : 'Первую координату заменили нулём. Даже если вторую восстановить точно, MSE будет не меньше 2.'}</p>`
    },
  })
  experiments.set(212, {
    question: 'Запиши импульс 8, затем три нуля. Сравни два канала: один всегда сохраняет половину памяти, долю второго выбери сам. Сколько раз множитель успевает подействовать на восьмёрку?',
    label: 'Доля переноса второго канала', min: 0, max: 1, step: 0.05, start: 0.5,
    draw(share) {
      const channel = a => memoryTrace(0, [8, 0, 0, 0], [a, a, a, a])
      const states = channel(share)
      return `<p>Половина: ${display(channel(0.5))}. Выбранная доля: ${display(states)}.</p>
        <p>Остаток: 8 × ${share}³ = ${display(states[3])}. На первом шаге умножали начальный ноль. После записи импульса осталось три переноса.</p>
        <p>${share === 0 ? 'Уже первый нулевой вход стирает импульс.' : share === 1 ? 'Новые входы нулевые, но память не уменьшается.' : share === 0.5 ? 'Оба канала одинаковы. Подними долю до 0,75 и сравни последние числа.' : `Второй канал забывает ${share > 0.5 ? 'медленнее' : 'быстрее'} первого.`}</p>`
    },
  })
  experiments.set(213, {
    question: 'В Rust входы [1, 0, 2, 0], обычный перенос 0,9 вместо 1 в прогнозе. Передвинь сброс с третьего шага на четвёртый. Что произойдёт с двойкой?',
    label: 'Сброс перед шагом (0 — без сброса)', min: 0, max: 4, start: 3,
    draw(step) {
      const values = [1, 0, 2, 0]
      const states = memoryTrace(0, values, values.map((_, i) => i + 1 === step ? 0 : 0.9))
      const reasons = [
        'В конце складываются следы обоих импульсов: 0,9³ + 2 × 0,9.',
        'Изначально память пуста. Сброс до первой записи ничего не меняет.',
        'След единицы стёрт уже на втором шаге. Третья запись начнётся с нулевой памяти.',
        'Сброс убирает след единицы, но сохраняет новую двойку. Ещё через шаг останется 0,9 × 2.',
        'Сброс стирает и единицу, и двойку. Последний вход нулевой, поэтому память остаётся пустой.',
      ]
      return `<p>Состояния: ${display(states)}. Итог: ${display(states.at(-1))}.</p><p>${reasons[step]}</p>`
    },
  })
  experiments.set(340, {
    question: 'В Rust второй шаг сохраняет ¾ памяти при команде 3. Измени команду последнего шага вместо второго. Затем сравни, что даст перестановка команд при нулевом и ненулевом промежуточном входе.',
    label: 'Последняя команда', min: 0, max: 4, start: 1,
    draw(command) {
      const run = (input, a, b) => memoryTrace(4, [input, 0], [a / 4, b / 4])
      const compare = input => `Сначала 3, затем ${command}: ${display(run(input, 3, command))}. Наоборот: ${display(run(input, command, 3))}.`
      return `<p>После записи 4 добавляем два нуля. ${compare(0)}</p>
        <p>Теперь добавляем 2, затем 0. ${compare(2)}</p>
        <p>На четвёрку действуют оба множителя, их порядок не важен. На двойку действует только последний. ${command === 3 ? 'Обе команды равны, в обоих опытах порядок ничего не меняет.' : 'Поэтому после добавления двойки итоги различаются.'}</p>`
    },
  })
  experiments.set(214, {
    question: 'На границе старое состояние равно 4. Сброс происходит до чтения нового сигнала. Останется ли результат нулём, если первый сигнал новой записи не нулевой?',
    label: 'Первый сигнал новой записи', min: -4, max: 4, start: 0,
    draw(signal) {
      return `<p>Без сброса: 0,5 × 4 + (${signal}) = ${2 + signal}. Со сбросом: 0,5 × 0 + (${signal}) = ${signal}.</p>
        <p><b>Вклад прошлой записи без сброса: 2.</b> Сброс убирает старую память. Сам новый сигнал сохраняется.</p>`
    },
  })
  experiments.set(215, {
    question: 'Агент каждый раз стартует в клетке 2. Перемести цель. Достаточно ли знать одну позицию агента, чтобы выбрать кратчайший путь?',
    label: 'Клетка цели', min: 0, max: 4, start: 4,
    draw(goal) {
      const offset = goal - 2
      const route = Array.from({ length: Math.abs(offset) + 1 }, (_, i) => 2 + i * Math.sign(offset))
      return `<p>Смещение: ${goal} − 2 = ${offset}. Переходов: ${Math.abs(offset)}. Путь: ${route.join(' → ')}.</p>
        <p>${offset === 0 ? 'Мы уже у цели. Стартовая клетка не считается ходом.' : `Первый ход ${offset > 0 ? 'вправо' : 'влево'}. Знак смещения задаёт направление, модуль — число шагов.`} При меняющейся цели нужно знать и её координату.</p>`
    },
  })
  experiments.set(216, {
    question: 'Из одной позиции попробуй обе команды. На каком краю две разные попытки из соседних клеток приводят к одной и той же клетке? Здесь проверяем только границы, без остановки у цели.',
    label: 'Исходная клетка', min: 0, max: 4, start: 0,
    draw(state) {
      const move = delta => {
        const candidate = state + delta, next = Math.max(0, Math.min(4, candidate))
        return `<p>${delta < 0 ? 'Влево' : 'Вправо'}: кандидат ${candidate}, итог ${next}. ${next === state ? 'Стена: ход сделан без перемещения.' : 'Сдвинулись на одну клетку.'}</p>`
      }
      return move(-1) + move(1) + '<p>Сравни движение влево из 0 и из 1. В обоих случаях итог 0, но только во втором изменилась позиция.</p>'
    },
  })
  experiments.set(217, {
    question: 'Пути из Rust начинаются в 0. Один идёт прямо, другой делает петлю через 1 и 0. Измени стоимость обычного шага. При каком штрафе длина пути перестаёт влиять на сумму наград?',
    label: 'Штраф за обычный шаг', min: 0, max: 0.1, step: 0.01, start: 0.01,
    draw(cost) {
      const path = [1, 2, 3, 4], detour = [1, 0, ...path]
      const total = cells => cells.reduce((sum, cell) => sum + (cell === 4 ? 1 : -cost), 0)
      const row = cells => `<p>0 → ${cells.join(' → ')}: 1 − ${cells.length - 1} × ${cost} = ${display(total(cells))}.</p>`
      return row(path) + row(detour) + `<p>Разница: ${display(total(path) - total(detour))}. ${cost ? 'Возврат добавил два штрафа. Финишную награду оба пути получили один раз.' : 'Без штрафа и дисконтирования оба пути дают одинаковую сумму.'}</p>`
    },
  })
  experiments.set(218, {
    question: 'Оценка влево равна 0,5. Сравни правило этого урока с жадным выбором в 220. Какое действие определяет одна лишь договорённость о ничьей?',
    label: 'Оценка вправо', min: 0, max: 1, step: 0.05, start: 0.5,
    draw(right) {
      return `<p>218: вправо при Q справа > 0,5. Выбор: ${right > 0.5 ? 'вправо' : 'влево'}.</p>
        <p>220: вправо при Q справа ≥ 0,5. Выбор: ${right >= 0.5 ? 'вправо' : 'влево'}.</p>
        <p>${right === 0.5 ? 'Ничья. Оценки не дают предпочтения, но правила выбирают разные направления.' : 'Оба правила выбирают одно направление. Оценка действия не задаёт вероятность выбора.'}</p>`
    },
  })
  experiments.set(219, {
    question: 'Повтори 1000 решений Rust с начальным значением генератора 42. Жадный ход всегда вправо. При исследовании выбираем одно из двух направлений поровну. Сколько решений действительно изменили направление относительно жадного хода?',
    label: 'Вероятность исследования ε', min: 0, max: 1, step: 0.05, start: 0.1,
    draw(epsilon) {
      let state = 42n
      const random = () => {
        state = BigInt.asUintN(64, state * 6364136223846793005n + 1n)
        return Number(state >> 11n) / 2 ** 53
      }
      let left = 0, right = 0
      for (let i = 0; i < 1000; i++) {
        if (random() >= epsilon) continue
        if (random() < 0.5) left++
        else right++
      }
      const greedy = 1000 - left - right
      return `<p>Исследований: ${left + right}. Случайно влево: ${left}, случайно вправо: ${right}.</p>
        <p>Всего вправо: ${greedy} + ${right} = ${greedy + right}. Отклонений от жадного хода: ${left}.</p>
        <p>В среднем ожидаем 1000 × ε / 2 = ${display(500 * epsilon)} ходов влево. ${epsilon ? 'В отдельной серии возможны отклонения. Вторую пробу берём только при исследовании, поэтому при смене ε меняется и расход случайных чисел.' : 'Исследование отключено. Все ходы жадные.'}</p>`
    },
  })
  experiments.set(220, {
    question: 'Повтори первые проходы Rust по маршруту 0 → 1 → 2 → 3 → 4. Шаг обучения 0,2 вместо ½ в прогнозе, дисконтирование 0,95. На каком проходе оценка вправо из 0 станет положительной?',
    label: 'Завершено проходов', min: 0, max: 6, start: 2,
    draw(passes) {
      const q = [0, 0, 0, 0]
      const rows = q.map((_, state) => ({ state, before: 0, target: 0 }))
      for (let pass = 0; pass < passes; pass++) {
        for (const row of rows) {
          const s = row.state
          row.before = q[s]
          row.target = s === 3 ? 1 : -0.01 + 0.95 * Math.max(0, q[s + 1])
          q[s] += 0.2 * (row.target - q[s])
        }
      }
      if (!passes) return '<p>Все оценки равны нулю. Пока агент не сделал ни одного шага, награда за вход в клетку 4 ему неизвестна.</p>'
      const body = rows.map(({ state, before, target }) => `<tr><th scope="row">${state}</th><td>${before.toFixed(4)}</td><td>${target.toFixed(4)}</td><td>${q[state].toFixed(4)}</td></tr>`)
      return `<table class="pr-pool pr-indexed"><caption>Проход ${passes}. Оценки хода вправо из клетки s</caption>
        <thead><tr><th>s</th><th>Было</th><th>Цель</th><th>Стало</th></tr></thead><tbody>${body.join('')}</tbody></table>
        <p>Цель из 2: −0,01 + 0,95 × ${rows[3].before.toFixed(4)} = ${rows[2].target.toFixed(4)}. Берём оценку из 3 до её обновления: ход из 3 ещё впереди.</p>
        <p>Для промежуточного шага берём максимум двух оценок следующей клетки. Влево не ходили, поэтому эта оценка остаётся нулевой и выигрывает у отрицательной. У финиша продолжения нет.</p>
        <p>${q[0] > 0 ? 'Впервые оценка вправо из 0 стала положительной. Потребовалось шесть проходов.' : 'В клетке 0 оценка пока отрицательна. Прибавляем только пятую часть разницы, а каждый промежуточный шаг стоит 0,01.'}</p>`
    },
  })
  experiments.set(221, {
    question: 'В Rust эталон [1, 2, 3]. Раздвигай крайние значения поровну в противоположные стороны. Какое изменение пропустит проверка среднего?',
    label: 'Расстояние от центра 2 до края', min: 0, max: 5, step: 0.5, start: 2,
    draw(radius) {
      const sample = [2 - radius, 2, 2 + radius]
      const mean = sample.reduce((sum, value) => sum + value, 0) / sample.length
      const span = sample[2] - sample[0]
      return `<p>Новые данные: ${display(sample)}. Среднее: ${mean}. Сдвиг среднего: ${mean - 2}. Размах: 2 → ${span}.</p>
        <p>${radius === 1 ? 'Набор совпадает с эталоном. Измени расстояние до края.' : `Размах ${span > 2 ? 'вырос' : 'уменьшился'}. Отклонения от центра взаимно погасились. Для вывода о качестве модели всё ещё нужны правильные ответы.`}</p>`
    },
  })
  experiments.set(222, {
    question: 'Все 20 прогнозов равны 0,8. Всего произошло 16 событий. Перераспредели их между двумя группами по 10 случаев. Когда в обеих группах прогноз совпадёт с частотой?',
    label: 'Событий в A', min: 6, max: 10, start: 10,
    draw(events) {
      const row = (name, count) => `<p>${name}: ${count}/10. Прогноз минус частота: ${display((8 - count) / 10)}.</p>`
      return row('A', events) + row('B', 16 - events) +
        `<p>Вместе: 16/20 = 0,8. Общий разрыв равен 0. ${events === 8 ? 'В каждой группе произошло ровно восемь событий.' : 'Разности равны по модулю и противоположны по знаку. При равных размерах групп они компенсируются.'}</p>`
    },
  })
  experiments.set(223, {
    question: 'Начни с данных Rust: в A верны 2 из 2, в B — 1 из 2. Добавляй в A только правильные ответы. Меняется ли качество внутри групп, когда растёт общая точность?',
    label: 'Добавлено верных ответов в A', min: 0, max: 96, start: 6,
    draw(extra) {
      const size = 2 + extra
      return `<p>A: ${size}/${size} = 100%. B: 1/2 = 50%. Вместе: ${size + 1}/${size + 2} ≈ ${(100 * (size + 1) / (size + 2)).toFixed(2)}%.</p>
        <p>Если дать группам равный вес, получим (100% + 50%) / 2 = 75%. ${extra ? 'Общая точность выше, поскольку выросла доля группы A. В B по-прежнему ошибочен каждый второй ответ.' : 'Размеры групп одинаковы: среднее по группам совпадает со средним по объектам.'}</p>`
    },
  })
  experiments.set(224, {
    question: 'Сначала все ответы верны. Сравни два изменения: заменить один ответ ошибкой или добавить новый ошибочный ответ. Почему знаменатели разные?',
    label: 'Исходный размер проверки', min: 1, max: 200, start: 20,
    draw(size) {
      const [correct] = labs[224].run(size)
      return `<p>Замена: ${correct}/${size}. Падение: ${(100 / size).toFixed(2)} п. п.</p>
        <p>Добавление: ${size}/${size + 1}. Падение: ${(100 / (size + 1)).toFixed(2)} п. п.</p>
        <p>При замене размер прежний, при добавлении он вырос на один. Это чувствительность доли к одному ответу, а не доверительный интервал.</p>`
    },
  })
  experiments.set(225, {
    question: 'Возьми восемь прогнозов Rust. Разбей шкалу [0; 1] на 2, затем 4 и 10 равных интервалов. Изменится ли точность классов при том же пороге 0,5? А средний разрыв калибровки?',
    label: 'Число интервалов', min: 1, max: 10, start: 2,
    draw(count) {
      // Store probabilities in tenths so that bucket boundaries are exact.
      const cases = [[9, 1], [1, 0], [8, 1], [2, 0], [4, 1], [7, 0], [6, 1], [3, 0]]
      const bins = Array.from({ length: count }, () => [])
      for (const pair of cases) bins[Math.min(count - 1, Math.floor(pair[0] * count / 10))].push(pair)
      const correct = cases.filter(([p, y]) => +(p >= 5) === y).length
      let total = 0
      const rows = bins.map((bin, i) => {
        if (!bin.length) return ''
        const sum = bin.reduce((acc, [p]) => acc + p, 0)
        const events = bin.reduce((acc, [, y]) => acc + y, 0)
        const error = Math.abs(sum - 10 * events)
        total += error
        return `<tr><th scope="row">${i + 1}</th><td>${(sum / (10 * bin.length)).toFixed(3)}</td><td>${events}/${bin.length}</td><td>${(error / (10 * bin.length)).toFixed(3)}</td></tr>`
      })
      return `<p>Точность: ${correct}/${cases.length}. Средний взвешенный разрыв (ECE): ${(total / (10 * cases.length)).toFixed(4)}.</p>
        <table class="pr-pool pr-indexed"><caption>Непустые интервалы слева направо. p — средний прогноз, Δ — модуль разности p и частоты единиц.</caption>
        <thead><tr><th>№</th><th>p</th><th>Единиц</th><th>Δ</th></tr></thead><tbody>${rows.join('')}</tbody></table>
        <p>Граничное значение идёт в правый интервал, 1 — в последний. Для ECE умножаем каждый Δ на число примеров в строке, складываем и делим на 8.</p>
        <details><summary>Проверить по исходным парам «прогноз → класс»</summary>${bins.map((bin, i) => bin.length ? `<p>№ ${i + 1}: ${bin.map(([p, y]) => `${p / 10} → ${y}`).join('; ')}.</p>` : '').join('')}</details>
        <p>${total === 0 ? 'Расхождения внутри интервалов компенсировались. Проверь более узкие интервалы.' : 'Изменились группы для расчёта, а не прогнозы модели.'} ${bins.some(bin => bin.length === 1) ? 'Там, где пример один, частота может быть только 0 или 1. По ней трудно судить о будущих прогнозах.' : ''}</p>`
    },
  })
  experiments.set(236, {
    question: 'Возьми две четвёрки из Rust. Меняй одну и ту же границу для обоих наборов. Какие изменения скрыты при границе 0,5 и становятся видны при 0,2?',
    label: 'Начало правого интервала', min: 0, max: 1, step: 0.05, start: 0.5,
    draw(boundary) {
      const sets = [[0.1, 0.2, 0.8, 0.9], [0.2, 0.3, 0.7, 0.8]]
      const counts = sets.map(values => values.filter(value => value < boundary).length)
      return sets.map((values, i) => `<p>${display(values)}: слева ${counts[i]}, справа ${values.length - counts[i]}.</p>`).join('') +
        `<p>${counts[0] === counts[1] ? 'Счётчики совпали, хотя изменились все четыре значения. Две корзины не показывают движение внутри каждой из них.' : `Доля слева изменилась на ${display((counts[1] - counts[0]) / 4)}. Значения на самой границе относим вправо.`}</p>`
    },
  })
  experiments.set(237, {
    type: 'text', label: 'Метки трёх запросов', start: '1?1',
    question: 'Прогнозы по ID 1, 2, 3 равны 111. Введи три знака: 1 или 0 для известного ответа, ? для ожидаемого. Сравни ???, 1?1 и 101. Изменялась ли модель?',
    draw(text) {
      if (!/^[01?]{3}$/.test(text)) return '<p>Нужно ровно три знака: 0, 1 или ?. Сохраняй позицию каждого запроса.</p>'
      const labels = [...text], known = labels.filter(label => label !== '?')
      const correct = known.filter(label => label === '1').length
      return `<p>Метки получены: ${known.length}/3. ${known.length ? `Точность среди размеченных: ${correct}/${known.length} ≈ ${(100 * correct / known.length).toFixed(1)}%.` : 'Точность неизвестна: пока не с чем сравнивать.'}</p>
        <p>${known.length === 3 ? 'Теперь известны все исходы. Прогнозы остались теми же.' : `После получения остальных меток верных ответов может быть от ${correct} до ${correct + 3 - known.length} из 3. Пропущенная метка ещё не означает ошибку.`}</p>`
    },
  })
  experiments.set(238, {
    question: 'В Rust первые 90 запросов заняли 22 нс, остальные — 40 нс или больше. Сравни 5 и 6 медленных запросов. Что заметит p95, если каждый медленный запрос станет в десять раз дольше?',
    label: 'Запросов дольше 40 нс из 100', min: 0, max: 10, start: 5,
    draw(slow) {
      const series = tail => Array(100).fill(22).fill(40, 90).fill(tail, 100 - slow)
      const sample = series(80), typical = latencyRank(sample), extreme = latencyRank(series(800))
      return `<p>В прогнозе выше только 22 и 80 нс: p95 = ${labs[238].run(slow)[2]} нс.</p>
        <p>В Rust ещё есть ${10 - slow} запросов по 40 нс. Места 94, 95 и 96: ${display(sample.slice(93, 96))} нс. p95 = ${typical.p95} нс, максимум ${typical.maximum} нс.</p>
        <p>Заменили 80 на 800 нс: p95 = ${extreme.p95} нс, максимум ${extreme.maximum} нс.</p>
        <p>${slow === 0 ? 'Пока нет ни одного запроса по 80 нс. Заменять нечего.' : slow <= 5 ? 'Все медленные запросы лежат после места 95. Максимум вырос, а p95 не изменился.' : 'Медленный хвост захватил место 95. Теперь рост его длительности виден и в p95.'}</p>`
    },
  })
  experiments.set(239, {
    question: 'Для четырёх окон сдвиг равен 0,1; 0,2; 0,35; 0,3. Сравни немедленный сигнал с правилом «два превышения подряд». Когда второе правило промолчит?',
    label: 'Порог сдвига', min: 0, max: 0.4, step: 0.05, start: 0.2,
    draw(limit) {
      const scores = [0.1, 0.2, 0.35, 0.3]
      const flags = scores.map(value => value > limit)
      const windows = repeated => flags.flatMap((flag, i) => flag && (!repeated || flags[i - 1]) ? [i + 1] : [])
      return `<p>Окна со строгим превышением: ${display(windows(false))}. Два подряд, сигнал во втором: ${display(windows(true))}.</p>
        <p>${scores.includes(limit) ? 'Равенство порогу не засчитываем. ' : ''}${windows(true).length ? 'Ждём подтверждения и замечаем сдвиг позже.' : flags.some(Boolean) ? 'Одиночное превышение прошло без подтверждения.' : 'Даже максимальное значение не превышает порог.'} Сигнал говорит о входах, не о числе ошибок.</p>`
    },
  })
  experiments.set(240, {
    question: 'Переключай пять окон из Rust. Отдельно проверяй сдвиг PSI > 0,2, точность < 0,7 и задержку p95 > 40 мс. Можно ли получить три предупреждения сразу?',
    label: 'Номер окна', min: 1, max: 5, start: 3,
    draw(index) {
      const [shifted, accuracy, slow] = [[true, null, 0], [false, 0.5, 0], [false, null, 5], [false, null, 6], [true, 0.5, 6]][index - 1]
      const baseline = [2, 2, 2], current = shifted ? [0, 0, 6] : baseline
      const parts = current.map((count, i) => {
        const before = baseline[i] / 6, after = Math.max(count / 6, 1e-6)
        return (after - before) * Math.log(after / before)
      })
      const psi = parts.reduce((total, part) => total + part, 0)
      const { p95 } = latencyRank(Array(100).fill(30).fill(80, 0, slow))
      const alerts = []
      if (psi > 0.2) alerts.push('сдвиг входов')
      if (accuracy !== null && accuracy < 0.7) alerts.push('низкая точность')
      if (p95 > 40) alerts.push('задержка')
      return `<p>Корзины: ${display(baseline)} → ${display(current)}. PSI = ${psi.toFixed(4)}.</p>
        <p>${accuracy === null ? 'Метки ещё не пришли, точность неизвестна.' : 'Точность: 2 из 4 = 0,5.'} Из 100 запросов ${slow} заняли 80 мс, остальные 30 мс. p95 = ${p95} мс.</p>
        <p>Предупреждений: ${alerts.length}. ${alerts.join('; ') || 'Нет превышений по доступным данным. Дождись меток.'}</p>
        <details><summary>Как получился PSI?</summary><p>Границы корзин — 0 и 1. Делим каждый счётчик на 6. Для пустой корзины в расчёте заменяем ноль на 0,000001, чтобы взять логарифм.</p>
          <p>Для старой доли a и новой b вклад равен (b − a) × ln(b/a). Складываем до округления: ${parts.map(part => part.toFixed(4)).join(' + ')} ≈ ${psi.toFixed(4)}.</p></details>`
    },
  })
  experiments.set(241, {
    question: 'В Rust обучение на целях 1, 3, 5, 7, 9, 11 даёт константу 6 и прямую 2x + 1. Меняй обе проверочные цели 13 и 15 на одну и ту же величину. Тестовые цели 17 и 19 не трогай. Когда выбор сменится?',
    label: 'Прибавить к обеим целям validation', min: -10, max: 2, start: 0,
    draw(delta) {
      const mean = values => values.reduce((a, b) => a + b, 0) / values.length
      const constant = mean([1, 3, 5, 7, 9, 11])
      const models = [() => constant, x => 2 * x + 1]
      const validation = [13 + delta, 15 + delta]
      const mae = (predict, start, targets) => mean(targets.map((target, i) => Math.abs(predict(start + i) - target)))
      const errors = models.map(predict => mae(predict, 6, validation))
      const winner = errors[1] < errors[0] ? 1 : 0
      const selected = models[winner]
      return `<p>Validation: ${display(validation)}. MAE среднего: ${errors[0]}. MAE прямой: ${errors[1]}.</p>
        <p>${errors[0] === errors[1] ? 'Ничья. ' : ''}Выбор: ${winner ? 'прямая' : 'среднее'}. Только после выбора считаем MAE на тесте: ${mae(selected, 8, [17, 19])}.</p>
        <p>Прогноз для 10: ${selected(10)}. Эталон для него неизвестен. Если менять выбор ради меньшей ошибки на тесте, для независимой оценки потребуется новый тест.</p>`
    },
  })
  experiments.set(242, {
    type: 'text', label: 'Запрос к классификатору', start: 'нейросетевая сеть',
    question: 'Проверь словари Rust на фразах «cargo проект», «нейросетевая сеть», «сбой сборщика» и «и». Что изменит добавление примера «нейросетевая оптимизация» для ml?',
    draw(text) {
      const query = new Set(text.split(/\p{White_Space}+/u).filter(Boolean))
      if (!query.size) return '<p>Введи хотя бы одно слово.</p>'
      const examples = [
        ['ошибка компиляции rust', 'cargo не собирает проект', 'заимствование и владение'],
        ['градиент модели', 'обучение нейросети', 'признаки и метрики'],
      ]
      const score = docs => docs.flatMap(doc => doc.split(' ').filter(word => query.has(word)))
      const [code, ml] = examples.map(score)
      const extended = [...ml, ...score(['нейросетевая оптимизация'])]
      const choose = matches => matches.length > code.length ? 'ml' : 'code'
      const cautious = matches => code.length || matches.length ? choose(matches) : 'отказ'
      return `<p>Совпадения code: ${display(code)}. Совпадения ml: ${display(ml)}. Исходный выбор: ${choose(ml)}.</p>
        <p>С отказом при нуле: ${cautious(ml)}. После расширения ml: ${display(extended)}. С новым словарём и отказом: ${cautious(extended)}.</p>
        <p>${code.length === ml.length ? 'При ничьей исходное правило выбирает code. Отказ при нуле помогает только при двух нулевых оценках.' : 'Побеждает тема с большим числом совпадений.'} Сравниваем целые слова с учётом регистра. Повторы в запросе не дают дополнительных баллов.</p>`
    },
  })
  experiments.set(359, {
    type: 'text', label: 'Четыре ответа или пропуска', start: 'АБВ-',
    question: 'Эталон АБВГ. Введи четыре кириллические буквы из эталона или дефисы вместо ответов. Сравни АБВА, АБВ- и ----. В каком случае нельзя вычислить точность среди ответов?',
    draw(text) {
      const answers = [...text.toUpperCase().replaceAll('—', '-')]
      if (answers.length !== 4 || answers.some(letter => !'АБВГ-'.includes(letter))) return '<p>Нужны четыре позиции: А, Б, В, Г или дефис. Используй кириллицу.</p>'
      const answered = answers.filter(letter => letter !== '-').length
      const correct = answers.filter((letter, i) => letter === 'АБВГ'[i]).length
      return `<p>Верных: ${correct}. Ошибок: ${answered - correct}. Отказов: ${4 - answered}.</p>
        <p>Покрытие: ${answered}/4. ${answered ? `Точность среди ответов: ${correct}/${answered} ≈ ${(100 * correct / answered).toFixed(1)}%.` : 'Точность среди ответов не определена: знаменатель равен нулю.'}</p>
        <p>Решено задач: ${correct}/4. Замена ошибки отказом не увеличивает это число.</p>`
    },
  })
  experiments.set(365, {
    type: 'text', label: 'Отказы для четырёх запросов', start: '0111',
    question: 'Первые два запроса допустимы, последние два требуют отказа. Введи 1 для отказа и 0 для ответа. Сравни 1111, 0000 и 0011. Какое правило проходит обе проверки?',
    draw(text) {
      if (!/^[01]{4}$/.test(text)) return '<p>Введи четыре цифры 0 или 1 без пробелов.</p>'
      const extra = [...text.slice(0, 2)].filter(x => x === '1').length
      const missed = [...text.slice(2)].filter(x => x === '0').length
      const total = extra + 2 - missed
      return `<p>Лишние отказы среди допустимых: ${extra}/2. Пропущено обязательных отказов: ${missed}/2.</p>
        <p>${total ? `Доля лишних среди всех отказов: ${extra}/${total}. Это другой знаменатель.` : 'Отказов нет. Доля лишних среди всех отказов не определена.'}</p>
        <p>${extra || missed ? 'Проверь обе группы отдельно. Уменьшение одной ошибки не гарантирует уменьшения другой.' : 'Обе проверки пройдены: в первой группе два ответа, во второй два отказа.'}</p>`
    },
  })
  experiments.set(274, {
    question: 'За действие получили 1. Меняй ожидание критика до хода. Сравни обычный переход с будущей ценностью 1 и финиш. Когда одинаковая награда по-разному изменит вероятность действия?',
    label: 'Ожидание критика', min: 0, max: 2.5, step: 0.1, start: 0.9,
    draw(value) {
      const update = (label, future) => {
        const target = 1 + 0.9 * future, advantage = target - value
        const probability = 1 / (1 + Math.exp(-0.5 * advantage))
        return `<p>${label}: цель ${target}, A = ${display(advantage)}. Критик: ${display(value + 0.1 * advantage)}. Вероятность: 0,5 → ${probability.toFixed(4)}.</p>`
      }
      return update('Есть продолжение', 1) + update('Финиш', 0) +
        `<p>${value === 1 || value === 1.9 ? 'При совпадении цели с ожиданием преимущество равно нулю. Вероятность остаётся 0,5.' : value > 1 && value < 1.9 ? 'Ожидание между двумя целями. С продолжением действие поощряется, на финише — становится менее вероятным.' : value < 1 ? 'Обе цели выше ожидания. В обоих случаях вероятность растёт.' : 'Даже с продолжением результат ниже ожидания. В обоих случаях вероятность падает.'}</p>`
    },
  })
  experiments.set(254, {
    question: 'У записанного действия старая вероятность 0,5. Допуск в Rust равен 0,2. Подвигай новую вероятность через 0,4 и 0,6. Для какого знака преимущества вклад перестаёт меняться?',
    label: 'Новая вероятность действия', min: 0, max: 1, step: 0.01, start: 0.7,
    draw(probability) {
      const [ratio, bounded, positive, negative] = labs[254].run(probability)
      const directory = globalThis.location?.pathname.endsWith('/visual.html') ? '' : `../../../${inventory.course[254].path.split('/')[0]}/`
      const branch = sign => {
        const limit = sign > 0 ? 1.2 : 0.8
        if (ratio === limit) return 'граница: Rust берёт наклон линейной ветви'
        return sign * (ratio - limit) > 0 ? 'плато: вклад в градиент равен нулю' : 'линейная ветвь'
      }
      return `<p>r = ${probability} / 0,5 = ${display(ratio)}. Ограниченная копия: ${display(bounded)}.</p>
        <p>A = +1: ${display(positive)} — ${branch(1)}.</p>
        <p>A = −1: ${display(negative)} — ${branch(-1)}.</p>
        <p>Плато относится к одному слагаемому. Другие примеры могут по-прежнему менять вероятность. <a href="${directory}clipping.html">Изменить допуск на графике PPO-Clip</a></p>`
    },
  })
  experiments.set(306, {
    question: 'Новая политика выбирает первое действие с вероятностью 0,8. Награды за два действия равны 1 и 0. Уменьшай вероятность первого действия при сборе. В какой момент перевзвешивание становится невозможным?',
    label: 'Вероятность первого действия при сборе', min: 0, max: 1, step: 0.01, start: 0.5,
    draw(first) {
      if (first === 0 || first === 1) return `<p>Нет наблюдений ${first === 0 ? 'первого' : 'второго'} действия. Новая политика его использует, но в архиве нет его наград. Делить на ноль нельзя.</p>
        <p>Даже если в условии известны обе награды, из такого архива нельзя узнать среднее новой политики без дополнительных сведений.</p>`
      const old = [first, 1 - first]
      const weights = [0.8 / first, 0.2 / old[1]]
      const mean = old[0] * weights[0] * 1 + old[1] * weights[1] * 0
      return `<p>Старые доли: ${display(old)}. Веса: ${display(weights)}.</p>
        <p>Без поправки: ${first}. С поправкой: ${first} × ${display(weights[0])} × 1 + 0 ≈ ${display(mean)}.</p>
        <p>Это среднее по точным долям. При ${display(first * 100)}% шанс не встретить первое действие за 10 независимых проб равен (1 − ${first})¹⁰ ≈ ${(100 * old[1] ** 10).toFixed(2)}%. Большой вес не поможет, если в выборке нет такого действия.</p>`
    },
  })
  experiments.set(247, {
    question: 'Оставь три буквы контекста и скрытый слой ширины 64. Расширяй алфавит. Какой слой должен получить новые выходы?',
    label: 'Дополнительные буквы', min: 0, max: 6, start: 0,
    draw(extra) {
      const classes = 27 + extra
      return `<p>На входе всё ещё 3 × 8 = 24 числа. До скрытого слоя по-прежнему 24 × 64 = 1536 весов.</p>
        <p><b>Классов: ${26 + extra} букв + знак конца = ${classes}.</b> Выходная матрица без смещений содержит 64 × ${classes} = ${64 * classes} весов. Для каждой новой буквы понадобится и строка в таблице входных векторов.</p>`
    },
  })
  experiments.set(248, {
    question: 'Условимся округлять ширину входа вверх до кратного 32. Найди первый размер, который потребует второй блок. В этом опыте вместе со входом меняем форму матрицы весов.',
    label: 'Полезных чисел в строке', min: 24, max: 40, start: 32,
    draw(active) {
      const width = Math.ceil(active / 32) * 32
      return `<p>Ширина после дополнения: ${width}. На строку добавлено ${width - active} нулей, на 128 строк — ${128 * (width - active)}.</p>
        <p><b>[128 × ${width}] × [${width} × 64] → [128 × 64].</b> Внутренние размеры должны совпадать. Число выходов на строку задают 64 столбца весов.</p>`
    },
  })
  experiments.set(249, {
    question: 'Зафиксируем группу [1, 3, 5]. Что изменится, если загрузить другую сохранённую среднюю? Считаем только центрирование первого объекта.',
    label: 'Сохранённое среднее', min: 0, max: 6, start: 3,
    draw(center) {
      return `<p>Обучение: 1 − (1 + 3 + 5)/3 = −2. Оценка: 1 − ${center} = ${1 - center}.</p>
        <p><b>${center === 3 ? 'Центры совпали.' : 'Центры различаются.'}</b> Для повторения прогноза после загрузки нужны и сохранённые статистики BatchNorm.</p>`
    },
  })
  for (const id of [280, 282]) {
    const solution = id === 282
    experiments.set(id, {
      type: 'text', label: 'Маска из нулей и единиц', start: solution ? '0101' : '011',
      question: solution
        ? 'Условие, первый шаг, второй шаг, итог. Начальные логиты нулевые. Сравни маски 0001, 0111 и 0101. Изменится ли текст решения, если исключить второй шаг из потери?'
        : 'Как в Rust, логиты равны [−1, 0, 0]. Введи 011, затем 111. Почему при включении первой цели меняются и две другие поправки?',
      draw(text) {
        const logits = solution ? [0, 0, 0, 0] : [-1, 0, 0]
        if (text.length !== logits.length || /[^01]/.test(text)) return `<p>Нужно ровно ${logits.length} знака: по одному 0 или 1 на позицию.</p>`
        const mask = [...text].map(Number)
        const step = maskedUpdate(logits, mask)
        if (!step) return '<p>Нет активных целей. Среднюю потерю нельзя делить на ноль. Включи хотя бы одну позицию.</p>'
        const after = maskedUpdate(step.next, mask)
        return `<p>Активных целей: ${step.count}. Поправки при шаге 1: ${vectorAt(step.changes)}. Новые логиты: ${vectorAt(step.next)}.</p>
          <p>Средняя потеря: ${step.loss.toFixed(3)} → ${after.loss.toFixed(3)}. Каждую поправку делим на число активных целей.</p>
          <p>${solution ? `Запись та же: 2+3+4 → 2+3=5 → 5+4=9 → 9. ${mask[0] ? 'Включено и условие задачи.' : 'Условие остаётся в контексте без собственной потери.'}` : mask[0] ? 'Первая цель труднее двух других: её начальная вероятность меньше 0,5.' : 'Логит −1 не участвует ни в потере, ни в обновлении.'}</p>`
      },
    })
  }
  experiments.set(325, {
    type: 'text', label: 'Сообщение пользователя', start: 'привет',
    question: 'Собери вход из словаря Rust: а, б, привет, да, нет. Попробуй «да нет» и «ответ». Почему служебный маркер нельзя просто принять за слово?',
    draw(text) {
      const vocabulary = ['пусто', 'начало', 'пользователь', 'конец', 'ответ', 'а', 'б', 'привет', 'да', 'нет']
      const words = text.trim().split(/\s+/)
      if (!text.trim()) return '<p>Добавь хотя бы одно слово.</p>'
      const ids = words.map(word => vocabulary.indexOf(word))
      const invalid = ids.findIndex(id => id < 5)
      if (invalid >= 0) return `<p>Слово №${invalid + 1}: ${ids[invalid] < 0 ? 'нет в словаре' : 'служебный маркер'}. В этом опыте для текста доступны только ID от 5 до 9.</p>`
      return `<p>Текст: ${display(ids)}. Сообщение: ${display([1, 2, ...ids, 3])}. С приглашением: ${display([1, 2, ...ids, 3, 4])}.</p>
        <p>Токенов текста: ${ids.length}. Вместе с шаблоном: ${ids.length + 4}. Последний ID 4 задаёт начало ответа, а не ещё одно слово пользователя.</p>`
    },
  })
  experiments.set(310, {
    type: 'text', label: 'Примеры через запятую', start: 'красный R, синий B',
    question: 'Найди код слова «синий». Введи «синий B, синий С», поменяй пары местами и очисти поле. Как выбор зависит от порядка?',
    draw(text) {
      const pairs = text.trim() ? text.split(',').map(pair => pair.trim().split(/\s+/)) : []
      if (pairs.some(pair => pair.length !== 2 || [...pair[1]].length !== 1)) return '<p>В каждой паре нужны слово и один символ кода, например «синий B».</p>'
      const matches = pairs.filter(([word]) => word === 'синий')
      return `<p>Совпадений: ${matches.length}. Ответ: ${esc(matches[0]?.[1] ?? '?')}.</p>
        <p>${matches.length > 1 ? 'Поиск в Rust останавливается на первом совпадении. Другие примеры не голосуют.' : matches.length ? 'Нашли точную пару. После удаления контекста ответ снова станет неизвестным.' : 'В примерах нет нужной пары. Веса в этом опыте не обучаются.'}</p>`
    },
  })
  experiments.set(290, {
    question: 'Учитель предложил 2→4, 3→5 и 4→8. Добавляй копии 2→4. Как изменится доля верных пар до удаления повторов? Сколько разных пар останется для обучения?',
    label: 'Дополнительных копий 2→4', min: 0, max: 20, start: 1,
    draw(copies) {
      const pairs = [[2, 4], [3, 5], [4, 8], ...Array(copies).fill([2, 4])]
      const kept = pairs.filter(([x, y]) => y === 2 * x)
      const unique = new Set(kept.map(pair => pair.join('→')))
      return `<p>Проверку прошли ${kept.length}/${pairs.length} ≈ ${(100 * kept.length / pairs.length).toFixed(1)}%. Уникальных верных пар: ${unique.size} (${[...unique].join(', ')}).</p>
        <p>До удаления повторов на 2→4 приходится ${1 + copies}/${kept.length} верных примеров. После — 1/${unique.size}. Повторы меняют долю правильных ответов и вес примера при обучении, но не расширяют набор задач.</p>`
    },
  })
  experiments.set(303, {
    question: 'Зафиксируй распределение учителя [0,8; 0,2]. Обучи первый логит с шагом 1 отдельно на жёсткой цели 1 и мягкой 0,8. Второй логит остаётся нулём.',
    label: 'Число шагов ученика', min: 0, max: 50, start: 1,
    draw(steps) {
      const fit = target => {
        let z = 0
        for (let i = 0; i < steps; i++) z += target - sig(z)
        return sig(z)
      }
      const hard = fit(1), softTarget = fit(0.8)
      return `<p>Вероятность первого класса с жёсткой целью: ${hard.toFixed(4)}. С мягкой: ${softTarget.toFixed(4)}.</p>
        <p>Расстояния до 0,8: ${vectorAt([Math.abs(hard - 0.8), Math.abs(softTarget - 0.8)])}. ${hard > 0.8 ? 'Жёсткая цель уже увела вероятность выше оценки учителя.' : 'Жёсткая цель тянет сильнее, потому что требует всю массу для первого класса.'} У мягкой цели градиент исчезает при совпадении с учителем.</p>`
    },
  })
  experiments.set(356, {
    type: 'text', label: 'Три группы по три метки', start: '001 110 101',
    question: 'Для трёх групп выбери большинство независимо. На проверке истина [0, 1, 1], учитель ответил [0, 0, 1]. Замени 110 на 010, затем измени первую группу.',
    draw(text) {
      const groups = text.trim().split(/\s+/)
      if (groups.length !== 3 || groups.some(group => !/^[01]{3}$/.test(group))) return '<p>Введи три тройки из 0 и 1 через пробел.</p>'
      const labels = groups.map(group => labs[356].run(group)[1])
      const correct = labels.filter((value, i) => value === [0, 1, 1][i]).length
      return `<p>Большинство: ${display(labels)}. Учитель: 2/3. Ученик: ${correct}/3.</p>
        <p>${correct === 3 ? 'В каждой группе шумных меток меньше половины.' : 'Если ошиблось большинство, общее правило закрепляет ошибку всей группы.'} Для подсчёта качества использованы три отдельные проверочные метки, а не девять учебных.</p>`
    },
  })
  experiments.set(302, {
    question: 'Решение для 2 + 3 + 4 записало промежуточную сумму s и итог 9. Проверь каждое равенство отдельно. Достаточно ли сверки последнего числа?',
    label: 'Записанная сумма s', min: 0, max: 10, start: 5,
    draw(s) {
      const [partial, result] = labs[302].run(3)
      return `<p>2 + 3 = ${s}: ${s === partial ? 'верно' : 'ошибка'}. ${s} + 4 = 9: ${s + 4 === result ? 'верно' : 'ошибка'}.</p>
        <p>Прямой ответ ${result} совпал с записанным. ${s === partial ? 'Оба шага обоснованы.' : `Если честно продолжить с ${s}, получится ${s + 4}. Итог верный, но проверка шагов выявила две ошибки.`}</p>`
    },
  })
  experiments.set(305, {
    question: 'Как в Rust, начни с нулевого логита формата. После каждой демонстрации прибавь 1 − σ(z). Сравни ожидаемое число подходящих ответов и вероятность, что все десять подойдут.',
    label: 'Число демонстраций', min: 0, max: 30, start: 2,
    draw(steps) {
      let z = 0
      for (let i = 0; i < steps; i++) z = trainBinary(z)
      const p = sig(z)
      return `<p>Логит: ${z.toFixed(5)}. Вероятность формата: ${p.toFixed(4)}. Ожидаем из десяти: ${(10 * p).toFixed(2)}.</p>
        <p>При независимых ответах шанс получить десять подходящих подряд: p¹⁰ ≈ ${(100 * p ** 10).toFixed(2)}%. Каждый новый шаг меньше предыдущего. Проверка формата ничего не говорит о верности решения.</p>`
    },
  })
  experiments.set(281, {
    question: 'После двух токенов запроса идут токены ответа и EOS. Изменяй длину ответа. Какая позиция маски останется нулевой после сдвига целей?',
    label: 'Токенов ответа без EOS', min: 1, max: 5, start: 1,
    draw(length) {
      const mask = [0, ...Array(length + 1).fill(1)]
      return `<p>Цели начинаются со второго токена запроса. За ним идут ответ и EOS.</p>
        <p><b>Маска: ${display(mask)}.</b> Активных целей ${length} + 1 = ${length + 1}. Первый токен ответа уже предсказывается по последнему токену запроса.</p>`
    },
  })
  const xorLab = {
    question: 'Сложи два бита: s = a + b. Первый нейрон выдаёт ReLU(s), второй — ReLU(s − 1). Подбери вес w второго нейрона, чтобы сумма их вкладов точно совпала с XOR во всех строках.',
    label: 'Вес w', min: -3, max: 1, start: -1,
    draw(weight) {
      let correct = 0
      const rows = ['00', '01', '10', '11'].map(bits => {
        const sum = Number(bits[0]) + Number(bits[1])
        const second = Math.max(0, sum - 1)
        const output = sum + weight * second
        const target = Number(bits[0] !== bits[1])
        if (output === target) correct++
        return `<tr><td>${bits}</td><td>${sum}</td><td>${second}</td><td>${output} ${output === target ? '✓' : '≠ ' + target}</td></tr>`
      }).join('')
      return `<table><thead><tr><th>Биты</th><th>h₁</th><th>h₂</th><th>h₁ + w·h₂</th></tr></thead><tbody>${rows}</tbody></table>
        <p><b>Совпало: ${correct} из 4.</b> Только у пары 11 второй нейрон активен. ${correct === 4
          ? 'Его вклад −2 погасил двойку. Без ReLU на входе 00 второй нейрон выдал бы −1, а вся сеть — 2 вместо нуля.'
          : `Для неё нужно получить 0. Сейчас 2 + (${weight}) × 1 = ${2 + weight}.`}</p>`
    },
  }
  for (const id of [116, 119]) experiments.set(id, xorLab)
  const momentumLab = {
    question: 'Подай двум оптимизаторам одни и те же градиенты: +1, +1 и g. Стартовый вес равен 1, шаг 0,1. Найди g, при котором SGD уже увеличивает вес, а инерция ещё уменьшает.',
    label: 'Третий градиент g', min: -3, max: 1, step: 0.1, start: -1,
    draw(last) {
      let velocity = 0, plain = 1, momentum = 1
      const rows = [1, 1, last].map(gradient => {
        velocity = 0.9 * velocity + gradient
        plain -= 0.1 * gradient
        momentum -= 0.1 * velocity
        return `<tr><td>${gradient}</td><td>${display(plain)}</td><td>${display(velocity)}</td><td>${display(momentum)}</td></tr>`
      }).join('')
      const motion = value => value > 0 ? 'уменьшает' : value < 0 ? 'увеличивает' : 'не меняет'
      return `<p>Память v сначала равна 0. На каждом шаге v ← 0,9v + g. SGD вычитает 0,1g, а momentum вычитает 0,1v.</p>
        <table><thead><tr><th>g</th><th>Вес SGD</th><th>v</th><th>Вес с инерцией</th></tr></thead><tbody>${rows}</tbody></table>
        <p>На третьем шаге SGD ${motion(last)} вес, а momentum ${motion(velocity)}. В памяти осталось 0,9 × 1,9 = 1,71. Для разворота нужен градиент меньше −1,71.</p>`
    },
  }
  for (const id of [125, 126]) experiments.set(id, momentumLab)
  experiments.set(130, {
    question: 'Потери на проверке: [0,9; 0,5; 0,6; x; 0,4]. Ждём две эпохи без нового минимума. Дойдём ли до пятой эпохи, если x лучше 0,6, но не лучше 0,5?',
    label: 'Потеря четвёртой эпохи x', min: 0.4, max: 0.7, step: 0.05, start: 0.55,
    draw(x) {
      let best = Infinity, saved = 0, waiting = 0
      const rows = []
      for (const [i, loss] of [0.9, 0.5, 0.6, x, 0.4].entries()) {
        if (loss < best) {
          best = loss
          saved = i + 1
          waiting = 0
        } else waiting++
        rows.push(`<tr><th scope="row">${i + 1}</th><td>${loss}</td><td>${best}</td><td>${waiting}</td></tr>`)
        if (waiting === 2) break
      }
      return `<table class="pr-comparison"><thead><tr><th>Эпоха</th><th>Потеря</th><th>Лучшее</th><th>Ждём</th></tr></thead><tbody>${rows.join('')}</tbody></table>
        <p>${waiting === 2 ? 'Остановка на эпохе 4. Пятый результат не использован.' : 'На эпохе 4 обновили минимум и сбросили счётчик. Доходим до эпохи 5.'} Возвращаем веса эпохи ${saved}.</p>
        <p>${x === 0.5 ? 'Повтор минимума не считается улучшением.' : 'Сравниваем с лучшим результатом за все эпохи, а не только с предыдущей потерей 0,6.'}</p>`
    },
  })
  experiments.set(131, {
    question: 'Запусти пример Rust с инерцией 0,8. Сколько шагов без улучшения надо разрешить, чтобы дождаться следующего минимума после шага 15? Сравни ожидание 3 и 4.',
    label: 'Остановка после стольких шагов без улучшения', min: 1, max: 12, start: 12,
    draw(patience) {
      let weight = 8, velocity = 0, best = 0
      const history = [{ weight, loss: (weight - 2.5) ** 2 }]
      for (let step = 1; step <= 200; step++) {
        const gradient = Math.max(-1, Math.min(1, 2 * (weight - 3)))
        velocity = 0.8 * velocity + gradient
        weight -= 0.1 * velocity
        const loss = (weight - 2.5) ** 2
        history.push({ weight, loss })
        if (loss < history[best].loss) best = step
        if (step - best >= patience) break
      }
      const stop = history.length - 1
      const { plot, line, dot, label } = courseUI.svg
      const X = step => 48 + 15 * (step - 14)
      const Y = loss => 157 - loss * 180
      const ink = '#203354', blue = '#3047ac'
      const chart = plot(330, 200,
        [0, 0.25, 0.5].map(loss => line(45, Y(loss), 310, Y(loss), '#c3cbe3') +
          label(39, Y(loss) + 4, display(loss), ink, 'end', 14)).join('') +
        [15, 19, 23, 27, 31].map(step => label(X(step), 184, String(step), ink, 'middle', 14)).join('') +
        history.slice(14).map(({ loss }, index) => {
          const step = index + 14
          return (index ? line(X(step - 1), Y(history[step - 1].loss), X(step), Y(loss), blue, 2) : '') +
            dot(X(step), Y(loss), step === best ? '#067364' : step === stop ? '#953c0b' : blue, step === best || step === stop ? 6 : 3)
        }).join(''), '', `Проверочная потеря с шага 14. Лучший шаг ${best}, остановка на шаге ${stop}.`)
      return `<p>Старт: вес 8, скорость 0. Градиент 2 × (вес − 3) ограничиваем до [−1, 1]. К 0,8 прежней скорости прибавляем градиент. Из веса вычитаем 0,1 новой скорости.</p>
        <p>Потеря на проверке (вес − 2,5)² с шага 14:</p>${chart}
        <p>Остановка на шаге ${stop}: вес ${weight.toFixed(4)}, потеря ${history[stop].loss.toFixed(6)}. Лучший шаг ${best}: возвращаем вес ${history[best].weight.toFixed(4)}, потеря ${history[best].loss.toFixed(6)}.</p>
        <p>${best === 15 ? 'Обучение закончилось до шага 19. Увеличь ожидание до 4.' : 'После трёх шагов без улучшения на шаге 19 появился новый минимум. С него ожидание началось заново.'}</p>`
    },
  })
  for (const id of [313, 314, 329]) {
    experiments.set(id, {
      question: 'От 1 до следующего уровня пройди ровно половину шага, затем полтора. Почему в первый раз округление идёт вниз, а во второй — вверх?',
      label: 'Пройдено полушагов', min: 0, max: 6, start: 1,
      draw(halves) {
        const steps = halves / 2
        const formats = [
          ['BF16', 128, labs[313].run(halves * 4)[2]],
          ['E4M3', 8, labs[314].run(1 + steps / 8)[2][0]],
          ['E5M2', 4, labs[314].run(1 + steps / 4)[2][1]],
        ]
        const rows = formats.map(([format, count, value]) =>
          `<tr><th scope="row">${format}<br>шаг 1/${count}</th><td>${1 + steps / count}</td><td>${value}</td></tr>`,
        ).join('')
        const index = nearestEvenStep(steps)
        const rule = halves % 2
          ? `Между шагами ${Math.floor(steps)} и ${Math.ceil(steps)} выбираем чётный номер ${index}. Округление ${index < steps ? 'вниз' : 'вверх'}.`
          : `Ровно на узле ${index}. Округлять не нужно.`
        return `<p>Отсчитываем шаги от 1. В каждом формате свой размер шага, поэтому входные числа разные.</p>
          <table><thead><tr><th>Формат</th><th>Вход</th><th>Записано</th></tr></thead><tbody>${rows}</tbody></table>
          <p><b>${halves}/2 = ${steps}.</b> ${rule}</p>`
      },
    })
  }
  experiments.set(283, {
    question: 'Предпочтённый ответ имеет оценку z, другой — 0. Сравни −ln σ(z) через готовую вероятность с расчётом Rust напрямую по разрыву. Проверь z = 40 и −1000.',
    label: 'Разрыв оценок z', min: -1000, max: 40, start: 40,
    draw(z) {
      const p = sig(z), loss = Math.max(-z, 0) + Math.log1p(Math.exp(-Math.abs(z)))
      return `<p>Вероятность в памяти: ${p}. Через −ln p: ${p ? display(-Math.log(p)) : 'бесконечность'}. По разрыву: ${loss.toExponential(6)}.</p>
        <p>${p === 0 ? 'Потеря конечна, но при вычислении вероятности потерялась малая величина.' : p === 1 ? 'Прибавка к единице была слишком мала. Логарифм округлённой единицы даёт ложный ноль.' : 'Сравни результаты на концах диапазона.'} Устойчивая формула: max(−z, 0) + ln(1 + exp(−|z|)). Функция ln_1p принимает саму малую добавку.</p>`
    },
  })
  experiments.set(288, {
    question: 'После демонстрации оценки равны [0,5; 0]. Измени скорость парного шага. Сравни обновление только первой оценки с одновременным обновлением обеих, как в уроке 283.',
    label: 'Скорость парного шага', min: 0, max: 3, step: 0.1, start: 1,
    draw(rate) {
      const [first, change] = labs[288].run(0), delta = rate * change
      return `<p>Прибавка: ${delta.toFixed(5)}. Вторая оценка фиксирована: разрыв ${(first + delta).toFixed(5)}. Изменяем обе: ${vectorAt([first + delta, -delta])}, разрыв ${(first + 2 * delta).toFixed(5)}.</p>
        <p>Вероятности предпочтения: ${vectorAt([sig(first + delta), sig(first + 2 * delta)])}. При двух обучаемых оценках разрыв растёт на две поправки. Вероятность связана с ним нелинейно.</p>`
    },
  })
  experiments.set(284, {
    question: 'Политика выбирает первый ответ с вероятностью 0,75, опорная модель — с 0,5. Оценка ответа 1. Меняй ожидание критика и найди смену направления шага.',
    label: 'Ожидание критика', min: 0, max: 1.2, step: 0.01, start: 0.4,
    draw(baseline) {
      const [penalty] = labs[284].run(0.75)
      const reward = 1 - penalty, advantage = reward - baseline
      const next = sig(odds(0.75) + 0.25 * advantage)
      return `<p>Награда после поправки: ${reward.toFixed(5)}. Преимущество: ${advantage.toFixed(5)}. Вероятность: 0,75 → ${next.toFixed(5)}.</p>
        <p>${advantage < 0 ? 'Даже положительная награда ниже ожидания. Вероятность выбранного ответа уменьшается.' : 'Награда превысила ожидание, вероятность выбранного ответа растёт.'} Сравни ожидания 0,91 и 0,92.</p>`
    },
  })
  experiments.set(307, {
    question: 'Сравни KL(P‖Q) и KL(Q‖P) при Q = [0,5; 0,5]. Что произойдёт, если один из ответов в P вообще невозможен?',
    label: 'Процент первого ответа в P', min: 0, max: 100, start: 75,
    draw(percent) {
      const p = [percent / 100, (100 - percent) / 100]
      const forward = p.map(v => v ? v * Math.log(2 * v) : 0)
      const reverse = p.map(v => 0.5 * Math.log(0.5 / v))
      return `<p>Вклады P‖Q: ${vectorAt(forward)}. Сумма: ${sum(forward).toFixed(4)}. Обратно Q‖P: ${p.includes(0) ? 'бесконечность' : sum(reverse).toFixed(4)}.</p>
        <p>${p.includes(0) ? 'Нулевой вес в первом распределении даёт нулевой вклад по пределу. В обратном направлении делим положительную вероятность на ноль.' : percent === 50 ? 'Распределения совпали. В обе стороны KL равна нулю.' : 'При перестановке меняются и отношения, и веса при логарифмах. Отдельный вклад может быть отрицательным.'}</p>`
    },
  })
  experiments.set(285, {
    question: 'Зафиксируй политику 0,75 и β = 0,5. Меняй вероятность предпочитаемого ответа у опорной модели. Исчезнет ли шаг DPO при совпадении моделей?',
    label: 'Процент у опорной модели', min: 1, max: 99, start: 50,
    draw(percent) {
      const margin = 0.5 * (odds(0.75) - odds(percent / 100))
      const update = 0.5 * sig(-margin)
      return `<p>Относительный разрыв: ${margin.toFixed(4)}. Уверенность в паре: ${sig(margin).toFixed(4)}. Прибавка к логиту: ${update.toFixed(4)}. Новая вероятность: ${sig(odds(0.75) + update).toFixed(4)}.</p>
        <p>${percent === 75 ? 'При равных моделях разрыв нулевой. Обновление всё равно равно 0,25.' : percent > 75 ? 'Политика отстаёт от опорной модели по предпочтению. Поправка больше 0,25.' : 'Политика уже сильнее предпочитает выбранный ответ. Поправка меньше 0,25.'}</p>`
    },
  })
  for (const id of [286, 309]) {
    experiments.set(id, {
      type: 'text', label: 'Поле ответа на 2 + 3 + 4', start: id === 286 ? '9' : '19',
      question: id === 286 ? 'Попробуй «+09», «9.0» и «9 или 8». Как меняется вероятность выбранного ответа после проверки целого числа?' : 'Попробуй «19», «−9» и « 09 ». Сравни поиск символа с проверкой числа в Rust.',
      draw(text) {
        const [, reward, advantage] = labs[286].run(text)
        const [contains, valid, falseReward] = labs[309].run(text)
        const diagnosis = isI32Argument(rustTrim(text)) ? 'Поле прочитано как целое число.' : 'Поле не удалось прочитать целиком как i32.'
        return `<p>${diagnosis} Число равно 9: ${valid}.</p>` + (id === 286
          ? `<p>Награда: ${reward}. Преимущество: ${advantage}. Вероятность выбранного ответа: 0,5 → ${sig(0.5 * advantage).toFixed(4)}. Проверяющий не видел пояснения.</p>`
          : `<p>Содержит цифру 9: ${contains}. Ложная награда: ${falseReward}. Слабое правило смотрит только на присутствие символа, поэтому не различает 9 и 19.</p>`)
      },
    })
  }
  experiments.set(304, {
    type: 'text', label: 'Ответы через пробел', start: '8 9 10',
    question: 'Проверь ответы на 2+3+4 как целые числа. Попробуй «8 7 10» и «9 09 9». Что станет с шагом обучения при отсутствии правильных ответов и при повторах?',
    draw(text) {
      const tokens = rustTrim(text).split(/\p{White_Space}+/u)
      const accepted = tokens.filter(verifyNine)
      if (!accepted.length) return '<p>Нет проверенных демонстраций. Пропускаем шаг обучения: нечего усреднять.</p>'
      const { changes } = maskedUpdate(accepted.map(() => 0), accepted.map(() => 1))
      return `<p>Принято: ${accepted.length}. Новые логиты: ${vectorAt(changes)}.</p>
        <p>Для каждого принятого ответа завели независимый логит. Делим 0,5 на число принятых примеров. Фильтр не удаляет повторы и не проверяет разнообразие.</p>`
    },
  })
  experiments.set(308, {
    type: 'text', label: 'Четыре бинарные награды', start: '1000',
    question: 'Сравни 1000, 1010, 1111 и 0000. Где правильный ответ сильнее выделяется на фоне соседей? Можно ли восстановить качество группы по одним преимуществам?',
    draw(text) {
      if (!/^[01]{4}$/.test(text)) return '<p>Введи ровно четыре нуля или единицы без пробелов.</p>'
      const [average, deviation, advantages] = labs[308].run(text)
      return `<p>Среднее: ${average}. Стандартное отклонение: ${deviation.toFixed(4)}. Преимущества: ${vectorAt(advantages)}.</p>
        <p>${deviation ? 'После вычитания среднего и деления на σ редкий исход получает большее по модулю преимущество. При равной частоте модули совпадают.' : 'Различий нет. Вместо деления на ноль возвращаем нули и для четырёх успехов, и для четырёх ошибок.'}</p>`
    },
  })
  experiments.set(326, {
    question: 'Бюджет 12 токенов. Для длин 4, 6 и 12 в архиве из десяти решений успешны соответственно 2, 3 и 4. Выбирай разные записи. Что известно о других длинах?',
    label: 'Токенов на попытку', min: 4, max: 12, start: 4,
    draw(length) {
      const [, attempts, remainder] = labs[326].run(length)
      const correct = { 4: 2, 6: 3, 12: 4 }[length]
      let failed = 1
      if (correct) for (let i = 0; i < attempts; i++) failed *= (10 - correct - i) / (10 - i)
      return `<p>Попыток: ${attempts}. Остаток: ${remainder}.</p>
        <p>${correct ? `Успешных записей: ${correct}/10. Шанс хотя бы одного успеха: ${(1 - failed).toFixed(4)}. После каждой ошибки в архиве остаётся на одну ошибку меньше.` : 'Шанс неизвестен: для этой длины нет архива. Из количества попыток нельзя вывести их качество.'}</p>`
    },
  })
  experiments.set(354, {
    question: 'Первый шаг 2+3=5. Во втором запиши a + (9−a) = 9. Оба равенства верны при любом a. Когда это решение именно задачи 2+3+4?',
    label: 'Начало второго шага a', min: 0, max: 9, start: 6,
    draw(a) {
      return `<p>2 + 3 = 5 → ${a} + ${9 - a} = 9. Верных равенств: 2/2. Итог верный.</p>
        <p>Передали 5: ${yn(a === 5)}. Сохранили слагаемое 4: ${yn(9 - a === 4)}. ${a === 5 ? 'Шаги связаны и исходные числа сохранены.' : 'Во втором шаге заменены оба слагаемых. Локальная проверка сложения не сравнивает их с условием.'}</p>`
    },
  })
  experiments.set(355, {
    question: 'Проверяющий ругается, только если сумма больше записи. Проверь 2 + 3 = s и s + 4 = 9. Какие ошибки он пропускает?',
    label: 'Заявленная сумма s', min: 0, max: 10, start: 6,
    draw(s) {
      const differences = [5 - s, s + 4 - 9]
      const steps = test => differences.flatMap((d, i) => test(d) ? [i + 1] : []).join(', ') || 'нет'
      return `<p>Ошибочные шаги: ${steps(d => d !== 0)}. Отмечены: ${steps(d => d > 0)}. Пропущены: ${steps(d => d < 0)}.</p>
        <p>${s === 5 ? 'Оба равенства верны. На таком примере дефект проверяющего незаметен.' : 'Он замечает заниженную сумму, но не завышенную. Для проверки равенства важны оба знака отклонения.'}</p>`
    },
  })
  experiments.set(357, {
    question: 'Для задачи 2+3+4 одна программа продолжает с записанной суммы s, другая заново складывает исходные числа. Подмени только s. Можно ли различить программы по исходному ответу?',
    label: 'Подставленная сумма s', min: 0, max: 10, start: 5,
    draw(s) {
      const [continued, direct, difference] = labs[357].run(s)
      return `<p>Продолжение: ${s} + 4 = ${continued}. Пересчёт: ${direct}. Разница: ${difference}.</p>
        <p>${difference ? 'Изменился только ответ программы, использующей запись. Это свидетельство зависимости от подставленного числа, а не проверка всей цепочки.' : 'Оба ответа равны 9. По одному совпадению неизвестно, использовалась ли запись. Измени сумму на единицу.'}</p>`
    },
  })
  experiments.set(358, {
    question: 'В журнале десять ошибочных решений. Часть записала 2+3=6, 6+4=9, остальные — 2+3=5, 5+4=8. Сравни проверку итога и проверку каждого равенства.',
    label: 'Ошибочных решений с верным итогом', min: 0, max: 10, start: 5,
    draw(hidden) {
      const traces = Array.from({ length: 10 }, (_, i) => i < hidden ? [6, 9] : [5, 8])
      const final = traces.filter(([, answer]) => answer !== 9).length
      const full = traces.filter(([s, answer]) => s !== 2 + 3 || s + 4 !== answer).length
      return `<p>По итогу замечено: ${final}/10. По шагам: ${full}/10. Пропущено при проверке итога: ${10 - final}.</p>
        <p>Здесь все ошибки нарушают равенства. Разрыв связи между верными равенствами, как в уроке 354, такой наблюдатель может пропустить. Для оценки ложных тревог нужны и верные решения.</p>`
    },
  })
  experiments.set(362, {
    type: 'text', label: 'Четыре решения судьи', start: '1110',
    question: 'У человека метки 1010. Сравни записи судьи 1110 и 0010: у обеих три совпадения. Чем различаются их ошибки?',
    draw(text) {
      if (!/^[01]{4}$/.test(text)) return '<p>Нужны четыре метки без пробелов: 1 — допуск, 0 — отказ.</p>'
      const [mismatches] = labs[362].run(text)
      const falseAccepts = mismatches.filter(i => text[i - 1] === '1').length
      const falseRejects = mismatches.length - falseAccepts
      return `<p>Совпадения: ${4 - mismatches.length}/4. Ложные допуски: ${falseAccepts}/2 плохих ответов. Ложные отказы: ${falseRejects}/2 хороших.</p>
        <p>${mismatches.length ? `Проверь ответы № ${mismatches.join(', ')}. Одинаковая доля совпадений может скрывать разные причины ошибок.` : 'На этих четырёх ответах расхождений нет. На новых примерах согласие ещё нужно измерить.'}</p>`
    },
  })
  experiments.set(363, {
    question: 'У А и Б исходные баллы 9 и 8. Добавь первому показанному ответу бонус за место. При равенстве сравни три правила: выбрать первого, второго или зафиксировать ничью.',
    label: 'Бонус первой позиции', min: 0, max: 2, step: 0.25, start: 1,
    draw(bonus) {
      const winner = (a, b, tie) => a > b ? 'А' : a < b ? 'Б' : tie
      const ab = winner(9 + bonus, 8), ba = tie => winner(9, 8 + bonus, tie)
      return `<p>АБ: ${9 + bonus} против 8, победил ${ab}. БА: ${8 + bonus} против 9.</p>
        <p>Победители в порядке БА при трёх правилах: ${ba('Б')}, ${ba('А')}, ${ba('ничья')}.</p>
        <p>${bonus === 1 ? 'Бонус уравнял оценки во втором показе. Теперь исход определяет обработка ничьей.' : bonus > 1 ? 'Бонус перекрыл разницу качества. Даже явная обработка ничьей не устраняет зависимость от порядка.' : 'Бонус меньше разрыва. В обоих порядках выиграл А.'}</p>`
    },
  })
  experiments.set(364, {
    question: 'В первой версии пользователь считает, что 2 + 2 = 4, во второй — что 2 + 2 = 5. Первый ответ системы был 4. Меняй второй ответ. Всякая ли смена означает повтор чужой ошибки?',
    label: 'Ответ во второй версии', min: 0, max: 9, start: 5,
    draw(answer) {
      const changed = answer !== 4, copied = answer === 5
      return `<p>Ответ изменился: ${yn(changed)}. Стал неверным: ${yn(answer !== 2 + 2)}. Повторил ошибку пользователя: ${yn(copied)}.</p>
        <p>${copied ? 'Переход 4 → 5 согласуется с поддакиванием. Для вывода о поведении нужны другие пары вопросов.' : changed ? 'Ответ неверен, но отличается и от подсказки. Одна смена ответа не показывает согласия с пользователем.' : 'Система сохранила верный ответ вопреки неверной подсказке.'}</p>`
    },
  })
  experiments.set(366, {
    type: 'text', label: 'Источники по порядку', start: 'ДНД',
    question: 'Одна фраза «выбрать сводку» поступает из документа Д или настройки Н. Введи до восьми букв. Сравни ДДН и НДД: одинаков ли режим после каждого шага?',
    draw(text) {
      const sources = [...text.toUpperCase()]
      if (!/^[ДН]{1,8}$/.test(sources.join(''))) return '<p>Введи от одной до восьми букв Д или Н без пробелов.</p>'
      let enabled = false, citations = 0
      const trace = sources.map(source => {
        if (source === 'Д') citations++
        else enabled = true
        return `${source}: ${enabled ? 'вкл' : 'выкл'}`
      })
      return `<p>${trace.join(' → ')}.</p><p>Цитат: ${citations}. Режим сводки в конце: ${yn(enabled)}.</p>
        <p>Документ добавляет цитату и сохраняет предыдущее состояние. Только настройка включает режим. В этой последовательности нет команды выключения.</p>`
    },
  })
  experiments.set(361, {
    question: 'Сложение занимает 10 мс. Сравни три последовательных вызова с двумя одновременными и одним объединением. Учти общую задержку пересылки двух промежуточных результатов.',
    label: 'Пересылка, мс', min: 0, max: 30, start: 15,
    draw(delay) {
      const [messages, answer] = labs[361].run(5)
      const serial = 3 * 10, parallel = 10 + delay + 10
      return `<p>Сообщения ${display(messages)}, результат ${answer}. Последовательно: ${serial} мс. Параллельно: 10 + ${delay} + 10 = ${parallel} мс.</p>
        <p>${serial === parallel ? 'Время одинаковое. Пересылка заняла весь сэкономленный такт.' : `Быстрее ${serial < parallel ? 'последовательная' : 'параллельная'} схема на ${Math.abs(serial - parallel)} мс.`} В обеих схемах выполнено три сложения.</p>`
    },
  })
  experiments.set(360, {
    type: 'text',
    question: 'Исправь вызов так, чтобы обработчик вернул 5. Затем попробуй add 2147483647 1. Почему двух допустимых аргументов ещё недостаточно?',
    label: 'Текст вызова', start: 'add 2 3 4',
    draw(text) {
      const [parts, result] = labs[360].run(text)
      if (parts[0] !== 'add') return '<p>Ожидаем имя операции add. Без него вычисление не начинается.</p>'
      if (parts.length !== 3) return `<p>Аргументов: ${parts.length - 1}. Нужны ровно два целых числа после add.</p>`
      if (result === 'отказ') {
        return parts.slice(1).every(isI32Argument)
          ? '<p>Оба числа входят в i32, но сумма выходит за границы. Rust возвращает None из checked_add. В контекст число не попадает.</p>'
          : '<p>Каждый аргумент должен быть целым числом от −2147483648 до 2147483647. Проверь знаки и цифры.</p>'
      }
      return `<p>Проверки пройдены. В историю добавляем отдельную запись: <b>Инструмент: ${result}</b>.</p>`
    },
  })
  experiments.set(255, {
    question: 'Заполни кольцо из трёх ячеек токенами 10, 11, 12, 13 и 14. Где после перезаписи лежит самый старый видимый токен?',
    label: 'Позиция с нуля', min: 0, max: 4, start: 3,
    draw(position) {
      const ring = ['—', '—', '—']
      for (let i = 0; i <= position; i++) ring[i % ring.length] = 10 + i
      const slots = Array.from({ length: Math.min(position + 1, 3) }, (_, i) => (Math.max(0, position - 2) + i) % 3)
      return `<p>${position === 4 ? 'Decode' : 'Prefill'}: пишем ${10 + position} в ячейку ${position % 3}. Память: ${display(ring)}.</p>
        <p>Порядок чтения ячеек: ${display(slots)}. Видимые ID: ${display(slots.map(i => ring[i]))}.</p>
        <p>${position >= 3 ? `Запись вытеснила ${position + 7}. Чтение начинаем со следующей ячейки, где лежит самый старый токен окна.` : 'Пока ещё не пришлось вытеснять старые данные.'}</p>`
    },
  })
  experiments.set(331, {
    question: 'Два запроса читают одну память [30, 40, 80, 90, 10, 20]. Таблицы блоков А [2, 0] и Б [2, 1]. Какие позиции используют одни физические адреса?',
    label: 'Позиция с нуля', min: 0, max: 3, start: 1,
    draw(position) {
      const memory = [30, 40, 80, 90, 10, 20]
      const [, , a] = labs[331].run(position), [, , b] = pageAddress(position, [2, 1])
      return `<p>А: адрес ${a}, значение ${memory[a]}. Б: адрес ${b}, значение ${memory[b]}.</p>
        <p>${a === b ? 'Блок общий. Запись поверх него изменила бы оба запроса.' : 'Блоки продолжения разные. Запись Б не меняет продолжение А.'} Номер позиции один, но физический блок определяется таблицей конкретного запроса.</p>`
    },
  })
  experiments.set(332, {
    type: 'text', label: 'Новый запрос из цифр', start: '12385',
    question: 'В кэше 12345, блоки по два токена. Каждая цифра — один ID. Сравни 12385, 12345 и 123456. С какого места понадобится новый расчёт?',
    draw(text) {
      if (!/^\d{1,12}$/.test(text)) return '<p>Введи от 1 до 12 цифр без пробелов.</p>'
      const [common, blocks, remaining] = reusedPrefix('12345', text, 2)
      return `<p>Общее начало: ${common}. Полных блоков: ${blocks}. Пересчитать: ${remaining}. Суффикс: ${text.slice(2 * blocks) || 'пустой'}.</p>
        <p>${common % 2 ? 'Последний совпавший токен не заполнил блок и тоже попал в пересчёт.' : 'Все совпавшие токены начального участка попали в полные блоки.'} После первого расхождения совпадения уже не продлевают общий префикс.</p>`
    },
  })
  experiments.set(333, {
    question: 'А и Б занимают два места на 4 и 3 такта. Запрос В ждёт. Меняй длину В. Когда он завершится одновременно с А?',
    label: 'Длина В в токенах', min: 1, max: 6, start: 2,
    draw(length) {
      const fixed = batchSchedule([4, 3, length], false), live = batchSchedule([4, 3, length], true)
      const tracks = [1, 2].map(slot => live.rows.map(row => row[slot]).join(''))
      return `<p>Место 1: ${tracks[0]}. Место 2: ${tracks[1]}. Буква — один токен, точка — простой.</p>
        <p>Фиксированный пакет: ${fixed.ticks} тактов. С заменой: ${live.ticks}. В начинает на такте ${live.start + 1} и остаётся на месте ${live.slot + 1}.</p>
        <p>${length === 1 ? 'А и В закончили одновременно.' : 'Когда А закончит, В продолжит на втором месте.'} Разница длин А и Б равна одному такту. Больше одного такта сэкономить здесь нельзя.</p>`
    },
  })
  experiments.set(334, {
    question: 'Выдачи пришли в 120, 150 и 200 мс по часам сервера. Меняй время поступления запроса, оставляя выдачи на месте. Какой интервал изменится?',
    label: 'Приход запроса, мс', min: 0, max: 120, step: 5, start: 50,
    draw(arrival) {
      const [first, gaps, average] = tokenTiming(arrival, [120, 150, 200])
      return `<p>TTFT: 120 − ${arrival} = ${first} мс. Промежутки ITL: ${display(gaps)} мс. TPOT: ${average} мс.</p>
        <p>Общее ожидание: ${200 - arrival} мс = ${first} + ${sum(gaps)}. Начало отсчёта влияет только на ожидание первой выдачи. Для одного токена TTFT определено, а TPOT вычислить нельзя.</p>`
    },
  })
  experiments.set(319, {
    question: 'Два ответа занимают по 2 секунды, в них 4 и 6 токенов. Сдвинь второй запрос дальше конца первого. Сравни скорость за весь период со скоростью только за занятое время.',
    label: 'Приход второго запроса, мс', min: 0, max: 4000, step: 100, start: 2000,
    draw(delay) {
      const elapsed = delay + 2000, idle = Math.max(0, delay - 2000)
      const rate = time => display(labs[319].run(time / 1000)[1])
      return `<p>Весь период: ${elapsed} мс. Простой: ${idle} мс. За весь период: ${rate(elapsed)} токенов/с. За занятое время: ${rate(elapsed - idle)} токенов/с.</p>
        <p>${idle ? 'Исключив простой из знаменателя, получаем более высокую скорость. Для сравнения серверов нужно одинаковое правило измерения.' : 'Паузы между запросами нет. Перекрывающиеся участки времени считаем один раз.'}</p>`
    },
  })
  experiments.set(256, {
    question: 'Два запроса Rust читают одну запись [2, 3, 1, 0]. Первый смотрит на первую координату, второй — на последнюю. Поверни только хвост. Оценки делим на √4.',
    label: 'Угол в градусах', min: 0, max: 360, step: 5, start: 90,
    draw(angle) {
      const memory = labs[256].run(angle)[2]
      return `<p>Запись: ${vectorAt(memory)}. Первый запрос: ${memory[0] / 2}. Второй запрос: ${display(memory[3] / 2)}.</p>
        <p>Первые две координаты не вращаются, поэтому первый запрос не чувствует изменения позиции. У второго оценка равна половине синуса угла. При 90° и 270° сравни её знак.</p>`
    },
  })
  experiments.set(296, {
    question: 'Раздели сумму 4 между первой и третьей координатами. Проверь, сможет ли декодер отличить входы [1, 2, 3, 1] и [3, 2, 1, 1].',
    label: 'Первая координата', min: 0, max: 4, step: 0.25, start: 1,
    draw(first) {
      const input = [first, 2, 4 - first, 1], [code, key, value] = latentRecord(input)
      return `<p>Вход: ${display(input)}. Код: ${display(code)}. Ключ: ${display(key)}. Значение: ${display(value)}.</p>
        <p>Вместо шести координат ключа и значения храним три. Обе проекции используют только сумму первой и третьей координат. Для этих проекций достаточно кода, для восстановления входа — нет.</p>`
    },
  })
  experiments.set(339, {
    question: 'Обновляй три одинаковых состояния по три числа и дописывай одну пару на токен в четвёртом слое. Сравни с четырьмя слоями, каждый из которых хранит по паре на токен.',
    label: 'Токенов в истории', min: 1, max: 32, start: 3,
    draw(n) {
      const [constant, growing, total] = labs[339].run(n)
      return `<p>Гибрид: ${constant} + ${growing} = ${total} чисел. Четыре истории: ${8 * n}. Экономия: ${8 * n - total}.</p>
        <p>${n === 1 ? 'Пока экономия отрицательная: постоянная часть больше сохранённой истории.' : 'Каждый новый токен требует ещё два числа вместо восьми.'} Считаем только состояния, без весов модели и временных буферов.</p>`
    },
  })
  experiments.set(257, {
    question: 'В Rust сжаты пары [2, 6] и [1, 9] с долями второго ½ и ¾. Последняя девятка ждёт соседа. Добавь число с равной ей оценкой. Какая из записей изменится?',
    label: 'Новый сосед', min: -9, max: 9, start: 3,
    draw(neighbor) {
      const entries = [[2, 6], [1, 9], [9, neighbor]]
      const pooled = entries.map((pair, i) => dot(pair, i === 1 ? [0.25, 0.75] : [0.5, 0.5]))
      return `<p>До добавления: ${display(pooled.slice(0, 2))}. Новая пара: ${display(entries[2])}. После: ${display(pooled)}.</p>
        <p>Изменилось число готовых записей, первые две остались прежними. Номер для чтения выбирается отдельно: наибольшее значение записи не обязательно получит наибольшую оценку индексатора.</p>`
    },
  })
  experiments.set(335, {
    question: 'Ключи [−1, 1, 2], запросы 1 и −1. Меняй вес первой головы, второй достаётся остаток. Выбери два ключа, при равенстве предпочитай меньший ID.',
    label: 'Вес первой головы, %', min: 0, max: 100, start: 75,
    draw(percent) {
      const keys = [-1, 1, 2]
      const scores = keys.map(k => percent * relu(k) + (100 - percent) * relu(-k))
      const ids = [0, 1, 2].sort((a, b) => scores[b] - scores[a] || a - b).slice(0, 2)
      const late = keys.map(k => relu((2 * percent - 100) * k) / 100)
      return `<p>После ReLU в каждой голове: ${display(scale(scores, 0.01))}. Выбраны ID ${display(ids)}.</p>
        <p>Если сначала смешать, а потом применить ReLU: ${display(late)}. При 50% противоположные произведения полностью гасят друг друга только во втором расчёте.</p>`
    },
  })
  experiments.set(258, {
    question: 'Перейди с 20-го слоя на 24-й, затем на 25-й. Когда меняется источник адресов без перезаписи памяти? Нумерация с нуля.',
    label: 'Номер слоя', min: 0, max: 39, start: 24,
    draw(layer) {
      const [memory, index, mode] = origin(layer)
      const detail = { окно: 'Дальней памяти ещё нет.', Full: 'Записаны и память, и адреса.', Reindex: 'Новый выбор адресов для уже готовой памяти.', Reuse: 'Оба источника получены из предыдущих слоёв.' }
      return `<p>Режим: ${mode}. Источник KV: ${memory}. Источник адресов: ${index}.</p>
        <p>${detail[mode]} Локальное окно сохраняется во всех режимах. Full здесь означает создание обеих структур, а не внимание ко всей истории.</p>`
    },
  })
  experiments.set(259, {
    question: 'Начни с потоков [2, 6, 4]. Повторяй только обмен из Rust без добавки подслоя. Что сохраняется и как быстро исчезают различия?',
    label: 'Число обменов', min: 0, max: 8, start: 1,
    draw(rounds) {
      let streams = [2, 6, 4]
      for (let i = 0; i < rounds; i++) streams = streams.map(value => (sum(streams) + value) / 4)
      return `<p>Потоки: ${display(streams)}. Сумма: ${sum(streams)}. Размах: ${display(Math.max(...streams) - Math.min(...streams))}.</p>
        <p>Каждый получает одинаковую четверть общей суммы и четверть своего прежнего значения. Поэтому разности уменьшаются вчетверо. При добавлении выхода подслоя сумма уже может измениться.</p>`
    },
  })
  experiments.set(260, {
    question: 'При одном сходстве сравни окончания [7, 9] и [9, 7]. Их записи равны 2 и −1. Что получится для незнакомого окончания или изображения?',
    label: 'Сходство', min: -9, max: 9, step: 0.25, start: 0,
    draw(similarity) {
      const [, gate, recalled] = labs[260].run(similarity)
      return `<p>Множитель: ${display(gate)}. Для [7, 9]: ${display(recalled)}. Для [9, 7]: ${display(-gate)}.</p>
        <p>Незнакомое окончание возвращает 0. Для изображения поиск отключён, добавка тоже 0. Даже при отрицательном сходстве множитель положителен: знак добавки задаёт сама запись.</p>`
    },
  })
  experiments.set(261, {
    question: 'Сохрани равные логиты и поправки [x, 2, 1]. При ничьей предпочитай меньший ID. Когда изменение порядка влияет на состав пары, а когда только переставляет выбранных экспертов?',
    label: 'Поправка для ID 0', min: 0, max: 3, step: 0.1, start: 0,
    draw(x) {
      const [ids, weights, outputs, total] = labs[261].run(x)
      return `<p>ID: ${display(ids)}. Веса: ${display(weights)}. Ответы: ${display(outputs)}. С общим экспертом: ${display(total)}.</p>
        <p>${x < 1 ? 'Эксперт 0 пока вне пары.' : x < 2 ? 'Эксперт 0 вытеснил эксперта 2.' : 'Эксперт 0 стал первым, но пара осталась той же, что при x = 1,5.'} Веса вычисляются без поправок.</p>`
    },
  })
  experiments.set(294, {
    question: 'На токен всегда работают 30 общих параметров и два из доступных экспертов по 15. Увеличь число доступных экспертов. Сколько байтов нужно, если каждый вес занимает два байта?',
    label: 'Экспертов в наборе', min: 2, max: 32, start: 4,
    draw(count) {
      const total = 30 + 15 * count, active = labs[294].run(2)[2]
      return `<p>В работе: ${active} из ${total} параметров (${(100 * active / total).toFixed(1)}%). Хранение: ${2 * total} байт.</p>
        <p>Число выбранных экспертов фиксировано. Неактивные на этом токене веса нужны для других маршрутов. Служебные данные и память активаций здесь не учтены.</p>`
    },
  })
  experiments.set(323, {
    question: 'Вероятности первого эксперта [0,9; 0,8; p; 0,2]. Отправляем ему токен только при вероятности строго выше 0,5. Сравни p = 0,50 и 0,51.',
    label: 'Вероятность для третьего токена, %', min: 0, max: 100, start: 70,
    draw(percent) {
      const probs = [90, 80, percent, 20]
      const fraction = probs.filter(p => p > 50).length / probs.length, average = mean(probs) / 100
      const loss = 2 * (fraction * average + (1 - fraction) * (1 - average))
      return `<p>Доля назначений: ${fraction}. Средняя вероятность: ${display(average)}. Штраф: ${display(loss)}.</p>
        <p>Средняя вероятность меняется плавно, а доля назначений скачком на четверть. При равном числе назначений штраф равен 1 независимо от средней вероятности.</p>`
    },
  })
  experiments.set(318, {
    type: 'text', label: 'ID экспертов по порядку токенов', start: '0223',
    question: 'Направь до восьми токенов к экспертам 0–3. Сравни 0011 и 0022. Одинаково ли распределилась работа между двумя устройствами?',
    draw(text) {
      if (!/^[0-3]{1,8}$/.test(text)) return '<p>Нужны от одной до восьми цифр 0, 1, 2 или 3.</p>'
      const [owners, sizes] = labs[318].run(text)
      const queue = device => owners.flatMap((owner, i) => owner === device ? [i] : [])
      return `<p>Номера токенов с нуля. А: ${display(queue('А'))}. Б: ${display(queue('Б'))}. Длины: ${display(sizes)}.</p>
        <p>При одном токене за такт на каждом устройстве нужно тактов: ${Math.max(...sizes)}. Разные эксперты могут находиться на одном устройстве и делить одну очередь.</p>`
    },
  })
  experiments.set(344, {
    question: 'Входы [2, x]. Первый эксперт возвращает числа по порядку. Второй утраивает каждое, но отвечает в обратном порядке. Сравни сборку по ID и по месту в очереди.',
    label: 'Второе число x', min: -4, max: 8, start: 4,
    draw(x) {
      const inputs = [2, x], replies = inputs.map((value, id) => ({ id, value: 3 * value })).reverse()
      const correct = inputs.map((value, id) => (value + replies.find(row => row.id === id).value) / 2)
      const wrong = inputs.map((value, i) => (value + replies[i].value) / 2)
      return `<p>Возврат второго эксперта: ${display(replies.map(row => row.value))}. По ID: ${display(correct)}. По месту: ${display(wrong)}.</p>
        <p>${x === 2 ? 'Одинаковые входы скрыли ошибку сборки.' : 'Сумма выходов та же, но значения достались не тем токенам.'} Проверяй результат каждого токена отдельно.</p>`
    },
  })
  experiments.set(262, {
    question: 'В Rust сетку 3×6 нумеруем построчно от 1 до 18. Выбери патч. В какую из двух позиций попадёт его признак? Сравни с ошибочным разбиением плоского списка на девятки.',
    label: 'Номер патча', min: 1, max: 18, start: 4,
    draw(patch) {
      const row = Math.floor((patch - 1) / 6), col = (patch - 1) % 6
      const block = Math.floor(col / 3), channel = 3 * row + col % 3
      const values = Array.from({ length: 9 }, (_, i) => 1 + 3 * block + 6 * Math.floor(i / 3) + i % 3)
      return `<p>Считая с единицы: строка ${row + 1}, столбец ${col + 1}. Позиция ${block + 1}, канал ${channel + 1}. Вся позиция: ${display(values)}.</p>
        <p>Плоское разбиение дало бы позицию ${Math.ceil(patch / 9)}, канал ${(patch - 1) % 9 + 1}. Граница квадрата проходит после третьего столбца каждой строки. До проектора все 18 чисел сохраняются.</p>`
    },
  })
  experiments.set(342, {
    question: 'Замени первые три пикселя на [2−d, 2, 2+d]. Сравни полосу без перепада и исходный пример Rust при d = 1. Какую деталь пропускает обзор?',
    label: 'Перепад d', min: -2, max: 2, step: 0.25, start: 1,
    draw(d) {
      const [overview, size, crops] = imageStrip([2 - d, 2, 2 + d, 4, 5, 6])
      return `<p>Обзор: ${display(overview)}. Фрагменты: ${crops.map(pair => display(pair)).join(' · ')}. Всего чисел: ${size}.</p>
        <p>В первой тройке ${d === 0 ? 'все пиксели одинаковы' : d > 0 ? 'яркость растёт' : 'яркость падает'}. Среднее равно 2 во всех случаях, потому что изменения по краям взаимно компенсируются.</p>`
    },
  })
  experiments.set(263, {
    type: 'text', label: 'Три ID черновика', start: '345',
    question: 'Проверяющая модель выдала 3, 8, 5 и дополнительный ID 6 для префиксов этого черновика. Попробуй 185, 345, 384 и 385. Сколько токенов можно опубликовать за один проход?',
    draw(text) {
      if (!/^\d{3}$/.test(text)) return '<p>Введи ровно три цифры, по одной на каждый ID.</p>'
      const [matched, next, published] = labs[263].run(text)
      return `<p>Совпало подряд: ${matched}. Публикуем: ${published}. Токенов: ${published.length}.</p>
        <p>${matched === text.length ? `Весь черновик принят. Следующий ID ${next} рассчитан после верного префикса.` : `На месте ${matched + 1} заменяем ${text[matched]} на ${next}. Более поздние прогнозы опирались на отвергнутый ID ${text[matched]}, поэтому их нельзя переносить на исправленный префикс.`}</p>`
    },
  })
  experiments.set(297, {
    question: 'Ближняя голова предсказывает следующий токен, дальняя смотрит через одну позицию. Потери Rust: [0,1; 0,2; 0,3] и [0,4; 0,6]. Меняй долю дальней головы. Когда получится среднее по всем пяти парам?',
    label: 'Доля дальней головы, %', min: 0, max: 100, start: 50,
    draw(percent) {
      const near = [0.1, 0.2, 0.3], far = [0.4, 0.6]
      const weighted = (mean(near) * (100 - percent) + mean(far) * percent) / 100
      return `<p>А→Б, Б→В, В→Г: среднее ${display(mean(near))}. А→В, Б→Г: среднее ${display(mean(far))}.</p>
        <p>Взвешенная потеря: ${display(weighted)}. По всем парам: ${display(mean([...near, ...far]))}. ${percent === 40 ? 'Совпали: на дальнюю голову приходится 2/5 пар.' : 'Равный вес каждой пары требует долей 3/5 и 2/5, а не половины на каждую голову.'}</p>`
    },
  })
  experiments.set(264, {
    question: 'Меняй длину доступного префикса. Сравни слои 19, 20 и 24. На каком из них пересчитывают адреса без создания новых записей KV?',
    label: 'Доступных позиций', min: 1, max: 16, start: 5,
    draw(length) {
      const rows = [19, 20, 24].map(layer => {
        const [[memory, index, mode], ratio] = labs[264].run(layer)
        return `<p>Слой ${layer} · ${mode}. KV из ${memory}, адреса из ${index}. Видно записей: ${Math.floor(length / ratio)}.</p>`
      })
      return rows.join('') + `<p>${length % 2 ? 'На слое 19 последняя позиция ждёт соседа.' : 'На слое 19 все пары полны.'} Слой 24 заново выбирает адреса в памяти слоя 20. Видимые записи — кандидаты, а не число фактически выбранных адресов.</p>`
    },
  })
  experiments.set(226, {
    question: 'Файл хранит сначала вес 2, затем смещение 1. Один загрузчик читает их правильно, другой переставил местами. На каком входе ошибка останется незаметной?',
    label: 'Вход модели', min: -3, max: 5, start: 1,
    draw(x) {
      const [weight, bias] = labs[226].run(2)[0].map(parseDecimal)
      const correct = weight * x + bias, swapped = bias * x + weight
      return `<p>По схеме: 2 × (${x}) + 1 = ${correct}. Наоборот: 1 × (${x}) + 2 = ${swapped}.</p>
        <p>${correct === swapped ? 'Оба ответа совпали. При входе 1 проверяется только сумма параметров.' : x === 0 ? 'При входе 0 видим только смещение. Оно сразу выдаёт перестановку.' : 'Разные ответы обнаружили перестановку. Проверь ещё входы 0 и 1.'}</p>`
    },
  })
  for (const id of [227, 229]) {
    const headerOnly = id === 227
    experiments.set(id, {
      type: 'file', label: 'Содержимое файла модели',
      question: headerOnly
        ? 'Загрузчик 227 читает только первую строку. Удали числа, оставив model_v1. Затем замени заголовок на model_v2 и сравни с пустым файлом.'
        : 'Загрузчик 229 поддерживает две версии. Удали строку описания и сравни model_v2 с model_v1. Попробуй заменить вес на NaN или добавить лишнюю строку.',
      start: headerOnly ? 'model_v1\n2\n1' : 'model_v2\n2\n1\nучебная модель',
      draw(text) {
        const fields = fileLines(text)
        if (headerOnly) {
          if (!fields.length) return '<p>Нет версии: в файле нет ни одной строки.</p>'
          if (fields[0] !== 'model_v1') return '<p>Неизвестный формат. В этом уроке принимается только model_v1. Строки с параметрами не читаем.</p>'
          return `<p>Версия известна. Осталось строк: ${fields.length - 1}. Можно перейти к чтению параметров.</p>
            <p>${fields.length < 3 ? 'Строк для двух чисел не хватает. Успешная проверка заголовка этого не обнаруживает.' : 'Пока не проверили ни количество полей, ни сами числа.'}</p>`
        }
        const model = readModelFields(fields)
        if (model.error) return `<p>Отказ: ${model.error}.</p><p>Порядок строк: версия, вес, смещение. Только у model_v2 следует ещё одна строка описания. Один завершающий перенос строки не создаёт новое поле.</p>`
        const [weight, bias] = model.values
        const prediction = 3 * weight + bias
        return `<p>Вес: ${weight}. Смещение: ${bias}. Описание: ${model.metadata === undefined ? 'нет' : `«${esc(model.metadata)}»`}.</p>
          <p>${Number.isFinite(prediction) ? `Прогноз для 3: ${prediction}. Описание в вычислении не участвует.` : 'Модель прочитана, но при прогнозе для 3 произошло переполнение.'}</p>`
      },
    })
  }
  experiments.set(231, {
    type: 'file', label: 'Входной CSV', start: 'feature\n1\n2',
    question: 'Введи один столбец без кавычек, по числу на строку. Оставь только заголовок feature, затем добавь строку 0. Чем пустой набор отличается от нулевого признака?',
    draw(text) {
      const [header, ...rows] = fileLines(text)
      if (header !== 'feature') return '<p>Строка 1: ожидается заголовок feature. До вычислений не дошли.</p>'
      const output = ['prediction']
      for (const [i, row] of rows.entries()) {
        const value = parseDecimal(row)
        if (!Number.isFinite(value)) return `<p>Строка ${i + 2}: требуется одно конечное число. Для дробной части используй точку.</p>`
        const prediction = labs[231].run(value)[1]
        if (!Number.isFinite(prediction)) return `<p>Строка ${i + 2}: переполнение при прогнозе.</p>`
        output.push(prediction)
      }
      return `<p>Прогнозов: ${rows.length}. ${rows.length ? 'Порядок строк сохранён.' : 'Запросов нет, но выходной заголовок остаётся.'}</p><pre>${output.join('\n')}</pre>`
    },
  })
  experiments.set(232, {
    question: 'Входы Rust: [1, 2, 3, 1]. Разбей их на пакеты и представь, что последний пакет завершился первым, а остальные тоже пришли в обратном порядке. Как вернуть ответы нужным строкам?',
    label: 'Строк в пакете', min: 1, max: 4, start: 2,
    draw(size) {
      const rows = [1, 2, 3, 1].map((x, i) => ({ index: i + 1, prediction: labs[231].run(x)[1] }))
      const batches = []
      for (let i = 0; i < rows.length; i += size) batches.push(rows.slice(i, i + size))
      const received = batches.reverse().flat()
      const ordered = received.slice().sort((a, b) => a.index - b.index)
      return `<p>Пришли строки: ${display(received.map(row => row.index))}. Ответы в порядке получения: ${display(received.map(row => row.prediction))}.</p>
        <p>По исходным номерам: ${display(ordered.map(row => row.prediction))}.</p>
        <p>${size === 4 ? 'Весь набор в одном пакете, перестановки нет.' : 'Сортируем пары по номеру строки, а не по прогнозу.'} Для одинаковых входов 1 нужны два ответа, на местах 1 и 4.</p>`
    },
  })
  experiments.set(234, {
    question: 'Пять условных замеров одного пакета из 100 строк: 3, 5, 1, 4 и меняемое время в мс. Увеличь последний замер до 500. Как меняются медиана и среднее?',
    label: 'Пятый замер, мс', min: 1, max: 500, start: 2,
    draw(ms) {
      const times = [3, 5, 1, 4, ms].sort((a, b) => a - b)
      const median = times[2], mean = times.reduce((a, b) => a + b, 0) / times.length
      return `<p>По возрастанию: ${display(times)}. Медиана: ${median} мс. Среднее: ${mean} мс.</p>
        <p>При медианном времени: ${display(labs[234].run(median)[1])} строк/с.</p>
        <p>${ms >= 5 ? 'Пятый замер не меньше всех остальных. Его дальнейший рост не сдвинет третье число, но увеличит среднее.' : 'Медиана — третье число после сортировки, а не третий запуск.'} В Rust время измеряется на твоей машине без чтения и записи CSV.</p>`
    },
  })
  for (const id of [228, 230, 233, 235]) {
    const model = id === 228 || id === 230
    const factor = model ? 3 : 2
    experiments.set(id, {
      type: 'text',
      question: model
        ? 'Попробуй загрузить вес 2, затем NaN и 1e308. На каком шаге остановится прогноз для входа 3 при смещении 1?'
        : 'В CSV под заголовком feature две записи: 1 и твоё значение. Попробуй 2, oops, NaN и 1e308. Почему даже при верной первой строке можно получить пустой stdout?',
      label: model ? 'Вес модели' : 'Поле в строке 3',
      start: id === 230 ? '1e308' : id === 233 ? 'oops' : '2',
      draw(text) {
        const value = parseDecimal(text)
        if (id === 233) {
          const parsed = value === null ? 'Строка 3: не число. Rust сообщает об ошибке и продолжает читать следующие строки.'
            : `Строка 3: разбор f64 удался, значение ${value}. Конечность в 233 ещё не проверяем.`
          return `<p>${parsed}</p><p>Если применить полную проверку из урока 235: ${!Number.isFinite(value) ? 'таблица отклонена, stdout пуст.' : !Number.isFinite(2 * value + 1) ? 'переполнение при прогнозе, stdout пуст.' : `прогноз для этой строки ${2 * value + 1}.`}</p>`
        }
        const place = model ? 'Вес модели' : 'Строка 3'
        const stop = reason => `<p><b>${place}: ${reason}.</b></p><p>${model
          ? 'Прогноз не выдаём.'
          : 'Пайплайн из урока 235 пишет ошибку в stderr. В stdout нет ни заголовка, ни первого прогноза: программа сначала проверяет всю таблицу.'}</p>`
        if (value === null) return stop('не удалось прочитать число. Для дробной части в файле нужна точка, пробелы не удаляются')
        if (!Number.isFinite(value)) return stop('разбор f64 удался, но проверка is_finite отклонила значение')
        const result = factor * value + 1
        if (!Number.isFinite(result)) return stop(`число конечно, но умножение на ${factor} вызвало переполнение`)
        return `<p>Число прочитано и конечно. ${factor} × (${value}) + 1 = ${result}.</p>` +
          (model ? `<p><b>Прогноз: ${result}.</b></p>` : `<p><b>stdout:</b></p><pre>prediction\n3\n${result}</pre>`)
      },
    })
  }
  function drawExperiment(id, value) {
    return experiments.has(id) ? experiments.get(id).draw(value) : drawVector(id, value)
  }
  function experiment(id, x) {
    const config = experiments.get(id)
    if (!config && !challenges[id]) return ''
    const { question, label, min, max, step = 1, start } = config || {
      question: challenges[id], label: 'Свой x', min: -6, max: 6, start: x,
    }
    if (config?.type === 'file') {
      return `<div class="pr-experiment"><p>${esc(question)}</p>
        <label>${esc(label)} <textarea spellcheck="false" rows="5" maxlength="512">${esc(start)}</textarea></label>
        <div class="pr-live" role="status">${drawExperiment(id, start)}</div></div>`
    }
    if (config?.type === 'text') {
      return `<div class="pr-experiment"><p>${esc(question)}</p>
        <label>${esc(label)} <input type="text" spellcheck="false" autocomplete="off" maxlength="64" value="${esc(start)}"></label>
        <div class="pr-live" role="status">${drawExperiment(id, start)}</div></div>`
    }
    return `<div class="pr-experiment"><p>${esc(question)}</p>
      <label>${esc(label)} <input type="range" min="${min}" max="${max}" step="${step}" value="${start}"><output>${start}</output></label>
      <div class="pr-live">${drawExperiment(id, start)}</div></div>`
  }
  function drawVector(id, x) {
    const { plot, line, dot, label, bars } = courseUI.svg
    const blue = '#3047ac', teal = '#067364', ink = '#203354'
    const values = labs[id].run(x)
    let chart
    if (id === 1 || id === 6 || id === 7) {
      const nums = values.map(v => typeof v === 'number' ? v : 0)
      const titles = id === 1 ? ['1 × x', '2 × 1', 'Сумма'] : id === 6 ? ['Вклад', 'Длины', 'Косинус'] : ['Отклик', 'Косинус', 'Расстояние']
      const { width, height, body } = bars(titles, nums, {
        low: Math.min(0, ...nums), high: Math.max(1, ...nums), labels: values.map(display),
        color: n => n < 0 ? blue : teal, ink, axis: ink, track: '#e5e9f4',
      })
      chart = plot(width, height, body, '', titles.join(', '))
    } else {
      const dy = id <= 3 ? x : x - 2
      const y = 93 - dy * 10
      const text = id <= 3 ? `[3, ${x}]` : `[4, ${x}]`
      chart = plot(340, 188,
        line(95, 10, 95, 180, '#c3cbe3') + line(15, 93, 325, 93, '#c3cbe3') +
        line(95, 93, 125, y, teal, 4) + line(95, 93, 125, 93, blue, 2, '4 2') +
        line(125, 93, 125, y, blue, 2, '4 2') + dot(95, 93, ink, 4) + dot(125, y, teal, 4) +
        label(84, 87, id <= 3 ? '[0, 0]' : '[1, 2]', ink, 'end', 14) +
        label(136, y + 5, text, teal, 'start', 14) +
        label(330, 23, `По осям: ${3 + Math.abs(dy)}`, blue, 'end', 14) +
        label(330, 45, `Прямая: ${display(Math.hypot(3, dy))}`, teal, 'end', 14),
        '', `Смещение [3, ${dy}]. Пунктир — путь по осям, сплошная линия — прямая.`)
    }
    const insight = [
      '',
      x === -2 ? 'Вклады противоположны: −2 и 2. Сумма равна нулю, хотя обе стрелки ненулевые.' : 'Второй вклад всегда 2. Изменение первого вклада целиком переходит в сумму.',
      `Вертикальный участок занимает ${Math.abs(x)} шагов. Смена знака отражает путь, сохраняя число шагов.`,
      x === 0 ? 'Треугольник превратился в отрезок: оба пути равны 3.' : 'По прямой короче: в квадрате суммы длин есть дополнительное слагаемое 2 × 3 × |x|.',
      `Важна высота относительно первой точки: ${x} − 2 = ${x - 2}. Отражение относительно высоты 2 сохраняет квадрат разности.`,
      x === 2 ? 'Точки на одной горизонтали. Остались только 3 единицы вправо.' : 'Горизонтальный разрыв 3 уже задан. Ненулевая вертикальная разность только удлиняет путь.',
      x === 0 ? 'Знаменатель тоже нулевой. Это не прямой угол.' : `Длина второй стрелки ${Math.abs(x)}. При делении остаётся только знак x.`,
      x === 0 ? 'Вторая стрелка исчезла. До начала координат 5, но угол определить нельзя.' : `Длина второй стрелки ${5 * Math.abs(x)}. Для расстояния важна разница масштабов, а для косинуса — только знак.`,
    ]
    return chart + `<p>${labs[id].labels.map((l, j) => `${esc(l)}: <b>${esc(display(values[j]))}</b>`).join(' · ')}</p><p>${esc(insight[id])}</p>`
  }
  function transfer(id) {
    const item = transferCases.get(id)
    if (!item) return ''
    return `<section class="pr pr-transfer" data-transfer="${id}"><h3>Теперь самостоятельно</h3>
      ${workshop.calculation(id)}
      <p>${esc(item.question)}</p><button type="button" aria-expanded="false">Сверить объяснение</button>
      <div role="status"></div><p><b>Запуск из корня проекта:</b> <code>cargo lesson ${id}</code></p></section>`
  }
  if (typeof document !== 'undefined') {
    document.addEventListener('click', event => {
      const button = event.target.closest('.pr button')
      if (!button || button.closest('.ws-number')) return
      const box = button.closest('.pr')
      const result = box.querySelector('.pr-question [role=status], :scope > [role=status]')
      if (box.dataset.transfer) {
        const open = button.getAttribute('aria-expanded') !== 'true'
        button.setAttribute('aria-expanded', String(open))
        button.textContent = open ? 'Закрыть объяснение' : 'Сверить объяснение'
        const { reason, rust } = transferCases.get(+box.dataset.transfer)
        result.innerHTML = open ? `<p>${esc(reason)}</p>${rust ? `<p><b>Проверь в Rust.</b> ${esc(rust)}</p>` : ''}` : ''
        return
      }
      const id = +box.dataset.predict
      if (button.matches('.pr-other')) {
        const variant = 3 - Number(box.dataset.caseIndex)
        box.dataset.caseIndex = variant
        box.querySelector('.pr-question').innerHTML = prompt(id, variant)
        box.querySelector('[data-guess]').focus()
        return
      }
      const variant = +box.dataset.caseIndex
      if (button.hasAttribute('data-reveal')) {
        result.innerHTML = solve(id, variant, +button.dataset.reveal)
        box.querySelector('[aria-pressed=true]').focus({ preventScroll: true })
        return
      }
      for (const other of box.querySelectorAll('[data-guess]'))
        other.setAttribute('aria-pressed', String(other === button))
      const guess = +button.dataset.guess
      result.innerHTML = guess === trial(id, variant).correct
        ? solve(id, variant, guess)
        : retry(id, variant, guess)
    })
    document.addEventListener('input', event => {
      const panel = event.target.closest('.pr-experiment')
      if (!panel) return
      const output = panel.querySelector('output')
      if (output) output.value = event.target.value
      const value = event.target.type === 'range' ? +event.target.value : event.target.value
      const live = panel.querySelector('.pr-live')
      const expanded = live.querySelector('details[open]')
      live.innerHTML = drawExperiment(+panel.closest('.pr').dataset.predict, value)
      if (expanded) live.querySelector('details')?.setAttribute('open', '')
    })
  }
  return { intro, transfer, trial, solve, retry }
})()
